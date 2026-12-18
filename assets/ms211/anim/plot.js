/* Biblioteca mínima de gráficos interativos para as animações de Cálculo Numérico.
   - Plot(canvas, janela): eixos, grade, zoom (roda do mouse / pinça), arrasto da janela,
     pontos arrastáveis e helpers de desenho em coordenadas do gráfico.
   - Sem dependências externas. */
(function () {
  "use strict";
  const COR = {
    fundo: "#121519",
    grade: "#262b33",
    eixo: "#59626f",
    borda: "#3a424d",
    txt: "#b1b6be",
    claro: "#f1f3f6",
    azul: "#a0bce4",
    azulE: "#406aa4",
    laranja: "#e8b18b",
    verde: "#a4bd9b",
    lilas: "#c9a5e0",
    amarelo: "#e6d27a",
    vermelho: "#e07a6f",
    cinza: "rgba(241,243,246,0.55)",
  };

  function ticks(a, b, n) {
    const bruto = (b - a) / Math.max(1, n);
    const p10 = Math.pow(10, Math.floor(Math.log10(bruto)));
    const m = bruto / p10;
    const st = (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p10;
    const out = [];
    for (let v = Math.ceil(a / st) * st; v <= b + st * 1e-9; v += st) out.push(Math.abs(v) < st * 1e-9 ? 0 : v);
    return { out, st };
  }
  function fmtTick(v, st) {
    const d = Math.max(0, -Math.floor(Math.log10(st) + 1e-9));
    const r = v.toFixed(Math.min(d, 5));
    return /^-0(\.0+)?$/.test(r) ? r.slice(1) : r;
  }
  const fmt = (v, d = 6) => {
    if (!isFinite(v)) return String(v);
    if (v !== 0 && (Math.abs(v) < 1e-4 || Math.abs(v) >= 1e6)) return v.toExponential(3);
    return (+v.toFixed(d)).toString();
  };

  function Plot(canvas, janela, opc = {}) {
    const ctx = canvas.getContext("2d");
    const M = Object.assign({ l: 46, r: 12, t: 12, b: 28 }, opc.margem || {});
    const self = {
      canvas,
      ctx,
      view: janela.slice(),
      inicial: janela.slice(),
      igualEscala: !!opc.igualEscala,
      arrastaveis: [],
      desenhar: null,
      W: 0,
      H: 0,
    };
    let DPR = 1;
    function ajusta() {
      DPR = window.devicePixelRatio || 1;
      self.W = canvas.clientWidth;
      self.H = canvas.clientHeight;
      canvas.width = Math.round(self.W * DPR);
      canvas.height = Math.round(self.H * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      if (self.igualEscala) corrigeEscala();
      self.redesenha();
    }
    // mantém 1 unidade em x = 1 unidade em y (necessário para círculos e ortogonalidade)
    function corrigeEscala() {
      const v = self.view;
      const pw = self.W - M.l - M.r,
        ph = self.H - M.t - M.b;
      if (pw <= 0 || ph <= 0) return;
      const sx = (v[1] - v[0]) / pw,
        sy = (v[3] - v[2]) / ph;
      const s = Math.max(sx, sy);
      const cx = (v[0] + v[1]) / 2,
        cy = (v[2] + v[3]) / 2;
      self.view = [cx - (s * pw) / 2, cx + (s * pw) / 2, cy - (s * ph) / 2, cy + (s * ph) / 2];
    }
    const X = (x) => M.l + ((x - self.view[0]) / (self.view[1] - self.view[0])) * (self.W - M.l - M.r);
    const Y = (y) => self.H - M.b - ((y - self.view[2]) / (self.view[3] - self.view[2])) * (self.H - M.t - M.b);
    const iX = (px) => self.view[0] + ((px - M.l) / (self.W - M.l - M.r)) * (self.view[1] - self.view[0]);
    const iY = (py) => self.view[2] + ((self.H - M.b - py) / (self.H - M.t - M.b)) * (self.view[3] - self.view[2]);
    Object.assign(self, { X, Y, iX, iY, M });

    // ---------- helpers de desenho (coordenadas do gráfico) ----------
    const g = {
      COR,
      X,
      Y,
      linha(x0, y0, x1, y1, cor = COR.claro, larg = 1.6, tracejado = null) {
        ctx.save();
        ctx.strokeStyle = cor;
        ctx.lineWidth = larg;
        if (tracejado) ctx.setLineDash(tracejado);
        ctx.beginPath();
        ctx.moveTo(X(x0), Y(y0));
        ctx.lineTo(X(x1), Y(y1));
        ctx.stroke();
        ctx.restore();
      },
      vertical(x, cor, larg = 1, tracejado = [4, 4]) {
        g.linha(x, self.view[2], x, self.view[3], cor, larg, tracejado);
      },
      horizontal(y, cor, larg = 1, tracejado = [4, 4]) {
        g.linha(self.view[0], y, self.view[1], y, cor, larg, tracejado);
      },
      // gráfico de função, com amostragem adaptada à largura e quebra em descontinuidades
      fn(f, cor = COR.azul, larg = 2.2, tracejado = null, a = -Infinity, b = Infinity) {
        const x0 = Math.max(a, self.view[0]),
          x1 = Math.min(b, self.view[1]);
        if (x1 <= x0) return;
        const n = Math.max(80, Math.round(((X(x1) - X(x0)) * 1.5)));
        const alto = (self.view[3] - self.view[2]) * 20;
        ctx.save();
        ctx.strokeStyle = cor;
        ctx.lineWidth = larg;
        ctx.lineJoin = "round";
        if (tracejado) ctx.setLineDash(tracejado);
        ctx.beginPath();
        let aberto = false;
        for (let i = 0; i <= n; i++) {
          const x = x0 + ((x1 - x0) * i) / n;
          const y = f(x);
          if (!isFinite(y) || Math.abs(y - self.view[2]) > alto) {
            aberto = false;
            continue;
          }
          if (aberto) ctx.lineTo(X(x), Y(y));
          else ctx.moveTo(X(x), Y(y));
          aberto = true;
        }
        ctx.stroke();
        ctx.restore();
      },
      // curva paramétrica
      param(fx, fy, t0, t1, cor = COR.azul, larg = 2, n = 400, tracejado = null) {
        ctx.save();
        ctx.strokeStyle = cor;
        ctx.lineWidth = larg;
        if (tracejado) ctx.setLineDash(tracejado);
        ctx.beginPath();
        for (let i = 0; i <= n; i++) {
          const t = t0 + ((t1 - t0) * i) / n;
          i ? ctx.lineTo(X(fx(t)), Y(fy(t))) : ctx.moveTo(X(fx(t)), Y(fy(t)));
        }
        ctx.stroke();
        ctx.restore();
      },
      poli(pts, cor = COR.azul, larg = 2, tracejado = null) {
        if (!pts.length) return;
        ctx.save();
        ctx.strokeStyle = cor;
        ctx.lineWidth = larg;
        ctx.lineJoin = "round";
        if (tracejado) ctx.setLineDash(tracejado);
        ctx.beginPath();
        pts.forEach(([x, y], i) => (i ? ctx.lineTo(X(x), Y(y)) : ctx.moveTo(X(x), Y(y))));
        ctx.stroke();
        ctx.restore();
      },
      area(pts, cor) {
        if (!pts.length) return;
        ctx.save();
        ctx.fillStyle = cor;
        ctx.beginPath();
        pts.forEach(([x, y], i) => (i ? ctx.lineTo(X(x), Y(y)) : ctx.moveTo(X(x), Y(y))));
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      },
      pt(x, y, cor = COR.azul, cheio = true, r = 4.5) {
        ctx.beginPath();
        ctx.arc(X(x), Y(y), r, 0, 2 * Math.PI);
        if (cheio) {
          ctx.fillStyle = cor;
          ctx.fill();
        } else {
          ctx.fillStyle = COR.fundo;
          ctx.fill();
          ctx.strokeStyle = cor;
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      },
      // texto; "x_k" vira x com índice k
      txt(s, x, y, cor = COR.claro, dx = 6, dy = -6, alinha = "left", tam = 13) {
        const px = X(x) + dx,
          py = Y(y) + dy;
        ctx.save();
        ctx.fillStyle = cor;
        ctx.textBaseline = "alphabetic";
        const ehSup = String(s).includes("^");
        const partes = String(s).split(ehSup ? "^" : "_");
        ctx.font = `italic ${tam}px 'Cambria Math','Times New Roman',serif`;
        const w0 = ctx.measureText(partes[0]).width;
        ctx.font = `${Math.round(tam * 0.78)}px Arial`;
        const w1 = partes[1] ? ctx.measureText(partes[1]).width + 1 : 0;
        let x0 = px;
        if (alinha === "center") x0 -= (w0 + w1) / 2;
        if (alinha === "right") x0 -= w0 + w1;
        ctx.font = `italic ${tam}px 'Cambria Math','Times New Roman',serif`;
        ctx.textAlign = "left";
        ctx.fillText(partes[0], x0, py);
        if (partes[1]) {
          ctx.font = `${Math.round(tam * 0.78)}px Arial`;
          ctx.fillText(partes[1], x0 + w0 + 1, py + (ehSup ? -tam * 0.45 : 4));
        }
        ctx.restore();
      },
      // legenda no canto superior esquerdo: [[cor, texto, tracejado?], ...]
      legenda(itens) {
        ctx.save();
        ctx.font = "12px Arial";
        ctx.textBaseline = "middle";
        ctx.textAlign = "left";
        let x = M.l + 10,
          y = M.t + 12;
        itens.forEach(([cor, s, tr]) => {
          const w = 30 + ctx.measureText(s).width;
          if (x + w > self.W - M.r - 6) {
            x = M.l + 10;
            y += 18;
          }
          ctx.fillStyle = "rgba(18,21,25,0.75)";
          ctx.fillRect(x - 4, y - 8, w + 6, 16);
          ctx.strokeStyle = cor;
          ctx.lineWidth = 2.2;
          if (tr) ctx.setLineDash([5, 4]);
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + 20, y);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = COR.claro;
          ctx.fillText(s, x + 26, y);
          x += w + 14;
        });
        ctx.restore();
      },
    };
    self.g = g;

    function eixos() {
      const { W, H } = self;
      const v = self.view;
      ctx.fillStyle = COR.fundo;
      ctx.fillRect(0, 0, W, H);
      const tx = ticks(v[0], v[1], Math.max(3, (W - M.l - M.r) / 85));
      const ty = ticks(v[2], v[3], Math.max(3, (H - M.t - M.b) / 55));
      ctx.lineWidth = 1;
      ctx.strokeStyle = COR.grade;
      ctx.font = "11px Arial";
      ctx.fillStyle = COR.txt;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      tx.out.forEach((t) => {
        const x = X(t);
        ctx.beginPath();
        ctx.moveTo(x, M.t);
        ctx.lineTo(x, H - M.b);
        ctx.stroke();
        ctx.fillText(fmtTick(t, tx.st), x, H - M.b + 6);
      });
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ty.out.forEach((t) => {
        const y = Y(t);
        ctx.beginPath();
        ctx.moveTo(M.l, y);
        ctx.lineTo(W - M.r, y);
        ctx.stroke();
        ctx.fillText(fmtTick(t, ty.st), M.l - 6, y);
      });
      ctx.strokeStyle = COR.eixo;
      ctx.lineWidth = 1.2;
      if (v[2] < 0 && v[3] > 0) {
        ctx.beginPath();
        ctx.moveTo(M.l, Y(0));
        ctx.lineTo(W - M.r, Y(0));
        ctx.stroke();
      }
      if (v[0] < 0 && v[1] > 0) {
        ctx.beginPath();
        ctx.moveTo(X(0), M.t);
        ctx.lineTo(X(0), H - M.b);
        ctx.stroke();
      }
      ctx.strokeStyle = COR.borda;
      ctx.strokeRect(M.l, M.t, W - M.l - M.r, H - M.t - M.b);
    }

    let agendado = false;
    self.redesenha = function () {
      if (agendado) return;
      agendado = true;
      requestAnimationFrame(() => {
        agendado = false;
        if (!self.W) return;
        eixos();
        ctx.save();
        ctx.beginPath();
        ctx.rect(M.l, M.t, self.W - M.l - M.r, self.H - M.t - M.b);
        ctx.clip();
        if (self.desenhar) self.desenhar(g);
        // pontos arrastáveis por cima
        self.arrastaveis.forEach((a) => {
          if (a.visivel && !a.visivel()) return;
          const [x, y] = a.get();
          ctx.beginPath();
          ctx.arc(X(x), Y(y), a === sobre || a === pegando ? 9 : 7, 0, 2 * Math.PI);
          ctx.fillStyle = a.cor || COR.azul;
          ctx.globalAlpha = 0.25;
          ctx.fill();
          ctx.globalAlpha = 1;
          ctx.beginPath();
          ctx.arc(X(x), Y(y), 5, 0, 2 * Math.PI);
          ctx.fill();
          ctx.strokeStyle = COR.fundo;
          ctx.lineWidth = 1.5;
          ctx.stroke();
          if (a.rotulo) g.txt(a.rotulo, x, y, a.cor || COR.azul, 8, -9);
        });
        ctx.restore();
        if (self.depois) self.depois(g);
      });
    };

    // ---------- interação ----------
    // a = {get:()=>[x,y], set:(x,y)=>void, eixo:'x'|'y'|null, cor, rotulo, visivel}
    self.arrastavel = (a) => (self.arrastaveis.push(a), a);
    let pegando = null,
      sobre = null,
      arrastoJanela = null;
    const ponteiros = new Map();
    let pinca = null;
    function maisProximo(px, py) {
      let melhor = null,
        dm = 22;
      self.arrastaveis.forEach((a) => {
        if (a.visivel && !a.visivel()) return;
        const [x, y] = a.get();
        const d = Math.hypot(X(x) - px, Y(y) - py);
        if (d < dm) {
          dm = d;
          melhor = a;
        }
      });
      return melhor;
    }
    function pos(ev) {
      const r = canvas.getBoundingClientRect();
      return [ev.clientX - r.left, ev.clientY - r.top];
    }
    canvas.addEventListener("pointerdown", (ev) => {
      canvas.setPointerCapture(ev.pointerId);
      const [px, py] = pos(ev);
      ponteiros.set(ev.pointerId, [px, py]);
      if (ponteiros.size === 2) {
        pegando = null;
        arrastoJanela = null;
        const [p1, p2] = [...ponteiros.values()];
        pinca = { d: Math.hypot(p1[0] - p2[0], p1[1] - p2[1]), v: self.view.slice(), c: [(p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2] };
        return;
      }
      const a = maisProximo(px, py);
      if (a) {
        pegando = a;
        if (self.aoPegar) self.aoPegar(a);
      } else if (self.aoClicar && self.aoClicar(iX(px), iY(py), ev)) {
        /* consumido */
      } else if (opc.mover !== false) arrastoJanela = { px, py, v: self.view.slice() };
      self.redesenha();
    });
    canvas.addEventListener("pointermove", (ev) => {
      const [px, py] = pos(ev);
      if (ponteiros.has(ev.pointerId)) ponteiros.set(ev.pointerId, [px, py]);
      if (pinca && ponteiros.size === 2) {
        const [p1, p2] = [...ponteiros.values()];
        const d = Math.hypot(p1[0] - p2[0], p1[1] - p2[1]);
        const s = pinca.d / Math.max(10, d);
        const v = pinca.v;
        const cx = v[0] + ((pinca.c[0] - M.l) / (self.W - M.l - M.r)) * (v[1] - v[0]);
        const cy = v[2] + ((self.H - M.b - pinca.c[1]) / (self.H - M.t - M.b)) * (v[3] - v[2]);
        self.view = [cx + (v[0] - cx) * s, cx + (v[1] - cx) * s, cy + (v[2] - cy) * s, cy + (v[3] - cy) * s];
        self.redesenha();
        return;
      }
      if (pegando) {
        let [x, y] = [iX(px), iY(py)];
        const [x0, y0] = pegando.get();
        if (pegando.eixo === "x") y = y0;
        if (pegando.eixo === "y") x = x0;
        pegando.set(x, y);
        if (self.aoMover) self.aoMover(pegando);
        self.redesenha();
      } else if (arrastoJanela) {
        const v = arrastoJanela.v;
        const dx = ((px - arrastoJanela.px) / (self.W - M.l - M.r)) * (v[1] - v[0]);
        const dy = ((py - arrastoJanela.py) / (self.H - M.t - M.b)) * (v[3] - v[2]);
        self.view = [v[0] - dx, v[1] - dx, v[2] + dy, v[3] + dy];
        self.redesenha();
      } else {
        const a = maisProximo(px, py);
        if (a !== sobre) {
          sobre = a;
          canvas.style.cursor = a ? "grab" : opc.cursor || "default";
          self.redesenha();
        }
      }
    });
    const solta = (ev) => {
      ponteiros.delete(ev.pointerId);
      if (ponteiros.size < 2) pinca = null;
      if (pegando && self.aoSoltar) self.aoSoltar(pegando);
      pegando = null;
      arrastoJanela = null;
      self.redesenha();
    };
    canvas.addEventListener("pointerup", solta);
    canvas.addEventListener("pointercancel", solta);
    canvas.addEventListener(
      "wheel",
      (ev) => {
        if (opc.zoom === false) return;
        ev.preventDefault();
        const [px, py] = pos(ev);
        const cx = iX(px),
          cy = iY(py);
        const s = Math.exp(ev.deltaY * 0.0012);
        const v = self.view;
        self.view = [cx + (v[0] - cx) * s, cx + (v[1] - cx) * s, cy + (v[2] - cy) * s, cy + (v[3] - cy) * s];
        self.redesenha();
      },
      { passive: false },
    );
    canvas.addEventListener("dblclick", () => self.resetaJanela());
    self.resetaJanela = (v) => {
      if (v) self.inicial = v.slice();
      self.view = self.inicial.slice();
      if (self.igualEscala) corrigeEscala();
      self.redesenha();
    };
    new ResizeObserver(ajusta).observe(canvas);
    canvas.style.touchAction = "none";
    return self;
  }

  // ---------- utilidades de interface ----------
  function el(tag, attrs = {}, filhos = []) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "html") e.innerHTML = v;
      else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v);
    }
    [].concat(filhos).forEach((f) => e.append(f));
    return e;
  }

  window.CN = { Plot, COR, fmt, el, ticks };
})();
