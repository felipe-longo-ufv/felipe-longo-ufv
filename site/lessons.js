window.LESSONS = {
  // ===== calculonumerico.html =====
  "calculonumerico.html": `
    <section class="lesson-section" id="topic-0">
      <div class="container">
        <h4>Introdução ao curso</h4>

        <p>
          <a
            href="assets/ms211/slides/aula01_introducao_ponto_flutuante.html"
            target="_blank"
            rel="noopener"
            >Aula 1 - Introdução e representação em ponto flutuante (apresentação)</a
          >
        </p>
        <p class="code-note">
          Os códigos de cada tópico aparecem em Python (à esquerda) e em MATLAB (à direita). Nos
          arquivos MATLAB, o exemplo de uso vem primeiro e a função fica no final do arquivo, formato
          aceito a partir do MATLAB R2016b. No Octave, salve cada função em um arquivo .m com o nome
          dela.
        </p>
      </div>
    </section>
    <section class="lesson-section" id="topic-1">
      <div class="container">
        <h4>Zeros de Funções</h4>
        <p>
          Método da Bissecção:<br />
          As faixas verdes abaixo do eixo mostram o intervalo de cada iteração.
        </p>
        <p>\\[x_k=\\frac{a_k+b_k}{2},\\qquad [a_{k+1},b_{k+1}]=\\begin{cases}[a_k,\\,x_k], & f(a_k)\\,f(x_k)<0\\\\ [x_k,\\,b_k], & \\text{caso contrário}\\end{cases}\\]</p>
        <p>\\[b_k-a_k=\\frac{b_0-a_0}{2^k}\\quad\\Longrightarrow\\quad k>\\frac{\\ln\\big((b_0-a_0)/\\delta\\big)}{\\ln 2}\\ \\text{ iterações garantem } b_k-a_k<\\delta\\]</p>
        <div>
          <iframe
            class="cn-frame"
            src="assets/ms211/anim/zeros.html?metodo=bisseccao"
            frameborder="0"
            loading="lazy"
            title="Animação interativa do método da bissecção"
          ></iframe>
        </div>
        <br />
        <div class="code-pair">
          <figure class="code-panel">
            <figcaption>Python</figcaption>
            <pre
          class="codeinput"
        ><span class="keyword">import</span> numpy <span class="keyword">as</span> np

<span class="keyword">def</span> bisseccao(f, a, b, delta, epsilon):
    <span class="string">"""Método da bissecção para f(x) = 0 em [a, b], com
    f(a)*f(b) &lt; 0.
    delta: tolerância para o tamanho do intervalo;
    epsilon: tolerância para |f(x)|."""</span>
    fa = f(a)
    k = 0
    m = (a + b) / 2
    fm = f(m)
    <span class="keyword">while</span> b - a &gt; delta <span class="keyword">and</span> abs(fm) &gt; epsilon:
        k += 1
        <span class="keyword">if</span> np.sign(fa) * np.sign(fm) &lt; 0:
            b = m
        <span class="keyword">else</span>:
            a = m
            fa = fm
        m = (a + b) / 2
        fm = f(m)
    <span class="keyword">return</span> m, k

f = <span class="keyword">lambda</span> x: np.exp(x) - 2*x - 1
x, k = bisseccao(f, 1, 2, 1e-6, 1e-6)
print(x, k)</pre>
          </figure>
          <figure class="code-panel">
            <figcaption>MATLAB</figcaption>
            <pre class="codeinput">f = @(x) exp(x) - 2*x - 1;
[x, k] = bisseccao(f, 1, 2, 1e-6, 1e-6)

<span class="keyword">function</span> [x, k] = bisseccao(f, a, b, delta, epsilon)
<span class="comment">% Método da bissecção para f(x) = 0 em [a, b], com</span>
<span class="comment">% f(a)*f(b) &lt; 0.</span>
<span class="comment">% delta: tolerância para o tamanho do intervalo; epsilon:</span>
<span class="comment">% tolerância para |f(x)|.</span>
  fa = f(a);
  k = 0;
  m = (a + b)/2;
  fm = f(m);
  <span class="keyword">while</span> b - a &gt; delta &amp;&amp; abs(fm) &gt; epsilon
    k = k + 1;
    <span class="keyword">if</span> sign(fa)*sign(fm) &lt; 0
      b = m;
    <span class="keyword">else</span>
      a = m;
      fa = fm;
    <span class="keyword">end</span>
    m = (a + b)/2;
    fm = f(m);
  <span class="keyword">end</span>
  x = m;
<span class="keyword">end</span></pre>
          </figure>
        </div>
        <br />

        <br />
        <p>Método da Posição Falsa:<br /></p>
        <p>x<sub>k</sub> é a raiz da reta que passa por (a<sub>k</sub>, f(a<sub>k</sub>)) e (b<sub>k</sub>, f(b<sub>k</sub>)); o novo intervalo é escolhido pelo sinal, como na bissecção.</p>
        <p>\\[x_k=\\frac{a_k\\,f(b_k)-b_k\\,f(a_k)}{f(b_k)-f(a_k)}\\]</p>
        <div>
          <iframe
            class="cn-frame"
            src="assets/ms211/anim/zeros.html?metodo=posicaofalsa"
            frameborder="0"
            loading="lazy"
            title="Animação interativa do método da posição falsa"
          ></iframe>
        </div>
        <br />
        <div class="code-pair">
          <figure class="code-panel">
            <figcaption>Python</figcaption>
            <pre
          class="codeinput"
        ><span class="keyword">import</span> numpy <span class="keyword">as</span> np

<span class="keyword">def</span> posicao_falsa(f, a, b, delta, epsilon, kmax):
    <span class="string">"""Método da posição falsa para f(x) = 0 em [a, b],
    com f(a)*f(b) &lt; 0."""</span>
    fa, fb = f(a), f(b)
    k = 0
    <span class="comment"># média ponderada por |f(a)| e |f(b)|</span>
    x = (a*fb - b*fa) / (fb - fa)
    fx = f(x)
    <span class="keyword">while</span> b - a &gt; delta <span class="keyword">and</span> abs(fx) &gt; epsilon <span class="keyword">and</span> k &lt; kmax:
        k += 1
        <span class="keyword">if</span> np.sign(fa) * np.sign(fx) &lt; 0:
            b, fb = x, fx
        <span class="keyword">else</span>:
            a, fa = x, fx
        x = (a*fb - b*fa) / (fb - fa)
        fx = f(x)
    <span class="keyword">return</span> x, k

f = <span class="keyword">lambda</span> x: np.exp(x) - 2*x - 1
x, k = posicao_falsa(f, 1, 2, 1e-6, 1e-6, 100)
print(x, k)</pre>
          </figure>
          <figure class="code-panel">
            <figcaption>MATLAB</figcaption>
            <pre class="codeinput">f = @(x) exp(x) - 2*x - 1;
[x, k] = posicao_falsa(f, 1, 2, 1e-6, 1e-6, 100)

<span class="keyword">function</span> [x, k] = posicao_falsa(f, a, b, delta, epsilon, kmax)
<span class="comment">% Método da posição falsa para f(x) = 0 em [a, b], com</span>
<span class="comment">% f(a)*f(b) &lt; 0.</span>
  fa = f(a);
  fb = f(b);
  k = 0;
  <span class="comment">% média ponderada por |f(a)| e |f(b)|</span>
  x = (a*fb - b*fa)/(fb - fa);
  fx = f(x);
  <span class="keyword">while</span> b - a &gt; delta &amp;&amp; abs(fx) &gt; epsilon &amp;&amp; k &lt; kmax
    k = k + 1;
    <span class="keyword">if</span> sign(fa)*sign(fx) &lt; 0
      b = x;
      fb = fx;
    <span class="keyword">else</span>
      a = x;
      fa = fx;
    <span class="keyword">end</span>
    x = (a*fb - b*fa)/(fb - fa);
    fx = f(x);
  <span class="keyword">end</span>
<span class="keyword">end</span></pre>
          </figure>
        </div>
        <br />

        <br /><br />
        <p>Método do Ponto Fixo:</p>
        Observe que as funções de iteração φ₁ e φ₂ levam a raízes distintas (escolha a função no
        menu da animação).
        <br />
        <p>\\[f(x)=0\\iff x=\\varphi(x),\\qquad x_{k+1}=\\varphi(x_k)\\]</p>
        <p>\\[e^x-2x-1=0\\iff x=\\underbrace{\\ln(2x+1)}_{\\varphi_1(x)}\\iff x=\\underbrace{\\frac{e^x-1}{2}}_{\\varphi_2(x)}\\]</p>
        <p>\\[|\\varphi'(x)|\\le L<1 \\text{ perto da raiz }\\bar x\\quad\\Longrightarrow\\quad |x_{k+1}-\\bar x|\\le L\\,|x_k-\\bar x|\\]</p>
        <div>
          <iframe
            class="cn-frame"
            src="assets/ms211/anim/zeros.html?metodo=pontofixo"
            frameborder="0"
            loading="lazy"
            title="Animação interativa do método do ponto fixo"
          ></iframe>
        </div>
        <br />
        <div class="code-pair">
          <figure class="code-panel">
            <figcaption>Python</figcaption>
            <pre
          class="codeinput"
        ><span class="keyword">import</span> numpy <span class="keyword">as</span> np

<span class="keyword">def</span> ponto_fixo(phi, x0, delta, kmax):
    <span class="string">"""Método do ponto fixo: x(k+1) = phi(x(k))."""</span>
    x = x0
    k = 0
    E = delta + 1
    <span class="keyword">while</span> k &lt; kmax <span class="keyword">and</span> E &gt; delta:
        k += 1
        xx = phi(x)
        E = abs(xx - x)   <span class="comment"># ou E = abs(f(xx))</span>
        x = xx
    <span class="keyword">return</span> x, k

<span class="comment"># função de iteração para f(x) = exp(x) - 2x - 1</span>
phi = <span class="keyword">lambda</span> x: (np.exp(x) - 1) / 2
x, k = ponto_fixo(phi, 1, 1e-6, 100)
print(x, k)</pre>
          </figure>
          <figure class="code-panel">
            <figcaption>MATLAB</figcaption>
            <pre
          class="codeinput"
        ><span class="comment">% função de iteração para f(x) = exp(x) - 2x - 1</span>
phi = @(x) (exp(x) - 1)/2;
[x, k] = ponto_fixo(phi, 1, 1e-6, 100)

<span class="keyword">function</span> [x, k] = ponto_fixo(phi, x0, delta, kmax)
<span class="comment">% Método do ponto fixo: x(k+1) = phi(x(k)).</span>
  x = x0;
  k = 0;
  E = delta + 1;
  <span class="keyword">while</span> k &lt; kmax &amp;&amp; E &gt; delta
    k = k + 1;
    xx = phi(x);
    E = abs(xx - x);   <span class="comment">% ou E = abs(f(xx))</span>
    x = xx;
  <span class="keyword">end</span>
<span class="keyword">end</span></pre>
          </figure>
        </div>
        <br />

        <br /><br />
        <p>Método de Newton:</p>
        <p>x<sub>k+1</sub> é a raiz da reta tangente ao gráfico de f em (x<sub>k</sub>, f(x<sub>k</sub>)). Perto de uma raiz simples, a convergência é quadrática.</p>
        <p>\\[x_{k+1}=x_k-\\frac{f(x_k)}{f'(x_k)}\\]</p>
        <div>
          <iframe
            class="cn-frame"
            src="assets/ms211/anim/zeros.html?metodo=newton"
            frameborder="0"
            loading="lazy"
            title="Animação interativa do método de Newton"
          ></iframe>
        </div>

        <br /><br />
        <p>Método da Secante:</p>
        <p>Troca f′(x<sub>k</sub>) do método de Newton pela inclinação da reta secante pelos dois últimos pontos.</p>
        <p>\\[x_{k+1}=x_k-f(x_k)\\,\\frac{x_k-x_{k-1}}{f(x_k)-f(x_{k-1})}\\]</p>
        <div>
          <iframe
            class="cn-frame"
            src="assets/ms211/anim/zeros.html?metodo=secante"
            frameborder="0"
            loading="lazy"
            title="Animação interativa do método da secante"
          ></iframe>
        </div>
      </div>
    </section>
    <section class="lesson-section" id="topic-2">
      <div class="container">
        <h4>Sistemas Lineares - Métodos Diretos</h4>
        <h5>Sistema Triangular Inferior (substituição direta/progressiva)</h5>
        <p>\\[\\begin{pmatrix} l_{11} & & & \\\\ l_{21} & l_{22} & & \\\\ \\vdots & & \\ddots & \\\\ l_{n1} & l_{n2} & \\cdots & l_{nn}\\end{pmatrix}\\begin{pmatrix}x_1\\\\x_2\\\\\\vdots\\\\x_n\\end{pmatrix}=\\begin{pmatrix}b_1\\\\b_2\\\\\\vdots\\\\b_n\\end{pmatrix}\\quad\\Longrightarrow\\quad x_i=\\frac{b_i-\\sum_{j=1}^{i-1}l_{ij}\\,x_j}{l_{ii}},\\quad i=1,\\dots,n\\]</p>
        <div class="code-pair">
          <figure class="code-panel">
            <figcaption>Python</figcaption>
            <pre
          class="codeinput"
        ><span class="keyword">import</span> numpy <span class="keyword">as</span> np

<span class="keyword">def</span> subdireta(A, b):
    <span class="string">"""Resolve Ax = b com A triangular inferior
    (substituição progressiva)."""</span>
    n = len(b)
    x = np.zeros(n)
    x[0] = b[0] / A[0, 0]
    <span class="keyword">for</span> i <span class="keyword">in</span> range(1, n):
        s = 0
        <span class="keyword">for</span> j <span class="keyword">in</span> range(i):
            s += A[i, j] * x[j]
        x[i] = (b[i] - s) / A[i, i]
    <span class="keyword">return</span> x</pre>
          </figure>
          <figure class="code-panel">
            <figcaption>MATLAB</figcaption>
            <pre class="codeinput"><span class="keyword">function</span> x = subdireta(A, b)
<span class="comment">% Resolve Ax = b com A triangular inferior (substituição</span>
<span class="comment">% progressiva).</span>
  n = length(b);
  x = zeros(n, 1);
  x(1) = b(1)/A(1,1);
  <span class="keyword">for</span> i = 2:n
    s = 0;
    <span class="keyword">for</span> j = 1:i-1
      s = s + A(i,j)*x(j);
    <span class="keyword">end</span>
    x(i) = (b(i) - s)/A(i,i);
  <span class="keyword">end</span>
<span class="keyword">end</span></pre>
          </figure>
        </div>
        <br /><br />

        <h5>Sistema Triangular Superior (substituição regressiva)</h5>
        <p>\\[x_i=\\frac{b_i-\\sum_{j=i+1}^{n}u_{ij}\\,x_j}{u_{ii}},\\quad i=n,\\,n-1,\\,\\dots,\\,1\\]</p>
        <div class="code-pair">
          <figure class="code-panel">
            <figcaption>Python</figcaption>
            <pre
          class="codeinput"
        ><span class="keyword">import</span> numpy <span class="keyword">as</span> np

<span class="keyword">def</span> subreg(A, b):
    <span class="string">"""Resolve Ax = b com A triangular superior
    (substituição regressiva)."""</span>
    n = len(b)
    x = np.zeros(n)
    x[n-1] = b[n-1] / A[n-1, n-1]
    <span class="keyword">for</span> i <span class="keyword">in</span> range(n-2, -1, -1):
        s = 0
        <span class="keyword">for</span> j <span class="keyword">in</span> range(i+1, n):
            s += A[i, j] * x[j]
        x[i] = (b[i] - s) / A[i, i]
    <span class="keyword">return</span> x</pre>
          </figure>
          <figure class="code-panel">
            <figcaption>MATLAB</figcaption>
            <pre class="codeinput"><span class="keyword">function</span> x = subreg(A, b)
<span class="comment">% Resolve Ax = b com A triangular superior (substituição</span>
<span class="comment">% regressiva).</span>
  n = length(b);
  x = zeros(n, 1);
  x(n) = b(n)/A(n,n);
  <span class="keyword">for</span> i = n-1:-1:1
    s = 0;
    <span class="keyword">for</span> j = i+1:n
      s = s + A(i,j)*x(j);
    <span class="keyword">end</span>
    x(i) = (b(i) - s)/A(i,i);
  <span class="keyword">end</span>
<span class="keyword">end</span></pre>
          </figure>
        </div>
        <br /><br />

        <h5>Eliminação de Gauss</h5>
        <p>Escalonamento: em cada coluna k, zeramos os elementos abaixo do pivô a<sub>kk</sub> e depois resolvemos o sistema triangular superior por substituição regressiva. Exemplo:</p>
        <p>\\[m_{ik}=\\frac{a_{ik}^{(k)}}{a_{kk}^{(k)}},\\qquad L_i\\leftarrow L_i-m_{ik}\\,L_k,\\qquad i=k+1,\\dots,n\\]</p>
        <p>\\[\\left(\\begin{array}{rrr|r} 2 & 1 & 1 & 5\\\\ 4 & -6 & 0 & -2\\\\ -2 & 7 & 2 & 9\\end{array}\\right)\\xrightarrow[\\;m_{31}=-1\\;]{\\;m_{21}=2\\;}\\left(\\begin{array}{rrr|r} 2 & 1 & 1 & 5\\\\ 0 & -8 & -2 & -12\\\\ 0 & 8 & 3 & 14\\end{array}\\right)\\xrightarrow{\\;m_{32}=-1\\;}\\left(\\begin{array}{rrr|r} 2 & 1 & 1 & 5\\\\ 0 & -8 & -2 & -12\\\\ 0 & 0 & 1 & 2\\end{array}\\right)\\]</p>
        <p>\\[z=2,\\qquad y=\\frac{-12+2z}{-8}=1,\\qquad x=\\frac{5-y-z}{2}=1\\]</p>
        <div class="code-pair">
          <figure class="code-panel">
            <figcaption>Python</figcaption>
            <pre
          class="codeinput"
        ><span class="keyword">import</span> numpy <span class="keyword">as</span> np

<span class="keyword">def</span> eliminacao_gauss(A, b):
    <span class="string">"""Eliminação de Gauss: transforma Ax = b no sistema
    triangular Ux = c."""</span>
    <span class="comment"># cópias: A e b originais não mudam</span>
    A = np.array(A, dtype=float)
    b = np.array(b, dtype=float)
    n = len(b)
    <span class="keyword">for</span> j <span class="keyword">in</span> range(n-1):
        <span class="keyword">for</span> i <span class="keyword">in</span> range(j+1, n):
            m = A[i, j] / A[j, j]   <span class="comment"># multiplicador</span>
            <span class="keyword">for</span> k <span class="keyword">in</span> range(j, n):
                A[i, k] -= m * A[j, k]
            b[i] -= m * b[j]
    <span class="keyword">return</span> A, b</pre>
          </figure>
          <figure class="code-panel">
            <figcaption>MATLAB</figcaption>
            <pre class="codeinput"><span class="keyword">function</span> [U, c] = eliminacao_gauss(A, b)
<span class="comment">% Eliminação de Gauss: transforma Ax = b no sistema</span>
<span class="comment">% triangular Ux = c.</span>
  n = length(b);
  <span class="keyword">for</span> j = 1:n-1
    <span class="keyword">for</span> i = j+1:n
      m = A(i,j)/A(j,j);   <span class="comment">% multiplicador</span>
      <span class="keyword">for</span> k = j:n
        A(i,k) = A(i,k) - m*A(j,k);
      <span class="keyword">end</span>
      b(i) = b(i) - m*b(j);
    <span class="keyword">end</span>
  <span class="keyword">end</span>
  U = A;
  c = b;
<span class="keyword">end</span></pre>
          </figure>
        </div>
        <br /><br />

        <h5>Eliminação de Gauss com pivoteamento Parcial</h5>
        <p>Antes de eliminar a coluna k, trocamos a linha do pivô pela linha com o maior elemento em módulo nessa coluna. Os multiplicadores ficam limitados por 1, o que reduz a propagação de erros de arredondamento.</p>
        <p>\\[|a_{pk}^{(k)}|=\\max_{k\\le i\\le n}|a_{ik}^{(k)}|,\\qquad L_k\\leftrightarrow L_p,\\qquad |m_{ik}|=\\left|\\frac{a_{ik}^{(k)}}{a_{kk}^{(k)}}\\right|\\le 1\\]</p>
        <div class="code-pair">
          <figure class="code-panel">
            <figcaption>Python</figcaption>
            <pre
          class="codeinput"
        ><span class="keyword">import</span> numpy <span class="keyword">as</span> np

<span class="keyword">def</span> eliminacao_gauss_pp(A, b):
    <span class="string">"""Eliminação de Gauss com pivoteamento parcial: Ax =
    b vira Ux = c."""</span>
    A = np.array(A, dtype=float)
    b = np.array(b, dtype=float)
    n = len(b)
    <span class="keyword">for</span> j <span class="keyword">in</span> range(n-1):
        <span class="comment"># pivô: o maior |A[i, j]|, para i = j, ..., n-1</span>
        r = j
        w = abs(A[j, j])
        <span class="keyword">for</span> i <span class="keyword">in</span> range(j+1, n):
            <span class="keyword">if</span> abs(A[i, j]) &gt; w:
                w = abs(A[i, j])
                r = i
        <span class="comment"># troca as linhas j e r de A e de b</span>
        A[[j, r]] = A[[r, j]]
        b[[j, r]] = b[[r, j]]
        <span class="keyword">for</span> i <span class="keyword">in</span> range(j+1, n):
            m = A[i, j] / A[j, j]
            <span class="keyword">for</span> k <span class="keyword">in</span> range(j, n):
                A[i, k] -= m * A[j, k]
            b[i] -= m * b[j]
    <span class="keyword">return</span> A, b</pre>
          </figure>
          <figure class="code-panel">
            <figcaption>MATLAB</figcaption>
            <pre
          class="codeinput"
        ><span class="keyword">function</span> [U, c] = eliminacao_gauss_pp(A, b)
<span class="comment">% Eliminação de Gauss com pivoteamento parcial: Ax = b</span>
<span class="comment">% vira Ux = c.</span>
  n = length(b);
  <span class="keyword">for</span> j = 1:n-1
    <span class="comment">% pivô: o maior |A(i,j)|, para i = j, ..., n</span>
    r = j;
    w = abs(A(j,j));
    <span class="keyword">for</span> i = j+1:n
      <span class="keyword">if</span> abs(A(i,j)) &gt; w
        w = abs(A(i,j));
        r = i;
      <span class="keyword">end</span>
    <span class="keyword">end</span>
    <span class="comment">% troca as linhas j e r de A e de b</span>
    A([j r],:) = A([r j],:);
    b([j r]) = b([r j]);
    <span class="keyword">for</span> i = j+1:n
      m = A(i,j)/A(j,j);
      <span class="keyword">for</span> k = j:n
        A(i,k) = A(i,k) - m*A(j,k);
      <span class="keyword">end</span>
      b(i) = b(i) - m*b(j);
    <span class="keyword">end</span>
  <span class="keyword">end</span>
  U = A;
  c = b;
<span class="keyword">end</span></pre>
          </figure>
        </div>

        <br /><br />
        <h4>Sistemas Lineares - Métodos Iterativos</h4>

        <p>
          Métodos de Jacobi (branco) e Gauss-Seidel (vermelho) para \\(2x+y=1,\\; 3x+4y=-1\\). Os
          coeficientes podem ser alterados na animação.
        </p>
        <div>
          <iframe
            class="cn-frame"
            src="assets/ms211/anim/sistemas.html?metodo=iterativo"
            frameborder="0"
            loading="lazy"
            title="Animação interativa dos métodos de Jacobi e Gauss-Seidel"
          ></iframe>
        </div>
        <br /><br />

        <h5>Método de Jacobi</h5>
        <p>Cada equação é resolvida para a sua incógnita da diagonal, usando somente os valores da iteração anterior. Exemplo, a partir de x<sup>(0)</sup> = (0, 0):</p>
        <p>\\[x_i^{(k+1)}=\\frac{1}{a_{ii}}\\Big(b_i-\\sum_{j\\ne i}a_{ij}\\,x_j^{(k)}\\Big),\\quad i=1,\\dots,n\\]</p>
        <p>\\[\\begin{cases}2x+y=1\\\\3x+4y=-1\\end{cases}\\;\\Longrightarrow\\;\\begin{cases}x^{(k+1)}=\\dfrac{1-y^{(k)}}{2}\\\\[2mm] y^{(k+1)}=\\dfrac{-1-3x^{(k)}}{4}\\end{cases}\\]</p>
        <p>\\[\\begin{pmatrix}0\\\\0\\end{pmatrix}\\to\\begin{pmatrix}0{,}5\\\\-0{,}25\\end{pmatrix}\\to\\begin{pmatrix}0{,}625\\\\-0{,}625\\end{pmatrix}\\to\\begin{pmatrix}0{,}8125\\\\-0{,}71875\\end{pmatrix}\\to\\cdots\\to\\begin{pmatrix}1\\\\-1\\end{pmatrix}\\]</p>
        <div class="code-pair">
          <figure class="code-panel">
            <figcaption>Python</figcaption>
            <pre
          class="codeinput"
        ><span class="keyword">import</span> numpy <span class="keyword">as</span> np

<span class="keyword">def</span> jacobi(A, b, x, kmax, tol):
    <span class="string">"""Método de Jacobi para Ax = b, a partir da
    aproximação inicial x."""</span>
    n = len(b)
    x = np.array(x, dtype=float)
    xx = np.zeros(n)
    k = 0
    dr = tol + 1
    <span class="keyword">while</span> k &lt; kmax <span class="keyword">and</span> dr &gt; tol:
        k += 1
        <span class="keyword">for</span> i <span class="keyword">in</span> range(n):
            s = 0
            <span class="keyword">for</span> j <span class="keyword">in</span> range(n):
                <span class="keyword">if</span> j != i:
                    s += A[i, j] * x[j]
            xx[i] = (b[i] - s) / A[i, i]
        <span class="comment"># máximo dos módulos das diferenças</span>
        dr = np.linalg.norm(xx - x, np.inf)
        x = xx.copy()
    <span class="keyword">return</span> x, k</pre>
          </figure>
          <figure class="code-panel">
            <figcaption>MATLAB</figcaption>
            <pre
          class="codeinput"
        ><span class="keyword">function</span> [x, k] = jacobi(A, b, x, kmax, tol)
<span class="comment">% Método de Jacobi para Ax = b, a partir da aproximação</span>
<span class="comment">% inicial x.</span>
  n = length(b);
  x = x(:);
  xx = zeros(n, 1);
  k = 0;
  dr = tol + 1;
  <span class="keyword">while</span> k &lt; kmax &amp;&amp; dr &gt; tol
    k = k + 1;
    <span class="keyword">for</span> i = 1:n
      s = 0;
      <span class="keyword">for</span> j = 1:n
        <span class="keyword">if</span> j ~= i
          s = s + A(i,j)*x(j);
        <span class="keyword">end</span>
      <span class="keyword">end</span>
      xx(i) = (b(i) - s)/A(i,i);
    <span class="keyword">end</span>
    <span class="comment">% máximo dos módulos das diferenças entre xx e x</span>
    dr = norm(xx - x, inf);
    x = xx;
  <span class="keyword">end</span>
<span class="keyword">end</span></pre>
          </figure>
        </div>
        <br /><br />

        <h5>Método de Jacobi (versão matricial)</h5>
        <p>L é a parte estritamente triangular inferior de A, D a diagonal e U a parte estritamente triangular superior.</p>
        <p>\\[A=L+D+U,\\qquad x^{(k+1)}=-D^{-1}(L+U)\\,x^{(k)}+D^{-1}b\\]</p>
        <div class="code-pair">
          <figure class="code-panel">
            <figcaption>Python</figcaption>
            <pre
          class="codeinput"
        ><span class="keyword">import</span> numpy <span class="keyword">as</span> np

<span class="keyword">def</span> jacobi_matricial(A, b, x, kmax, tol):
    <span class="string">"""Jacobi na forma matricial: x(k+1) = D^(-1) (b - (A
    - D) x(k))."""</span>
    <span class="comment"># matriz diagonal com a diagonal principal de A</span>
    D = np.diag(np.diag(A))
    Di = np.diag(1 / np.diag(A))    <span class="comment"># inversa de D</span>
    R = A - D
    x = np.array(x, dtype=float)
    k = 0
    dr = tol + 1
    <span class="keyword">while</span> k &lt; kmax <span class="keyword">and</span> dr &gt; tol:
        k += 1
        xx = Di @ (b - R @ x)
        dr = np.linalg.norm(xx - x, np.inf)
        x = xx
    <span class="keyword">return</span> x, k</pre>
          </figure>
          <figure class="code-panel">
            <figcaption>MATLAB</figcaption>
            <pre
          class="codeinput"
        ><span class="keyword">function</span> [x, k] = jacobi_matricial(A, b, x, kmax, tol)
<span class="comment">% Método de Jacobi na forma matricial: x(k+1) = D^(-1) (b</span>
<span class="comment">% - (A - D) x(k)).</span>
  <span class="comment">% matriz diagonal com a diagonal principal de A</span>
  D = diag(diag(A));
  Di = diag(1./diag(A));   <span class="comment">% inversa de D</span>
  R = A - D;
  x = x(:);
  b = b(:);
  k = 0;
  dr = tol + 1;
  <span class="keyword">while</span> k &lt; kmax &amp;&amp; dr &gt; tol
    k = k + 1;
    xx = Di*(b - R*x);
    dr = norm(xx - x, inf);
    x = xx;
  <span class="keyword">end</span>
<span class="keyword">end</span></pre>
          </figure>
        </div>
        <br /><br />

        <h5>Método de Gauss-Seidel</h5>
        <p>Como no Jacobi, mas cada componente nova já é usada no cálculo das seguintes. No mesmo exemplo:</p>
        <p>\\[x_i^{(k+1)}=\\frac{1}{a_{ii}}\\Big(b_i-\\sum_{j\\lt i}a_{ij}\\,x_j^{(k+1)}-\\sum_{j>i}a_{ij}\\,x_j^{(k)}\\Big)\\]</p>
        <p>\\[\\begin{cases}x^{(k+1)}=\\dfrac{1-y^{(k)}}{2}\\\\[2mm] y^{(k+1)}=\\dfrac{-1-3x^{(k+1)}}{4}\\end{cases}:\\quad\\begin{pmatrix}0\\\\0\\end{pmatrix}\\to\\begin{pmatrix}0{,}5\\\\-0{,}625\\end{pmatrix}\\to\\begin{pmatrix}0{,}8125\\\\-0{,}859375\\end{pmatrix}\\to\\begin{pmatrix}0{,}9297\\\\-0{,}9473\\end{pmatrix}\\to\\cdots\\]</p>
        <div class="code-pair">
          <figure class="code-panel">
            <figcaption>Python</figcaption>
            <pre
          class="codeinput"
        ><span class="keyword">import</span> numpy <span class="keyword">as</span> np

<span class="keyword">def</span> gseidel(A, b, x, kmax, tol):
    <span class="string">"""Método de Gauss-Seidel para Ax = b, a partir da
    aproximação inicial x."""</span>
    n = len(b)
    x = np.array(x, dtype=float)
    xx = x.copy()
    k = 0
    dr = tol + 1
    <span class="keyword">while</span> k &lt; kmax <span class="keyword">and</span> dr &gt; tol:
        k += 1
        <span class="keyword">for</span> i <span class="keyword">in</span> range(n):
            s = 0
            <span class="keyword">for</span> j <span class="keyword">in</span> range(i):
                <span class="comment"># componentes já atualizadas</span>
                s += A[i, j] * xx[j]
            <span class="keyword">for</span> j <span class="keyword">in</span> range(i+1, n):
                <span class="comment"># componentes da iteração anterior</span>
                s += A[i, j] * x[j]
            xx[i] = (b[i] - s) / A[i, i]
        dr = np.linalg.norm(xx - x, np.inf)
        x = xx.copy()
    <span class="keyword">return</span> x, k</pre>
          </figure>
          <figure class="code-panel">
            <figcaption>MATLAB</figcaption>
            <pre
          class="codeinput"
        ><span class="keyword">function</span> [x, k] = gseidel(A, b, x, kmax, tol)
<span class="comment">% Método de Gauss-Seidel para Ax = b, a partir da</span>
<span class="comment">% aproximação inicial x.</span>
  n = length(b);
  x = x(:);
  xx = x;
  k = 0;
  dr = tol + 1;
  <span class="keyword">while</span> k &lt; kmax &amp;&amp; dr &gt; tol
    k = k + 1;
    <span class="keyword">for</span> i = 1:n
      s = 0;
      <span class="keyword">for</span> j = 1:i-1
        <span class="comment">% componentes já atualizadas</span>
        s = s + A(i,j)*xx(j);
      <span class="keyword">end</span>
      <span class="keyword">for</span> j = i+1:n
        <span class="comment">% componentes da iteração anterior</span>
        s = s + A(i,j)*x(j);
      <span class="keyword">end</span>
      xx(i) = (b(i) - s)/A(i,i);
    <span class="keyword">end</span>
    dr = norm(xx - x, inf);
    x = xx;
  <span class="keyword">end</span>
<span class="keyword">end</span></pre>
          </figure>
        </div>
        <br /><br />

        <h5>Método de Gauss-Seidel (versão matricial)</h5>
        <p>\\[(L+D)\\,x^{(k+1)}=-U\\,x^{(k)}+b\\quad\\Longleftrightarrow\\quad x^{(k+1)}=-(L+D)^{-1}U\\,x^{(k)}+(L+D)^{-1}b\\]</p>
        <div class="code-pair">
          <figure class="code-panel">
            <figcaption>Python</figcaption>
            <pre
          class="codeinput"
        ><span class="keyword">import</span> numpy <span class="keyword">as</span> np

<span class="keyword">def</span> gseidel_matricial(A, b, x, kmax, tol):
    <span class="string">"""Gauss-Seidel na forma matricial: x(k+1) = L^(-1) (b
    - U x(k)).
    Usa a função subdireta."""</span>
    n = len(b)
    <span class="comment"># L[i, j] = A[i, j] se i &gt;= j, e 0 caso contrário</span>
    L = np.tril(A)
    U = A - L
    I = np.eye(n)
    Li = np.zeros((n, n))
    <span class="keyword">for</span> j <span class="keyword">in</span> range(n):   <span class="comment"># inversa de L, coluna por coluna</span>
        Li[:, j] = subdireta(L, I[:, j])
    x = np.array(x, dtype=float)
    k = 0
    dr = tol + 1
    <span class="keyword">while</span> k &lt; kmax <span class="keyword">and</span> dr &gt; tol:
        k += 1
        xx = Li @ (b - U @ x)
        dr = np.linalg.norm(xx - x, np.inf)
        x = xx
    <span class="keyword">return</span> x, k</pre>
          </figure>
          <figure class="code-panel">
            <figcaption>MATLAB</figcaption>
            <pre
          class="codeinput"
        ><span class="keyword">function</span> [x, k] = gseidel_matricial(A, b, x, kmax, tol)
<span class="comment">% Gauss-Seidel na forma matricial: x(k+1) = L^(-1) (b - U</span>
<span class="comment">% x(k)).</span>
<span class="comment">% Usa a função subdireta.</span>
  n = length(b);
  <span class="comment">% L(i,j) = A(i,j) se i &gt;= j, e 0 caso contrário</span>
  L = tril(A);
  U = A - L;
  I = eye(n);
  Li = zeros(n);
  <span class="keyword">for</span> j = 1:n    <span class="comment">% inversa de L, coluna por coluna</span>
    Li(:,j) = subdireta(L, I(:,j));
  <span class="keyword">end</span>
  x = x(:);
  b = b(:);
  k = 0;
  dr = tol + 1;
  <span class="keyword">while</span> k &lt; kmax &amp;&amp; dr &gt; tol
    k = k + 1;
    xx = Li*(b - U*x);
    dr = norm(xx - x, inf);
    x = xx;
  <span class="keyword">end</span>
<span class="keyword">end</span></pre>
          </figure>
        </div>
        <br /><br />

        <h5>Critério das Linhas</h5>
        <p>Condição suficiente (diagonal estritamente dominante por linhas):</p>
        <p>\\[\\alpha_i=\\frac{1}{|a_{ii}|}\\sum_{j\\ne i}|a_{ij}|,\\qquad \\max_{1\\le i\\le n}\\alpha_i<1\\;\\Longrightarrow\\;\\text{Jacobi e Gauss-Seidel convergem}\\]</p>
        <div class="code-pair">
          <figure class="code-panel">
            <figcaption>Python</figcaption>
            <pre
          class="codeinput"
        ><span class="keyword">import</span> numpy <span class="keyword">as</span> np

<span class="keyword">def</span> criterio_linhas(A):
    <span class="string">"""Critério das linhas: se alfa &lt; 1, Jacobi e Gauss-
    Seidel convergem."""</span>
    n = A.shape[0]
    a = np.zeros(n)
    <span class="keyword">for</span> i <span class="keyword">in</span> range(n):
        s = 0
        <span class="keyword">for</span> j <span class="keyword">in</span> range(n):
            <span class="keyword">if</span> j != i:
                s += abs(A[i, j])
        a[i] = s / abs(A[i, i])
    <span class="keyword">return</span> a.max()</pre>
          </figure>
          <figure class="code-panel">
            <figcaption>MATLAB</figcaption>
            <pre class="codeinput"><span class="keyword">function</span> alfa = criterio_linhas(A)
<span class="comment">% Critério das linhas: se alfa &lt; 1, Jacobi e Gauss-Seidel</span>
<span class="comment">% convergem.</span>
  n = size(A, 1);
  a = zeros(n, 1);
  <span class="keyword">for</span> i = 1:n
    s = 0;
    <span class="keyword">for</span> j = 1:n
      <span class="keyword">if</span> j ~= i
        s = s + abs(A(i,j));
      <span class="keyword">end</span>
    <span class="keyword">end</span>
    a(i) = s/abs(A(i,i));
  <span class="keyword">end</span>
  alfa = max(a);
<span class="keyword">end</span></pre>
          </figure>
        </div>
        <br /><br />

        <h5>Critério de Sassenfeld</h5>
        <p>\\[\\beta_1=\\frac{1}{|a_{11}|}\\sum_{j=2}^{n}|a_{1j}|,\\qquad \\beta_i=\\frac{1}{|a_{ii}|}\\Big(\\sum_{j\\lt i}|a_{ij}|\\,\\beta_j+\\sum_{j>i}|a_{ij}|\\Big)\\]</p>
        <p>\\[\\max_{1\\le i\\le n}\\beta_i<1\\;\\Longrightarrow\\;\\text{Gauss-Seidel converge}\\]</p>
        <div class="code-pair">
          <figure class="code-panel">
            <figcaption>Python</figcaption>
            <pre
          class="codeinput"
        ><span class="keyword">import</span> numpy <span class="keyword">as</span> np

<span class="keyword">def</span> sassenfeld(A):
    <span class="string">"""Critério de Sassenfeld: se beta &lt; 1, Gauss-Seidel
    converge."""</span>
    n = A.shape[0]
    bt = np.zeros(n)
    <span class="keyword">for</span> i <span class="keyword">in</span> range(n):
        s = 0
        <span class="keyword">for</span> j <span class="keyword">in</span> range(i):
            s += bt[j] * abs(A[i, j])
        <span class="keyword">for</span> j <span class="keyword">in</span> range(i+1, n):
            s += abs(A[i, j])
        bt[i] = s / abs(A[i, i])
    <span class="keyword">return</span> bt.max()</pre>
          </figure>
          <figure class="code-panel">
            <figcaption>MATLAB</figcaption>
            <pre class="codeinput"><span class="keyword">function</span> beta = sassenfeld(A)
<span class="comment">% Critério de Sassenfeld: se beta &lt; 1, Gauss-Seidel</span>
<span class="comment">% converge.</span>
  n = size(A, 1);
  bt = zeros(n, 1);
  <span class="keyword">for</span> i = 1:n
    s = 0;
    <span class="keyword">for</span> j = 1:i-1
      s = s + bt(j)*abs(A(i,j));
    <span class="keyword">end</span>
    <span class="keyword">for</span> j = i+1:n
      s = s + abs(A(i,j));
    <span class="keyword">end</span>
    bt(i) = s/abs(A(i,i));
  <span class="keyword">end</span>
  beta = max(bt);
<span class="keyword">end</span></pre>
          </figure>
        </div>
        <br /><br />

        <h4>Sistemas não-Lineares</h4>

        <h5>Métodos de Newton (branco) e Newton Modificado (verde)</h5>
        <p>\\[\\begin{cases}x^2+y^2-2=0\\\\[1mm] x^2-\\dfrac{y^2}{9}-1=0\\end{cases}\\]</p>
        <div>
          <iframe
            class="cn-frame"
            src="assets/ms211/anim/sistemas.html?metodo=newton"
            frameborder="0"
            loading="lazy"
            title="Animação interativa do método de Newton para sistemas"
          ></iframe>
        </div>
        <br /><br />
        <h5>Método de Newton</h5>
        <p>Em cada iteração, F é trocada pela sua aproximação linear em x<sup>(k)</sup> e resolvemos um sistema linear:</p>
        <p>\\[J(x)=\\begin{pmatrix}\\dfrac{\\partial f_1}{\\partial x_1} & \\cdots & \\dfrac{\\partial f_1}{\\partial x_n}\\\\ \\vdots & & \\vdots\\\\ \\dfrac{\\partial f_n}{\\partial x_1} & \\cdots & \\dfrac{\\partial f_n}{\\partial x_n}\\end{pmatrix},\\qquad J\\big(x^{(k)}\\big)\\,s^{(k)}=-F\\big(x^{(k)}\\big),\\qquad x^{(k+1)}=x^{(k)}+s^{(k)}\\]</p>
        <div class="code-pair">
          <figure class="code-panel">
            <figcaption>Python</figcaption>
            <pre
          class="codeinput"
        ><span class="keyword">import</span> numpy <span class="keyword">as</span> np

<span class="keyword">def</span> newton_sistema(F, J, x, tol1, tol2, kmax):
    <span class="string">"""Método de Newton para F(x) = 0, com J a matriz
    jacobiana de F.
    Cada passo resolve J(x) s = -F(x). Usa
    eliminacao_gauss_pp e subreg."""</span>
    x = np.array(x, dtype=float)
    k = 0
    dr = tol1 + 1
    fx = np.linalg.norm(F(x), np.inf)
    <span class="keyword">while</span> k &lt; kmax <span class="keyword">and</span> dr &gt; tol1 <span class="keyword">and</span> fx &gt; tol2:
        k += 1
        U, c = eliminacao_gauss_pp(J(x), -F(x))
        s = subreg(U, c)
        x = x + s
        dr = np.linalg.norm(s, np.inf)
        fx = np.linalg.norm(F(x), np.inf)
    <span class="keyword">return</span> x, k</pre>
          </figure>
          <figure class="code-panel">
            <figcaption>MATLAB</figcaption>
            <pre
          class="codeinput"
        ><span class="keyword">function</span> [x, k] = newton_sistema(F, J, x, tol1, tol2, kmax)
<span class="comment">% Método de Newton para F(x) = 0, com J a matriz jacobiana</span>
<span class="comment">% de F.</span>
<span class="comment">% Cada passo resolve J(x) s = -F(x). Usa</span>
<span class="comment">% eliminacao_gauss_pp e subreg.</span>
  x = x(:);
  k = 0;
  dr = tol1 + 1;
  fx = norm(F(x), inf);
  <span class="keyword">while</span> k &lt; kmax &amp;&amp; dr &gt; tol1 &amp;&amp; fx &gt; tol2
    k = k + 1;
    [U, c] = eliminacao_gauss_pp(J(x), -F(x));
    s = subreg(U, c);
    x = x + s;
    dr = norm(s, inf);
    fx = norm(F(x), inf);
  <span class="keyword">end</span>
<span class="keyword">end</span></pre>
          </figure>
        </div>
        <br />

        <h5>Método de Newton Modificado</h5>
        <p>A jacobiana é calculada e fatorada só no chute inicial; cada iteração resolve dois sistemas triangulares. É mais barato por iteração, mas a convergência passa a ser linear.</p>
        <p>\\[J\\big(x^{(0)}\\big)=P^{T}LU\\ \\text{(fatorada uma única vez)},\\qquad J\\big(x^{(0)}\\big)\\,s^{(k)}=-F\\big(x^{(k)}\\big),\\qquad x^{(k+1)}=x^{(k)}+s^{(k)}\\]</p>
        <div class="code-pair">
          <figure class="code-panel">
            <figcaption>Python</figcaption>
            <pre
          class="codeinput"
        ><span class="keyword">import</span> numpy <span class="keyword">as</span> np
<span class="keyword">from</span> scipy.linalg <span class="keyword">import</span> lu

<span class="keyword">def</span> newton_modificado(F, J, x, tol1, tol2, kmax):
    <span class="string">"""Newton modificado: a jacobiana é calculada e
    fatorada uma única vez.
    Usa subdireta e subreg."""</span>
    x = np.array(x, dtype=float)
    P, L, U = lu(J(x))   <span class="comment"># J(x0) = P L U</span>
    k = 0
    dr = tol1 + 1
    fx = np.linalg.norm(F(x), np.inf)
    <span class="keyword">while</span> k &lt; kmax <span class="keyword">and</span> dr &gt; tol1 <span class="keyword">and</span> fx &gt; tol2:
        k += 1
        y = subdireta(L, -P.T @ F(x))
        s = subreg(U, y)
        x = x + s
        dr = np.linalg.norm(s, np.inf)
        fx = np.linalg.norm(F(x), np.inf)
    <span class="keyword">return</span> x, k</pre>
          </figure>
          <figure class="code-panel">
            <figcaption>MATLAB</figcaption>
            <pre
          class="codeinput"
        ><span class="keyword">function</span> [x, k] = newton_modificado(F, J, x, tol1, tol2, kmax)
<span class="comment">% Newton modificado: a jacobiana é calculada e fatorada</span>
<span class="comment">% uma única vez.</span>
<span class="comment">% Usa subdireta e subreg.</span>
  x = x(:);
  [L, U, P] = lu(J(x));   <span class="comment">% P*J(x0) = L*U</span>
  k = 0;
  dr = tol1 + 1;
  fx = norm(F(x), inf);
  <span class="keyword">while</span> k &lt; kmax &amp;&amp; dr &gt; tol1 &amp;&amp; fx &gt; tol2
    k = k + 1;
    y = subdireta(L, -P*F(x));
    s = subreg(U, y);
    x = x + s;
    dr = norm(s, inf);
    fx = norm(F(x), inf);
  <span class="keyword">end</span>
<span class="keyword">end</span></pre>
          </figure>
        </div>
        <br /><br />

        <h5>Métodos de Broyden</h5>
        <p>B<sub>k</sub> aproxima a jacobiana e é corrigida a cada passo (atualização de posto 1) para satisfazer a equação secante B<sub>k+1</sub>s<sup>(k)</sup> = y<sup>(k)</sup>:</p>
        <p>\\[B_k\\,s^{(k)}=-F\\big(x^{(k)}\\big),\\qquad x^{(k+1)}=x^{(k)}+s^{(k)},\\qquad y^{(k)}=F\\big(x^{(k+1)}\\big)-F\\big(x^{(k)}\\big)\\]</p>
        <p>\\[B_{k+1}=B_k+\\frac{\\big(y^{(k)}-B_k\\,s^{(k)}\\big)\\,\\big(s^{(k)}\\big)^{T}}{\\big(s^{(k)}\\big)^{T}s^{(k)}}\\]</p>
        <div class="code-pair">
          <figure class="code-panel">
            <figcaption>Python</figcaption>
            <pre
          class="codeinput"
        ><span class="keyword">import</span> numpy <span class="keyword">as</span> np

<span class="keyword">def</span> broyden(F, B, x, tol1, tol2, kmax):
    <span class="string">"""Método de Broyden: B é uma aproximação inicial da
    jacobiana, como J(x0).
    Usa eliminacao_gauss_pp e subreg."""</span>
    x = np.array(x, dtype=float)
    B = np.array(B, dtype=float)
    k = 0
    dr = tol1 + 1
    Fx = F(x)
    <span class="keyword">while</span> (k &lt; kmax <span class="keyword">and</span> dr &gt; tol1
           <span class="keyword">and</span> np.linalg.norm(Fx, np.inf) &gt; tol2):
        k += 1
        U, c = eliminacao_gauss_pp(B, -Fx)
        s = subreg(U, c)
        x = x + s
        Fx = F(x)
        <span class="comment"># atualização de Broyden (B s = -F do passo</span>
        <span class="comment"># anterior)</span>
        B = B + np.outer(Fx, s) / (s @ s)
        dr = np.linalg.norm(s, np.inf)
    <span class="keyword">return</span> x, k</pre>
          </figure>
          <figure class="code-panel">
            <figcaption>MATLAB</figcaption>
            <pre
          class="codeinput"
        ><span class="keyword">function</span> [x, k] = broyden(F, B, x, tol1, tol2, kmax)
<span class="comment">% Método de Broyden: B é uma aproximação inicial da</span>
<span class="comment">% jacobiana, como J(x0).</span>
<span class="comment">% Usa eliminacao_gauss_pp e subreg.</span>
  x = x(:);
  k = 0;
  dr = tol1 + 1;
  Fx = F(x);
  <span class="keyword">while</span> k &lt; kmax &amp;&amp; dr &gt; tol1 &amp;&amp; norm(Fx, inf) &gt; tol2
    k = k + 1;
    [U, c] = eliminacao_gauss_pp(B, -Fx);
    s = subreg(U, c);
    x = x + s;
    Fx = F(x);
    <span class="comment">% atualização de Broyden (B*s = -F do passo anterior)</span>
    B = B + Fx*s'/(s'*s);
    dr = norm(s, inf);
  <span class="keyword">end</span>
<span class="keyword">end</span></pre>
          </figure>
        </div>
      </div>
    </section>
    <section class="lesson-section" id="topic-3">
      <div class="container">
        <br /><br />

        <h4>Interpolação Polinomial</h4>

        <p>Forma de Lagrange: dados n + 1 pontos (x<sub>k</sub>, y<sub>k</sub>) com x<sub>k</sub> distintos, existe um único polinômio de grau ≤ n que passa por eles.</p>
        <p>\\[p(x)=\\sum_{k=0}^{n}y_k\\,L_k(x),\\qquad L_k(x)=\\prod_{j\\ne k}\\frac{x-x_j}{x_k-x_j},\\qquad L_k(x_j)=\\begin{cases}1,&j=k\\\\0,&j\\ne k\\end{cases}\\]</p>
        <div>
          <iframe
            class="cn-frame"
            src="assets/ms211/anim/interp.html?modo=lagrange"
            frameborder="0"
            loading="lazy"
            title="Animação interativa da forma de Lagrange"
          ></iframe>
        </div>
        <br /><br />
        <h5>Forma de Newton: diferenças divididas e intervalos encaixantes</h5>
        <p>\\[p(x)=f[x_0]+f[x_0,x_1](x-x_0)+\\cdots+f[x_0,\\dots,x_n](x-x_0)\\cdots(x-x_{n-1})\\]</p>
        <p>\\[f[x_i]=f(x_i),\\qquad f[x_i,\\dots,x_{i+k}]=\\frac{f[x_{i+1},\\dots,x_{i+k}]-f[x_i,\\dots,x_{i+k-1}]}{x_{i+k}-x_i}\\]</p>
        <p>\\[\\begin{array}{c|cccc} x_0 & f[x_0] & & & \\\\ & & f[x_0,x_1] & & \\\\ x_1 & f[x_1] & & f[x_0,x_1,x_2] & \\\\ & & f[x_1,x_2] & & \\ddots\\\\ x_2 & f[x_2] & & \\vdots & \\\\ \\vdots & \\vdots & \\vdots & & \\end{array}\\]</p>
        <div class="code-pair">
          <figure class="code-panel">
            <figcaption>Python</figcaption>
            <pre
          class="codeinput"
        ><span class="keyword">import</span> numpy <span class="keyword">as</span> np

<span class="keyword">def</span> interp_newton(x, y, t):
    <span class="string">"""Polinômio interpolador na forma de Newton, avaliado
    em t (número ou vetor)."""</span>
    n = len(x)
    <span class="comment"># matriz de diferenças divididas</span>
    C = np.zeros((n, n))
    C[:, 0] = y
    <span class="keyword">for</span> j <span class="keyword">in</span> range(1, n):
        <span class="keyword">for</span> i <span class="keyword">in</span> range(n - j):
            C[i, j] = (C[i+1, j-1] - C[i, j-1]) / (x[i+j] - x[i])
    <span class="comment"># polinômio em t na forma de parênteses encaixados</span>
    d = C[0, :]
    p = np.zeros_like(np.asarray(t, dtype=float))
    <span class="keyword">for</span> k <span class="keyword">in</span> range(n-1, -1, -1):
        p = d[k] + (t - x[k]) * p
    <span class="keyword">return</span> p</pre>
          </figure>
          <figure class="code-panel">
            <figcaption>MATLAB</figcaption>
            <pre class="codeinput"><span class="keyword">function</span> p = interp_newton(x, y, t)
<span class="comment">% Polinômio interpolador na forma de Newton, avaliado em t</span>
<span class="comment">% (escalar ou vetor).</span>
  n = length(x);
  <span class="comment">% matriz de diferenças divididas</span>
  C = zeros(n);
  C(:,1) = y(:);
  <span class="keyword">for</span> j = 2:n
    <span class="keyword">for</span> i = 1:n+1-j
      C(i,j) = (C(i+1,j-1) - C(i,j-1))/(x(i+j-1) - x(i));
    <span class="keyword">end</span>
  <span class="keyword">end</span>
  <span class="comment">% polinômio em t na forma de parênteses encaixados</span>
  d = C(1,:);
  p = zeros(size(t));
  <span class="keyword">for</span> k = n:-1:1
    p = d(k) + (t - x(k)).*p;
  <span class="keyword">end</span>
<span class="keyword">end</span></pre>
          </figure>
        </div>
        <br />

        <p>Exemplo de interpolação de uma função a partir de valores tabelados</p>
        <div class="code-pair">
          <figure class="code-panel">
            <figcaption>Python</figcaption>
            <pre class="codeinput"><span class="comment"># Usa a função interp_newton.</span>
<span class="keyword">import</span> numpy <span class="keyword">as</span> np
<span class="keyword">import</span> matplotlib.pyplot <span class="keyword">as</span> plt

x = np.arange(0, 2.01, 0.2)
y = np.cos(np.pi * x)
tt = np.arange(-1, 2.001, 0.01)
p = interp_newton(x, y, tt)
z = np.cos(np.pi * tt)

plt.plot(tt, p, <span class="string">'r-'</span>, linewidth=2, label=<span class="string">'interpolação'</span>)
plt.plot(tt, z, <span class="string">'k--'</span>, linewidth=2, label=<span class="string">'função'</span>)
plt.plot(x, y, <span class="string">'bo'</span>, linewidth=2, label=<span class="string">'nós'</span>)
plt.grid(<span class="keyword">True</span>)
plt.legend()
plt.show()

<span class="comment"># calculado sobre os pontos tt[i]</span>
erro = np.linalg.norm(p - z, np.inf)
print(erro)</pre>
          </figure>
          <figure class="code-panel">
            <figcaption>MATLAB</figcaption>
            <pre class="codeinput"><span class="comment">% Usa a função interp_newton.</span>
x = 0:0.2:2;
y = cos(pi*x);
tt = -1:0.01:2;
p = interp_newton(x, y, tt);
z = cos(pi*tt);

plot(tt, p, <span class="string">'r-'</span>, <span class="string">'LineWidth'</span>, 2)
hold on
plot(tt, z, <span class="string">'k--'</span>, <span class="string">'LineWidth'</span>, 2)
plot(x, y, <span class="string">'bo'</span>, <span class="string">'LineWidth'</span>, 2)
hold off
grid on
legend(<span class="string">'interpolação'</span>, <span class="string">'função'</span>, <span class="string">'nós'</span>)

<span class="comment">% calculado sobre os pontos tt(i)</span>
erro = norm(p - z, inf)</pre>
          </figure>
        </div>
        <br />

        <div>
          <iframe
            class="cn-frame"
            src="assets/ms211/anim/interp.html?modo=newton"
            frameborder="0"
            loading="lazy"
            title="Animação interativa da forma de Newton"
          ></iframe>
        </div>
        <br />

        <h5>Fenômeno de Runge e Nós de Chebyshev</h5>

        <p>
          Representação do fenômeno de Runge para pontos igualmente espaçados (laranja) e interpolação
          nos nós de Chebyshev para a função \\[f(x)=\\dfrac{1}{1+25x^2}\\] Em verde, polinômio
          interpolador com nós:
          \\[x_k=\\dfrac{x_0+x_n}{2}-\\dfrac{x_n-x_0}{2}\\cos\\left(\\dfrac{k\\pi}{n}\\right)\\] Em azul,
          polinômio interpolador com nós:
          \\[x_k=\\dfrac{x_0+x_n}{2}-\\dfrac{x_n-x_0}{2}\\cos\\left(\\dfrac{(2k+1)\\pi}{2(n+1)}\\right)\\]
        </p>

        <div>
          <iframe
            class="cn-frame"
            src="assets/ms211/anim/interp.html?modo=runge"
            frameborder="0"
            loading="lazy"
            title="Animação interativa do fenômeno de Runge"
          ></iframe>
        </div>
        <br />

        <h5>Interpolação por partes</h5>

        <p>
          Polinômio interpolador por partes quadrático (verde), polinômio interpolador de grau 6
          (laranja) e spline cúbica (azul)
        </p>

        <div>
          <iframe
            class="cn-frame"
            src="assets/ms211/anim/interp.html?modo=partes"
            frameborder="0"
            loading="lazy"
            title="Animação interativa da interpolação por partes"
          ></iframe>
        </div>
        <br />

        <p>
          Interpolação linear por partes (azul), spline cúbica (verde) e polinômio interpolador de grau n
          (laranja)
        </p>

        <div>
          <iframe
            class="cn-frame"
            src="assets/ms211/anim/interp.html?modo=linear"
            frameborder="0"
            loading="lazy"
            title="Animação interativa da interpolação linear por partes"
          ></iframe>
        </div>
        <br />

      </div>
    </section>
    <section class="lesson-section" id="topic-4">
      <div class="container">
        <br />

        <h4>Método dos Quadrados Mínimos</h4>
        <p>\\[\\varphi(x)=\\alpha_1g_1(x)+\\cdots+\\alpha_mg_m(x),\\qquad \\min_{\\alpha}\\sum_{i=1}^{N}\\big(y_i-\\varphi(x_i)\\big)^2\\]</p>
        <p>\\[A=\\begin{pmatrix}g_1(x_1)&\\cdots&g_m(x_1)\\\\ \\vdots& &\\vdots\\\\ g_1(x_N)&\\cdots&g_m(x_N)\\end{pmatrix},\\qquad \\big(A^{T}A\\big)\\,\\alpha=A^{T}y\\quad\\text{(equações normais)}\\]</p>
        <p>\\[y\\approx a\\,e^{bx}\\;\\Longrightarrow\\;\\ln y\\approx\\ln a+b\\,x\\quad\\text{(linearização: ajuste de uma reta aos pontos }(x_i,\\ln y_i))\\]</p>
        <div>
          <iframe
            class="cn-frame"
            src="assets/ms211/anim/qm.html"
            frameborder="0"
            loading="lazy"
            title="Animação interativa do método dos quadrados mínimos"
          ></iframe>
        </div>
        <br />

        <div class="code-pair">
          <figure class="code-panel">
            <figcaption>Python</figcaption>
            <pre
          class="codeinput"
        ><span class="keyword">import</span> numpy <span class="keyword">as</span> np
<span class="keyword">import</span> matplotlib.pyplot <span class="keyword">as</span> plt

<span class="keyword">def</span> quadrados_minimos(x, y, g):
    <span class="string">"""Ajusta phi(x) = alfa[0] g[0](x) + ... + alfa[m-1]
    g[m-1](x) aos pontos (x, y)."""</span>
    G = np.column_stack([gj(x) <span class="keyword">for</span> gj <span class="keyword">in</span> g])
    A = G.T @ G   <span class="comment"># sistema normal</span>
    b = G.T @ y
    alfa = np.linalg.solve(A, b)
    <span class="comment"># soma dos quadrados dos resíduos</span>
    Jmin = np.sum((G @ alfa - y)**2)
    <span class="keyword">return</span> alfa, Jmin

x = np.array([-1, -0.75, -0.6, -0.5, -0.3, 0,
              0.2, 0.4, 0.5, 0.7, 1])
y = np.array([2.05, 1.15, 0.45, 0.4, 0.5, 0,
              0.2, 0.6, 0.51, 1.2, 2.05])
<span class="comment"># funções da base</span>
g = [<span class="keyword">lambda</span> x: x**2,
     <span class="keyword">lambda</span> x: x,
     <span class="keyword">lambda</span> x: np.ones_like(x)]
alfa, Jmin = quadrados_minimos(x, y, g)
print(alfa, Jmin)

<span class="comment"># gráfico</span>
phi = <span class="keyword">lambda</span> t: sum(a * gj(t) <span class="keyword">for</span> a, gj <span class="keyword">in</span> zip(alfa, g))
t = np.arange(-1.3, 1.3001, 0.01)
plt.plot(t, phi(t), <span class="string">'b-'</span>, linewidth=3)
plt.plot(x, y, <span class="string">'ro'</span>, linewidth=5)
plt.grid(<span class="keyword">True</span>)
plt.show()</pre>
          </figure>
          <figure class="code-panel">
            <figcaption>MATLAB</figcaption>
            <pre class="codeinput">x = [-1; -0.75; -0.6; -0.5; -0.3; 0;
     0.2; 0.4; 0.5; 0.7; 1];
y = [2.05; 1.15; 0.45; 0.4; 0.5; 0;
     0.2; 0.6; 0.51; 1.2; 2.05];
<span class="comment">% funções da base</span>
g = {@(x) x.^2, @(x) x, @(x) ones(size(x))};
[alfa, Jmin] = quadrados_minimos(x, y, g)

<span class="comment">% gráfico</span>
phi = @(t) alfa(1)*g{1}(t) + alfa(2)*g{2}(t) ...
           + alfa(3)*g{3}(t);
t = -1.3:0.01:1.3;
plot(t, phi(t), <span class="string">'b-'</span>, <span class="string">'LineWidth'</span>, 3)
hold on
plot(x, y, <span class="string">'ro'</span>, <span class="string">'LineWidth'</span>, 5)
hold off
grid on

<span class="keyword">function</span> [alfa, Jmin] = quadrados_minimos(x, y, g)
<span class="comment">% Ajusta phi(x) = alfa(1) g{1}(x) + ... + alfa(m) g{m}(x)</span>
<span class="comment">% aos pontos (x, y).</span>
  x = x(:);
  y = y(:);
  m = numel(g);
  G = zeros(length(x), m);
  <span class="keyword">for</span> j = 1:m
    G(:,j) = g{j}(x);
  <span class="keyword">end</span>
  A = G'*G;   <span class="comment">% sistema normal</span>
  b = G'*y;
  alfa = A\\b;
  <span class="comment">% soma dos quadrados dos resíduos</span>
  Jmin = sum((G*alfa - y).^2);
<span class="keyword">end</span></pre>
          </figure>
        </div>
        <br />
      </div>
    </section>
    <section class="lesson-section" id="topic-5">
      <div class="container">
        <br />
        <h4>Integração Numérica</h4>
        <p>Em cada caso, f é trocada por polinômios interpoladores em partes do intervalo e integramos esses polinômios.</p>
        <p>\\[h=\\frac{b-a}{m},\\qquad x_i=a+ih,\\qquad f_i=f(x_i),\\qquad i=0,1,\\dots,m\\]</p>
        <h5>Regra dos Trapézios repetida</h5>
        <p>\\[\\int_a^b f(x)\\,dx\\approx\\frac{h}{2}\\Big[f_0+2\\big(f_1+f_2+\\cdots+f_{m-1}\\big)+f_m\\Big],\\qquad E_T=-\\frac{(b-a)\\,h^2}{12}\\,f''(\\xi)\\]</p>
        <h5>Regra 1/3 de Simpson repetida (m par)</h5>
        <p>\\[\\int_a^b f(x)\\,dx\\approx\\frac{h}{3}\\Big[f_0+4\\big(f_1+f_3+\\cdots+f_{m-1}\\big)+2\\big(f_2+f_4+\\cdots+f_{m-2}\\big)+f_m\\Big],\\qquad E_S=-\\frac{(b-a)\\,h^4}{180}\\,f^{(4)}(\\xi)\\]</p>
        <h5>Regra 3/8 de Simpson repetida (m múltiplo de 3)</h5>
        <p>\\[\\int_a^b f(x)\\,dx\\approx\\frac{3h}{8}\\Big[f_0+3f_1+3f_2+2f_3+3f_4+3f_5+2f_6+\\cdots+3f_{m-1}+f_m\\Big],\\qquad E=-\\frac{(b-a)\\,h^4}{80}\\,f^{(4)}(\\xi)\\]</p>
        <div class="code-pair">
          <figure class="code-panel">
            <figcaption>Python</figcaption>
            <pre class="codeinput"><span class="keyword">import</span> numpy <span class="keyword">as</span> np

<span class="keyword">def</span> trapezios(f, a, b, m):
    <span class="string">"""Regra dos trapézios repetida com m subintervalos."""</span>
    h = (b - a) / m
    x = np.linspace(a, b, m + 1)
    y = f(x)
    <span class="keyword">return</span> h / 2 * (y[0] + 2 * np.sum(y[1:-1]) + y[-1])

<span class="keyword">def</span> simpson13(f, a, b, m):
    <span class="string">"""Regra 1/3 de Simpson repetida (m par)."""</span>
    <span class="keyword">if</span> m % 2 != 0:
        raise ValueError(<span class="string">'m precisa ser par'</span>)
    h = (b - a) / m
    x = np.linspace(a, b, m + 1)
    y = f(x)
    <span class="keyword">return</span> h / 3 * (y[0] + 4 * np.sum(y[1:-1:2]) + 2 * np.sum(y[2:-1:2]) + y[-1])

<span class="keyword">def</span> simpson38(f, a, b, m):
    <span class="string">"""Regra 3/8 de Simpson repetida (m múltiplo de 3)."""</span>
    <span class="keyword">if</span> m % 3 != 0:
        raise ValueError(<span class="string">'m precisa ser múltiplo de 3'</span>)
    h = (b - a) / m
    x = np.linspace(a, b, m + 1)
    y = f(x)
    soma3 = np.sum(y[1:-1]) - np.sum(y[3:-1:3])   <span class="comment"># nós que não são múltiplos de 3</span>
    <span class="keyword">return</span> 3 * h / 8 * (y[0] + 3 * soma3 + 2 * np.sum(y[3:-1:3]) + y[-1])

f = <span class="keyword">lambda</span> x: np.exp(x)
exato = np.e - 1
<span class="keyword">for</span> m <span class="keyword">in</span> [6, 12, 24]:
    print(m, abs(trapezios(f, 0, 1, m) - exato),
          abs(simpson13(f, 0, 1, m) - exato),
          abs(simpson38(f, 0, 1, m) - exato))</pre>
          </figure>
          <figure class="code-panel">
            <figcaption>MATLAB</figcaption>
            <pre class="codeinput">f = @(x) exp(x);
exato = exp(1) - 1;
<span class="keyword">for</span> m = [6 12 24]
  fprintf(<span class="string">'%d %.3e %.3e %.3e\\n'</span>, m, abs(trapezios(f, 0, 1, m) - exato), ...
          abs(simpson13(f, 0, 1, m) - exato), abs(simpson38(f, 0, 1, m) - exato));
<span class="keyword">end</span>

<span class="keyword">function</span> I = trapezios(f, a, b, m)
<span class="comment">% Regra dos trapézios repetida com m subintervalos.</span>
  h = (b - a)/m;
  x = linspace(a, b, m + 1);
  y = f(x);
  I = h/2*(y(1) + 2*sum(y(2:<span class="keyword">end</span>-1)) + y(<span class="keyword">end</span>));
<span class="keyword">end</span>

<span class="keyword">function</span> I = simpson13(f, a, b, m)
<span class="comment">% Regra 1/3 de Simpson repetida (m par).</span>
  <span class="keyword">if</span> mod(m, 2) ~= 0
    error(<span class="string">'m precisa ser par'</span>);
  <span class="keyword">end</span>
  h = (b - a)/m;
  x = linspace(a, b, m + 1);
  y = f(x);
  I = h/3*(y(1) + 4*sum(y(2:2:<span class="keyword">end</span>-1)) + 2*sum(y(3:2:<span class="keyword">end</span>-2)) + y(<span class="keyword">end</span>));
<span class="keyword">end</span>

<span class="keyword">function</span> I = simpson38(f, a, b, m)
<span class="comment">% Regra 3/8 de Simpson repetida (m múltiplo de 3).</span>
  <span class="keyword">if</span> mod(m, 3) ~= 0
    error(<span class="string">'m precisa ser múltiplo de 3'</span>);
  <span class="keyword">end</span>
  h = (b - a)/m;
  x = linspace(a, b, m + 1);
  y = f(x);
  mult3 = sum(y(4:3:<span class="keyword">end</span>-1));            <span class="comment">% nós internos múltiplos de 3</span>
  I = 3*h/8*(y(1) + 3*(sum(y(2:<span class="keyword">end</span>-1)) - mult3) + 2*mult3 + y(<span class="keyword">end</span>));
<span class="keyword">end</span></pre>
          </figure>
        </div>
        <br />
        <p>Escolha o método e a função e aumente a partição para ver o erro diminuir:</p>
        <div>
          <iframe
            class="cn-frame"
            src="assets/ms211/anim/integ.html"
            frameborder="0"
            loading="lazy"
            title="Animação interativa de integração numérica"
          ></iframe>
        </div>
        <br /><br />
        <h5>Quadratura Gaussiana</h5>
        <p>Os nós t<sub>i</sub> são as raízes do polinômio de Legendre P<sub>n</sub>; com n nós, a regra é exata para polinômios de grau até 2n − 1.</p>
        <p>\\[\\int_a^b f(x)\\,dx\\approx\\frac{b-a}{2}\\sum_{i=1}^{n}w_i\\,f\\Big(\\frac{(b-a)\\,t_i+a+b}{2}\\Big),\\qquad w_i=\\frac{2}{(1-t_i^2)\\,[P_n'(t_i)]^2}\\]</p>
        <div class="code-pair">
          <figure class="code-panel">
            <figcaption>Python</figcaption>
            <pre
          class="codeinput"
        ><span class="keyword">import</span> numpy <span class="keyword">as</span> np

<span class="keyword">def</span> nos_pesos_gauss(n):
    <span class="string">"""Nós e pesos de Gauss-Legendre em [-1, 1].
    Referência: Numerical Recipes in Fortran 77."""</span>
    x = np.zeros(n)
    w = np.zeros(n)
    eps = np.finfo(float).eps
    <span class="keyword">for</span> i <span class="keyword">in</span> range((n + 1) // 2):
        <span class="comment"># estimativa inicial</span>
        z = np.cos(np.pi * (i + 0.75) / (n + 0.5))
        z1 = z + 1
        <span class="keyword">while</span> abs(z - z1) &gt; eps:
            p1, p2 = 1.0, 0.0
            <span class="keyword">for</span> j <span class="keyword">in</span> range(1, n + 1):
                p3 = p2
                p2 = p1
                <span class="comment"># polinômio de Legendre</span>
                p1 = ((2*j - 1) * z * p2 - (j - 1) * p3) / j
            <span class="comment"># sua derivada</span>
            pp = n * (z * p1 - p2) / (z**2 - 1)
            z1 = z
            <span class="comment"># passo de Newton</span>
            z = z1 - p1 / pp
        x[i] = -z
        x[n-1-i] = z
        w[i] = 2 / ((1 - z**2) * pp**2)
        w[n-1-i] = w[i]
    <span class="keyword">return</span> x, w

<span class="keyword">def</span> gauss_legendre(f, a, b, n):
    <span class="string">"""Quadratura de Gauss-Legendre com n pontos em [a,
    b]."""</span>
    x, w = nos_pesos_gauss(n)
    <span class="comment"># leva os nós de [-1, 1] para [a, b]</span>
    x = 0.5 * (b + a + x * (b - a))
    <span class="keyword">return</span> 0.5 * (b - a) * (f(x) @ w)

f = <span class="keyword">lambda</span> x: np.exp(x)
I = gauss_legendre(f, 0, 1, 3)
erro = abs(I - (np.e - 1))
print(I, erro)</pre>
          </figure>
          <figure class="code-panel">
            <figcaption>MATLAB</figcaption>
            <pre class="codeinput">f = @(x) exp(x);
I = gauss_legendre(f, 0, 1, 3)
erro = abs(I - (exp(1) - 1))

<span class="keyword">function</span> I = gauss_legendre(f, a, b, n)
<span class="comment">% Quadratura de Gauss-Legendre com n pontos em [a, b].</span>
  [x, w] = nos_pesos_gauss(n);
  <span class="comment">% leva os nós de [-1, 1] para [a, b]</span>
  x = 0.5*(b + a + x*(b - a));
  I = 0.5*(b - a)*(f(x)'*w);
<span class="keyword">end</span>

<span class="keyword">function</span> [x, w] = nos_pesos_gauss(n)
<span class="comment">% Nós e pesos de Gauss-Legendre em [-1, 1].</span>
<span class="comment">% Referência: Numerical Recipes in Fortran 77.</span>
  x = zeros(n, 1);
  w = x;
  <span class="keyword">for</span> i = 1:floor((n + 1)/2)
    <span class="comment">% estimativa inicial</span>
    z = cos(pi*(i - 0.25)/(n + 0.5));
    z1 = z + 1;
    <span class="keyword">while</span> abs(z - z1) &gt; eps
      p1 = 1;
      p2 = 0;
      <span class="keyword">for</span> j = 1:n
        p3 = p2;
        p2 = p1;
        <span class="comment">% polinômio de Legendre</span>
        p1 = ((2*j - 1)*z*p2 - (j - 1)*p3)/j;
      <span class="keyword">end</span>
      <span class="comment">% sua derivada</span>
      pp = n*(z*p1 - p2)/(z^2 - 1);
      z1 = z;
      <span class="comment">% passo de Newton</span>
      z = z1 - p1/pp;
    <span class="keyword">end</span>
    x(i) = -z;
    x(n+1-i) = z;
    w(i) = 2/((1 - z^2)*pp^2);
    w(n+1-i) = w(i);
  <span class="keyword">end</span>
<span class="keyword">end</span></pre>
          </figure>
        </div>
        <br />

        <h6>Polinômios de Legendre</h6>
        <p>\\[P_0(x)=1,\\qquad P_1(x)=x,\\qquad P_j(x)=\\frac{(2j-1)\\,x\\,P_{j-1}(x)-(j-1)\\,P_{j-2}(x)}{j}\\]</p>
        <div class="code-pair">
          <figure class="code-panel">
            <figcaption>Python</figcaption>
            <pre
          class="codeinput"
        ><span class="keyword">import</span> numpy <span class="keyword">as</span> np

<span class="keyword">def</span> legendre_nos_pesos(n):
    <span class="string">"""Nós: raízes do polinômio de Legendre P_n.
    Pesos: w_i = 2/((1 - x_i^2) P_n'(x_i)^2)."""</span>
    P0 = np.array([1.0])
    P1 = np.array([1.0, 0.0])
    <span class="keyword">for</span> k <span class="keyword">in</span> range(1, n):
        <span class="comment"># (k+1) P_(k+1)(x) = (2k+1) x P_k(x) - k</span>
        <span class="comment"># P_(k-1)(x)</span>
        xPk = np.append(P1, 0)               <span class="comment"># x P_k(x)</span>
        Pk1 = np.concatenate(([0, 0], P0))   <span class="comment"># P_(k-1)(x)</span>
        P2 = ((2*k + 1) * xPk - k * Pk1) / (k + 1)
        P0, P1 = P1, P2
    x = np.sort(np.roots(P1).real)
    dP = np.polyval(np.polyder(P1), x)
    w = 2 / ((1 - x**2) * dP**2)
    <span class="keyword">return</span> x, w

n = 3
x, w = legendre_nos_pesos(n)
print(x, w)
a, b = 0, 1
<span class="comment"># nós levados para [a, b]</span>
xab = 0.5 * (b + a + x * (b - a))
print(xab)</pre>
          </figure>
          <figure class="code-panel">
            <figcaption>MATLAB</figcaption>
            <pre class="codeinput">n = 3;
[x, w] = legendre_nos_pesos(n)
a = 0;
b = 1;
xab = 0.5*(b + a + x*(b - a))   <span class="comment">% nós levados para [a, b]</span>

<span class="keyword">function</span> [x, w] = legendre_nos_pesos(n)
<span class="comment">% Nós: raízes do polinômio de Legendre P_n.</span>
<span class="comment">% Pesos: w_i = 2/((1 - x_i^2) P_n'(x_i)^2).</span>
  P0 = 1;
  P1 = [1 0];
  <span class="keyword">for</span> k = 1:n-1
    <span class="comment">% (k+1) P_(k+1)(x) = (2k+1) x P_k(x) - k P_(k-1)(x)</span>
    P2 = ((2*k + 1)*[P1 0] - k*[0 0 P0])/(k + 1);
    P0 = P1;
    P1 = P2;
  <span class="keyword">end</span>
  x = sort(roots(P1));
  dP = polyval(polyder(P1), x);
  w = 2./((1 - x.^2).*dP.^2);
<span class="keyword">end</span></pre>
          </figure>
        </div>
        <br />
      </div>
    </section>
    <section class="lesson-section" id="topic-6">
      <div class="container">
        <br />
        <h4>Problemas de Valor Inicial</h4>

        <p>\\[y'(t)=f(t,y(t))\\;,\\quad y(t_0)=y_0\\]</p>
        <br /><br />

        <p><a href="assets/ms211/anim/edo.html?metodo=euler">Método de Euler</a></p>
        <p>\\[y_{i+1}=y_i+h\\,f(t_i,y_i),\\qquad t_{i+1}=t_i+h\\]</p>
        <div>
          <iframe
            class="ode-frame"
            src="assets/ms211/anim/edo.html?metodo=euler"
            frameborder="0"
            loading="lazy"
            title="Animação interativa do método de Euler"
          ></iframe>
        </div>
        <br />
        <div class="code-pair">
          <figure class="code-panel">
            <figcaption>Python</figcaption>
            <pre
          class="codeinput"
        ><span class="keyword">import</span> numpy <span class="keyword">as</span> np
<span class="keyword">import</span> matplotlib.pyplot <span class="keyword">as</span> plt

<span class="keyword">def</span> euler(f, t0, tf, y0, h):
    <span class="string">"""Método de Euler para y' = f(t, y), y(t0) = y0, em
    [t0, tf]."""</span>
    n = round((tf - t0) / h)
    t = t0 + np.arange(n + 1) * h
    y = np.zeros(n + 1)
    y[0] = y0
    <span class="keyword">for</span> i <span class="keyword">in</span> range(n):
        y[i+1] = y[i] + h * f(t[i], y[i])
    <span class="keyword">return</span> t, y

f = <span class="keyword">lambda</span> t, y: 3*y*(1 - y) - y**2 / (1 + y**2)
h = 0.25
t, y = euler(f, 0, 10, 0.1, h)

plt.plot(t, y, <span class="string">'-*'</span>, linewidth=2, label=<span class="string">f'h={h}'</span>)
plt.legend()
plt.ylim(0, 1.2)
plt.grid(<span class="keyword">True</span>)
plt.title(<span class="string">'Euler'</span>)
plt.show()</pre>
          </figure>
          <figure class="code-panel">
            <figcaption>MATLAB</figcaption>
            <pre class="codeinput">f = @(t, y) 3*y.*(1 - y) - y.^2./(1 + y.^2);
h = 0.25;
[t, y] = euler(f, 0, 10, 0.1, h);

plot(t, y, <span class="string">'-*'</span>, <span class="string">'LineWidth'</span>, 2)
legend([<span class="string">'h='</span>, num2str(h)])
ylim([0 1.2])
grid on
title(<span class="string">'Euler'</span>)

<span class="keyword">function</span> [t, y] = euler(f, t0, tf, y0, h)
<span class="comment">% Método de Euler para y' = f(t, y), y(t0) = y0, em [t0,</span>
<span class="comment">% tf].</span>
  n = round((tf - t0)/h);
  t = t0 + (0:n)*h;
  y = zeros(1, n+1);
  y(1) = y0;
  <span class="keyword">for</span> i = 1:n
    y(i+1) = y(i) + h*f(t(i), y(i));
  <span class="keyword">end</span>
<span class="keyword">end</span></pre>
          </figure>
        </div>
        <br />

        <br /><br />

        <p><a href="assets/ms211/anim/edo.html?metodo=taylor2">Método de Série de Taylor de ordem 2</a></p>
        <p>\\[y_{i+1}=y_i+h\\,y'_i+\\frac{h^2}{2}\\,y''_i,\\qquad y'=f(t,y),\\qquad y''=f_t(t,y)+f_y(t,y)\\,f(t,y)\\]</p>
        <div>
          <iframe
            class="ode-frame"
            src="assets/ms211/anim/edo.html?metodo=taylor2"
            frameborder="0"
            loading="lazy"
            title="Animação interativa do método de Taylor de ordem 2"
          ></iframe>
        </div>
        <br />
        <div class="code-pair">
          <figure class="code-panel">
            <figcaption>Python</figcaption>
            <pre
          class="codeinput"
        ><span class="keyword">import</span> numpy <span class="keyword">as</span> np
<span class="keyword">import</span> matplotlib.pyplot <span class="keyword">as</span> plt

<span class="keyword">def</span> taylor2(f, ft, fy, t0, tf, y0, h):
    <span class="string">"""Método da série de Taylor de ordem 2: y'' = ft +
    fy*f."""</span>
    n = round((tf - t0) / h)
    t = t0 + np.arange(n + 1) * h
    y = np.zeros(n + 1)
    y[0] = y0
    <span class="keyword">for</span> i <span class="keyword">in</span> range(n):
        d2 = ft(t[i], y[i]) + fy(t[i], y[i]) * f(t[i], y[i])
        y[i+1] = y[i] + h * f(t[i], y[i]) + (h**2 / 2) * d2
    <span class="keyword">return</span> t, y

f = <span class="keyword">lambda</span> t, y: 3*y*(1 - y) - y**2 / (1 + y**2)
<span class="comment"># derivadas parciais de f</span>
ft = <span class="keyword">lambda</span> t, y: 0
fy = <span class="keyword">lambda</span> t, y: 3 - 6*y - 2*y / (1 + y**2)**2
h = 0.25
t, y = taylor2(f, ft, fy, 0, 10, 0.1, h)

plt.plot(t, y, <span class="string">'-*'</span>, linewidth=2, label=<span class="string">f'h={h}'</span>)
plt.legend()
plt.ylim(0, 1.2)
plt.grid(<span class="keyword">True</span>)
plt.title(<span class="string">'Taylor ordem 2'</span>)
plt.show()</pre>
          </figure>
          <figure class="code-panel">
            <figcaption>MATLAB</figcaption>
            <pre class="codeinput">f = @(t, y) 3*y.*(1 - y) - y.^2./(1 + y.^2);
<span class="comment">% derivadas parciais de f</span>
ft = @(t, y) 0;
fy = @(t, y) 3 - 6*y - 2*y./(1 + y.^2).^2;
h = 0.25;
[t, y] = taylor2(f, ft, fy, 0, 10, 0.1, h);

plot(t, y, <span class="string">'-*'</span>, <span class="string">'LineWidth'</span>, 2)
legend([<span class="string">'h='</span>, num2str(h)])
ylim([0 1.2])
grid on
title(<span class="string">'Taylor ordem 2'</span>)

<span class="keyword">function</span> [t, y] = taylor2(f, ft, fy, t0, tf, y0, h)
<span class="comment">% Método da série de Taylor de ordem 2: y'' = ft + fy*f.</span>
  n = round((tf - t0)/h);
  t = t0 + (0:n)*h;
  y = zeros(1, n+1);
  y(1) = y0;
  <span class="keyword">for</span> i = 1:n
    d2 = ft(t(i), y(i)) + fy(t(i), y(i))*f(t(i), y(i));
    y(i+1) = y(i) + h*f(t(i), y(i)) + (h^2/2)*d2;
  <span class="keyword">end</span>
<span class="keyword">end</span></pre>
          </figure>
        </div>
        <br />

        <br /><br />
        <p>
          <a href="assets/ms211/anim/edo.html?metodo=heun">Método de Heun (Runge-Kutta de 2ª ordem)</a>
        </p>
        <p>\\[K_1=f(t_i,y_i),\\qquad K_2=f(t_i+h,\\;y_i+hK_1),\\qquad y_{i+1}=y_i+\\frac{h}{2}\\,(K_1+K_2)\\]</p>

        <div>
          <iframe
            class="ode-frame"
            src="assets/ms211/anim/edo.html?metodo=heun"
            frameborder="0"
            loading="lazy"
            title="Animação interativa do método de Heun"
          ></iframe>
        </div>
        <br /><br />
        <div class="code-pair">
          <figure class="code-panel">
            <figcaption>Python</figcaption>
            <pre
          class="codeinput"
        ><span class="keyword">import</span> numpy <span class="keyword">as</span> np
<span class="keyword">import</span> matplotlib.pyplot <span class="keyword">as</span> plt

<span class="keyword">def</span> heun(f, t0, tf, y0, h):
    <span class="string">"""Método de Heun (Runge-Kutta de ordem 2)."""</span>
    n = round((tf - t0) / h)
    t = t0 + np.arange(n + 1) * h
    y = np.zeros(n + 1)
    y[0] = y0
    <span class="keyword">for</span> i <span class="keyword">in</span> range(n):
        K1 = f(t[i], y[i])
        K2 = f(t[i] + h, y[i] + h*K1)
        y[i+1] = y[i] + h * (K1 + K2) / 2
    <span class="keyword">return</span> t, y

f = <span class="keyword">lambda</span> t, y: 3*y*(1 - y) - y**2 / (1 + y**2)
t, y = heun(f, 0, 10, 0.1, 0.25)

plt.plot(t, y, <span class="string">'-*'</span>, linewidth=2)
plt.grid(<span class="keyword">True</span>)
plt.title(<span class="string">'Método de Heun (Runge-Kutta de ordem 2)'</span>)
plt.show()</pre>
          </figure>
          <figure class="code-panel">
            <figcaption>MATLAB</figcaption>
            <pre class="codeinput">f = @(t, y) 3*y.*(1 - y) - y.^2./(1 + y.^2);
[t, y] = heun(f, 0, 10, 0.1, 0.25);

plot(t, y, <span class="string">'-*'</span>, <span class="string">'LineWidth'</span>, 2)
grid on
title(<span class="string">'Método de Heun (Runge-Kutta de ordem 2)'</span>)

<span class="keyword">function</span> [t, y] = heun(f, t0, tf, y0, h)
<span class="comment">% Método de Heun (Runge-Kutta de ordem 2).</span>
  n = round((tf - t0)/h);
  t = t0 + (0:n)*h;
  y = zeros(1, n+1);
  y(1) = y0;
  <span class="keyword">for</span> i = 1:n
    K1 = f(t(i), y(i));
    K2 = f(t(i) + h, y(i) + h*K1);
    y(i+1) = y(i) + h*(K1 + K2)/2;
  <span class="keyword">end</span>
<span class="keyword">end</span></pre>
          </figure>
        </div>

        <br /><br />
        <p><a href="assets/ms211/anim/edo.html?metodo=rk4">Método de Runge-Kutta de 4ª ordem</a></p>
        <p>\\[K_1=f(t_i,y_i),\\qquad K_2=f\\big(t_i+\\tfrac h2,\\;y_i+\\tfrac h2K_1\\big),\\qquad K_3=f\\big(t_i+\\tfrac h2,\\;y_i+\\tfrac h2K_2\\big),\\qquad K_4=f(t_i+h,\\;y_i+hK_3)\\]</p>
        <p>\\[y_{i+1}=y_i+\\frac{h}{6}\\,\\big(K_1+2K_2+2K_3+K_4\\big)\\]</p>

        <div>
          <iframe
            class="ode-frame"
            src="assets/ms211/anim/edo.html?metodo=rk4"
            frameborder="0"
            loading="lazy"
            title="Animação interativa do método de Runge-Kutta de 4ª ordem"
          ></iframe>
        </div>
        <br /><br />
        <div class="code-pair">
          <figure class="code-panel">
            <figcaption>Python</figcaption>
            <pre
          class="codeinput"
        ><span class="keyword">import</span> numpy <span class="keyword">as</span> np
<span class="keyword">import</span> matplotlib.pyplot <span class="keyword">as</span> plt

<span class="keyword">def</span> rk4(f, t0, tf, y0, h):
    <span class="string">"""Método de Runge-Kutta de ordem 4."""</span>
    n = round((tf - t0) / h)
    t = t0 + np.arange(n + 1) * h
    y = np.zeros(n + 1)
    y[0] = y0
    <span class="keyword">for</span> i <span class="keyword">in</span> range(n):
        K1 = f(t[i], y[i])
        K2 = f(t[i] + h/2, y[i] + h*K1/2)
        K3 = f(t[i] + h/2, y[i] + h*K2/2)
        K4 = f(t[i] + h, y[i] + h*K3)
        y[i+1] = y[i] + h * (K1 + 2*K2 + 2*K3 + K4) / 6
    <span class="keyword">return</span> t, y

f = <span class="keyword">lambda</span> t, y: 3*y*(1 - y) - y**2 / (1 + y**2)
t, y = rk4(f, 0, 10, 0.1, 0.25)

plt.plot(t, y, <span class="string">'-*'</span>, linewidth=2)
plt.grid(<span class="keyword">True</span>)
plt.title(<span class="string">'Runge-Kutta de ordem 4'</span>)
plt.show()</pre>
          </figure>
          <figure class="code-panel">
            <figcaption>MATLAB</figcaption>
            <pre class="codeinput">f = @(t, y) 3*y.*(1 - y) - y.^2./(1 + y.^2);
[t, y] = rk4(f, 0, 10, 0.1, 0.25);

plot(t, y, <span class="string">'-*'</span>, <span class="string">'LineWidth'</span>, 2)
grid on
title(<span class="string">'Runge-Kutta de ordem 4'</span>)

<span class="keyword">function</span> [t, y] = rk4(f, t0, tf, y0, h)
<span class="comment">% Método de Runge-Kutta de ordem 4.</span>
  n = round((tf - t0)/h);
  t = t0 + (0:n)*h;
  y = zeros(1, n+1);
  y(1) = y0;
  <span class="keyword">for</span> i = 1:n
    K1 = f(t(i), y(i));
    K2 = f(t(i) + h/2, y(i) + h*K1/2);
    K3 = f(t(i) + h/2, y(i) + h*K2/2);
    K4 = f(t(i) + h, y(i) + h*K3);
    y(i+1) = y(i) + h*(K1 + 2*K2 + 2*K3 + K4)/6;
  <span class="keyword">end</span>
<span class="keyword">end</span></pre>
          </figure>
        </div>

        <br /><br />

        <br />
        <h5>
          <a
            href="https://www.mathworks.com/help/matlab/ordinary-differential-equations.html?s_tid=CRUX_topnav"
            >Funções do matlab para resolver PVIs (site MathWorks)</a
          >
        </h5>
        <p>
          O ode45 implementa um método Runge-Kutta explícito de ordem intermédia (4,5), conhecido como o
          par Dormand-Prince<br />
          • Runge-Kutta (4,5): Isso significa que ele usa uma combinação de duas fórmulas de
          Runge-Kutta: uma de quarta ordem e uma de quinta ordem<br />
          • Controle de Erro: A diferença entre os resultados dessas duas ordens é usada para estimar o
          erro de truncamento local<br />
          • Passo de Tempo Variável: O ode45 utiliza essa estimativa de erro para ajustar dinamicamente
          o passo de tempo. Se o erro for muito grande, ele diminui o passo para manter a precisão; se
          for muito pequeno, ele aumenta o passo para acelerar a computação. Isso o torna muito
          eficiente para equações diferenciais não rígidas (nonstiff).
        </p>

        <h5>Sistemas de EDO: Modelo Presa-Predador</h5>
        <p>
          \\[\\left\\{\\begin{array}{l} x'(t)=ax-bxy \\\\ y'(t)=-cy+dxy \\end{array}\\right.\\quad \\quad
          \\begin{array}{l} x(t_0)=x_0 \\\\ y(t_0)=y_0 \\end{array} \\]
        </p>
        <br /><br />
        <p>
          Escolha o método (Euler, Heun ou RK4) e o passo h e compare com uma solução de referência; à
          direita, o plano de fase (presas × predadores).
        </p>
        <div>
          <iframe
            class="cn-frame"
            src="assets/ms211/anim/presapred.html"
            frameborder="0"
            loading="lazy"
            title="Animação interativa do modelo presa-predador"
          ></iframe>
        </div>
        <br /><br />
        <p>RK4 para sistemas</p>
        <div class="code-pair">
          <figure class="code-panel">
            <figcaption>Python</figcaption>
            <pre
          class="codeinput"
        ><span class="keyword">import</span> numpy <span class="keyword">as</span> np
<span class="keyword">import</span> matplotlib.pyplot <span class="keyword">as</span> plt

<span class="keyword">def</span> rk4_sistema(f, t0, tf, y0, h):
    <span class="string">"""Runge-Kutta de ordem 4 para sistemas: cada coluna
    de y é o estado em t[i]."""</span>
    n = round((tf - t0) / h)
    t = t0 + np.arange(n + 1) * h
    y = np.zeros((len(y0), n + 1))
    y[:, 0] = y0
    <span class="keyword">for</span> i <span class="keyword">in</span> range(n):
        K1 = f(t[i], y[:, i])
        K2 = f(t[i] + h/2, y[:, i] + h*K1/2)
        K3 = f(t[i] + h/2, y[:, i] + h*K2/2)
        K4 = f(t[i] + h, y[:, i] + h*K3)
        y[:, i+1] = y[:, i] + h * (K1 + 2*K2 + 2*K3 + K4) / 6
    <span class="keyword">return</span> t, y

<span class="comment"># Presa-predador: x' = a x - b x y,  y' = -c y + d x y</span>
f = <span class="keyword">lambda</span> t, y: np.array([0.25*y[0] - 0.01*y[0]*y[1],
                           -y[1] + 0.01*y[0]*y[1]])
t, y = rk4_sistema(f, 0, 10, [80, 30], 0.25)

plt.plot(t, y[0], <span class="string">'-*'</span>, linewidth=2, label=<span class="string">'presas'</span>)
plt.plot(t, y[1], <span class="string">'-*'</span>, linewidth=2, label=<span class="string">'predadores'</span>)
plt.legend()
plt.grid(<span class="keyword">True</span>)
plt.title(<span class="string">'Runge-Kutta de ordem 4'</span>)
plt.show()</pre>
          </figure>
          <figure class="code-panel">
            <figcaption>MATLAB</figcaption>
            <pre
          class="codeinput"
        ><span class="comment">% Presa-predador: x' = a x - b x y,  y' = -c y + d x y</span>
f = @(t, y) [0.25*y(1) - 0.01*y(1)*y(2);
             -y(2) + 0.01*y(1)*y(2)];
[t, y] = rk4_sistema(f, 0, 10, [80; 30], 0.25);

plot(t, y, <span class="string">'-*'</span>, <span class="string">'LineWidth'</span>, 2)
legend(<span class="string">'presas'</span>, <span class="string">'predadores'</span>)
grid on
title(<span class="string">'Runge-Kutta de ordem 4'</span>)

<span class="keyword">function</span> [t, y] = rk4_sistema(f, t0, tf, y0, h)
<span class="comment">% Runge-Kutta de ordem 4 para sistemas: cada coluna de y é</span>
<span class="comment">% o estado em t(i).</span>
  n = round((tf - t0)/h);
  t = t0 + (0:n)*h;
  y = zeros(length(y0), n+1);
  y(:,1) = y0(:);
  <span class="keyword">for</span> i = 1:n
    K1 = f(t(i), y(:,i));
    K2 = f(t(i) + h/2, y(:,i) + h*K1/2);
    K3 = f(t(i) + h/2, y(:,i) + h*K2/2);
    K4 = f(t(i) + h, y(:,i) + h*K3);
    y(:,i+1) = y(:,i) + h*(K1 + 2*K2 + 2*K3 + K4)/6;
  <span class="keyword">end</span>
<span class="keyword">end</span></pre>
          </figure>
        </div>

        <br /><br />
      </div>
    </section>
    <section class="lesson-section" id="topic-7">
      <div class="container">
        <br />

        <h4>Arquivos</h4>
        <div class="file-list auto-files" data-dir="assets/ms211">
          <a class="resource-row" href="assets/ms211/MPF.m" target="_blank" rel="noopener noreferrer"
            ><span>MPF</span><span class="tag">M ↗</span></a
          >
          <a class="resource-row" href="assets/ms211/RK4presapredador.png" target="_blank" rel="noopener noreferrer"
            ><span>RK4presapredador</span><span class="tag">PNG ↗</span></a
          >
          <a class="resource-row" href="assets/ms211/bisseccao.m" target="_blank" rel="noopener noreferrer"
            ><span>bisseccao</span><span class="tag">M ↗</span></a
          >
          <a class="resource-row" href="assets/ms211/comparacao.eps" target="_blank" rel="noopener noreferrer"
            ><span>comparacao</span><span class="tag">EPS ↗</span></a
          >
          <a class="resource-row" href="assets/ms211/comparacao.m" target="_blank" rel="noopener noreferrer"
            ><span>comparacao</span><span class="tag">M ↗</span></a
          >
          <a class="resource-row" href="assets/ms211/comparacao.png" target="_blank" rel="noopener noreferrer"
            ><span>comparacao</span><span class="tag">PNG ↗</span></a
          >
          <a class="resource-row" href="assets/ms211/comparacao.tif" target="_blank" rel="noopener noreferrer"
            ><span>comparacao</span><span class="tag">TIF ↗</span></a
          >
          <a class="resource-row" href="assets/ms211/euler.jpg" target="_blank" rel="noopener noreferrer"
            ><span>euler</span><span class="tag">JPG ↗</span></a
          >
          <a class="resource-row" href="assets/ms211/heunpresapredador.png" target="_blank" rel="noopener noreferrer"
            ><span>heunpresapredador</span><span class="tag">PNG ↗</span></a
          >
          <a class="resource-row" href="assets/ms211/newton.m" target="_blank" rel="noopener noreferrer"
            ><span>newton</span><span class="tag">M ↗</span></a
          >
          <a class="resource-row" href="assets/ms211/posicaofalsa.m" target="_blank" rel="noopener noreferrer"
            ><span>posicaofalsa</span><span class="tag">M ↗</span></a
          >
          <a class="resource-row" href="assets/ms211/secante.m" target="_blank" rel="noopener noreferrer"
            ><span>secante</span><span class="tag">M ↗</span></a
          >
          <a class="resource-row" href="assets/ms211/spline.png" target="_blank" rel="noopener noreferrer"
            ><span>spline</span><span class="tag">PNG ↗</span></a
          >
          <a class="resource-row" href="assets/ms211/taylor2.jpg" target="_blank" rel="noopener noreferrer"
            ><span>taylor2</span><span class="tag">JPG ↗</span></a
          >
        </div>
      </div>
    </section>
  `,

  // ===== analise.html =====
  "analise.html": `
    <section class="lesson-section" id="topic-0">
      <div class="container">
        <p>
          <a> Notas de Aula (Integração e Sequências e Séries de funções) </a>
          <br />
          <br />

          Gráficos interativos (arraste os pontos, mude n e ε, use a roda do mouse para zoom):
        </p>

        <p>\\[\\text{Convergência simples (pontual)}\\]</p>
        <div>
          <iframe
            class="cn-frame"
            src="assets/ms211/anim/analise.html?ex=simples"
            frameborder="0"
            loading="lazy"
            title="Gráfico interativo: convergência simples"
          ></iframe>
        </div>

        <p>\\[F(f;\\varepsilon):\\;\\text{convergência uniforme}\\]</p>
        <div>
          <iframe
            class="cn-frame"
            src="assets/ms211/anim/analise.html?ex=uniforme"
            frameborder="0"
            loading="lazy"
            title="Gráfico interativo: faixa da convergência uniforme"
          ></iframe>
        </div>

        <p>\\[f_n(x) = \\frac{x}{n}\\to f(x)=0\\]</p>
        <div>
          <iframe
            class="cn-frame"
            src="assets/ms211/anim/analise.html?ex=xn_sobre_n"
            frameborder="0"
            loading="lazy"
            title="Gráfico interativo: f_n(x) = x/n"
          ></iframe>
        </div>

        <p>\\[f_n(x)=x^n\\]</p>
        <div>
          <iframe
            class="cn-frame"
            src="assets/ms211/anim/analise.html?ex=xn"
            frameborder="0"
            loading="lazy"
            title="Gráfico interativo: f_n(x) = x^n"
          ></iframe>
        </div>

        <p>\\[f_n(x)=x^n(1-x^n)\\]</p>
        <div>
          <iframe
            class="cn-frame"
            src="assets/ms211/anim/analise.html?ex=xn1mxn"
            frameborder="0"
            loading="lazy"
            title="Gráfico interativo: f_n(x) = x^n(1 - x^n)"
          ></iframe>
        </div>

        <p>\\[f_n(x)=\\frac{\\sin(nx)}{n}\\quad\\text{e}\\quad f'_n(x)=\\cos(nx)\\]</p>
        <div>
          <iframe
            class="cn-frame"
            src="assets/ms211/anim/analise.html?ex=senonx"
            frameborder="0"
            loading="lazy"
            title="Gráfico interativo: sen(nx)/n e cos(nx)"
          ></iframe>
        </div>

        <p>\\[\\sum_{n=0}^\\infty \\frac{x^2}{(1+x^2)^n}\\]</p>
        <div>
          <iframe
            class="cn-frame"
            src="assets/ms211/anim/analise.html?ex=serie"
            frameborder="0"
            loading="lazy"
            title="Gráfico interativo: série de x^2/(1+x^2)^n"
          ></iframe>
        </div>

        <p>\\[\\sum_{n=1}^\\infty \\frac{\\sin(nx)}{n^2}\\quad(\\text{Teste M de Weierstrass})\\]</p>
        <div>
          <iframe
            class="cn-frame"
            src="assets/ms211/anim/analise.html?ex=weierstrass"
            frameborder="0"
            loading="lazy"
            title="Gráfico interativo: teste M de Weierstrass"
          ></iframe>
        </div>
      </div>
    </section>
  `,

  // ===== pagcod.html =====
  "pagcod.html": `
    <section class="lesson-section" id="topic-0">
      <div class="container">
        <p>
          Código do Matlab<sup>®</sup> para resolver Equações Diferenciais com Retardamento através do
          método passo-a-passo (quando possível) fazendo uso do
          <a href="https://www.mathworks.com/products/symbolic.html"> pacote de matemática simbólica</a
          >. A vantagem do método é obter a solução analítica, sendo mais preciso do que aproximações
          numéricas. A versão em Python usa a biblioteca <a href="https://www.sympy.org/">SymPy</a>.
        </p>
        <p>Os programas abaixo, em Python e em MATLAB, resolvem a equação diferencial</p>
        <p>\\[{dx \\over dt}(t) = \\lambda x(t-\\tau)\\;.\\]</p>
        <div class="code-pair">
          <figure class="code-panel">
            <figcaption>Python</figcaption>
            <pre
          class="codeinput"
        ><span class="comment"># Código: Felipe Longo (felipe-longo-ufv.github.io - felipe.longo@ufv.br)</span>
<span class="keyword">import</span> numpy <span class="keyword">as</span> np
<span class="keyword">import</span> sympy <span class="keyword">as</span> sp
<span class="keyword">import</span> matplotlib.pyplot <span class="keyword">as</span> plt

lam = 1
tau = 1
t, s = sp.symbols(<span class="string">'t s'</span>)

<span class="keyword">def</span> avalia(expr, ti):
    <span class="comment"># converte a expressão simbólica em valores numéricos</span>
    <span class="keyword">return</span> sp.lambdify(t, expr, <span class="string">'numpy'</span>)(ti) * np.ones_like(ti)

phi = sp.Integer(1)   <span class="comment"># x(t) = phi(t) para -tau &lt;= t &lt;= 0</span>
ti = np.linspace(-tau, 0, 1001)
plt.plot(ti, avalia(phi, ti), linewidth=2)

<span class="comment"># método passo a passo: em [0, tau], x(t - tau) = phi(t - tau)</span>
integral = sp.integrate(phi.subs(t, s - tau), (s, 0, t))
x = phi.subs(t, 0) + lam * integral
ti = np.linspace(0, tau, 1001)
plt.plot(ti, avalia(x, ti), linewidth=2)

<span class="keyword">for</span> i <span class="keyword">in</span> range(1, 6):
    integral = sp.integrate(x.subs(t, s - tau), (s, i*tau, t))
    x = x.subs(t, i*tau) + lam * integral
    ti = np.linspace(i*tau, (i + 1)*tau, 1001)
    plt.plot(ti, avalia(x, ti), linewidth=2)

plt.grid(<span class="keyword">True</span>)
plt.show()</pre>
          </figure>
          <figure class="code-panel">
            <figcaption>MATLAB</figcaption>
            <pre
          class="codeinput"
        ><span class="comment">% Código: Felipe Longo (felipe-longo-ufv.github.io - felipe.longo@ufv.br)</span>
lambda=1; tau=1;

phi=@(t) 1;
ti=-tau:0.001:0;

z=zeros(size(ti));
z(:)=phi(ti(:));
plot(ti,z,<span class="string">'LineWidth'</span>,2); hold on;

syms t
x(t) = phi(0) + lambda*int(phi(t-tau),0,t);
<span class="comment">%y = matlabFunction(x); %transforma simbolic function em handle function</span>
ti=0:0.001:tau;
plot(ti,x(ti),<span class="string">'LineWidth'</span>,2); hold on;

<span class="keyword">for</span> i=1:5
  x(t) = x(i*tau) + lambda*int(x(t-tau),i*tau,t);
  ti=i*tau:0.001:(i+1)*tau;
  plot(ti,x(ti),<span class="string">'LineWidth'</span>,2); hold on;
<span class="keyword">end</span>
grid</pre>
          </figure>
        </div>
      </div>
    </section>
  `,

  // ===== grafdesmos.html =====
  "grafdesmos.html": `
    <section class="lesson-section" id="topic-0">
      <div class="container">
        <p>
          Os gráficos abaixo ilustram como acontece a evolução do processo fuzzy malthusiano \\[x'(t) =
          \\lambda x(t)\\;.\\] sob a ótica das derivadas fuzzy gH e gH*.
          <br />
          <br />
          1) Derivada gH
          <br />
          <br />
          Solução (ii)-gH-diferenciável:
          <br />
          <br />
          <iframe
            src="https://www.desmos.com/calculator/492gvzsj79?embed"
            frameborder="0"
            loading="lazy"
            title="Gráfico interativo Desmos"
          ></iframe>
          <br />
          <br />
          <br />
          2) Derivada gH*
          <br />
          <br />
          <iframe
            src="https://www.desmos.com/calculator/6kue77eoma?embed"
            frameborder="0"
            loading="lazy"
            title="Gráfico interativo Desmos"
          ></iframe>
        </p>
      </div>
    </section>
  `,

  // ===== geometrianalitica.html =====
  "geometrianalitica.html": `
    <section class="lesson-section" id="topic-0">
      <div class="container">
        <p>
          Gráficos interativos em 3D: arraste para girar, use a roda do mouse (ou dois dedos) para zoom
          e os controles ao lado para mudar vetores, curvas e vértices.
        </p>

        <h4>Vetores no espaço</h4>

        <h5>Produto vetorial</h5>
        <p>\\[u\\times v=\\begin{vmatrix} \\mathbf i & \\mathbf j & \\mathbf k\\\\ u_1 & u_2 & u_3\\\\ v_1 & v_2 & v_3\\end{vmatrix}=(u_2v_3-u_3v_2,\\;u_3v_1-u_1v_3,\\;u_1v_2-u_2v_1)\\]</p>
        <p>\\[u\\times v\\perp u,\\qquad u\\times v\\perp v,\\qquad \\|u\\times v\\|=\\|u\\|\\,\\|v\\|\\,\\operatorname{sen}\\theta=\\text{área do paralelogramo},\\qquad v\\times u=-(u\\times v)\\]</p>
        <div>
          <iframe
            class="cn-frame"
            src="assets/ga/anim/geo3d.html?ex=produtovetorial"
            frameborder="0"
            loading="lazy"
            title="Gráfico interativo: produto vetorial"
          ></iframe>
        </div>

        <h5>Produto misto e volume do paralelepípedo</h5>
        <p>\\[[u,v,w]=(u\\times v)\\cdot w=\\begin{vmatrix} u_1 & u_2 & u_3\\\\ v_1 & v_2 & v_3\\\\ w_1 & w_2 & w_3\\end{vmatrix},\\qquad V=\\big|[u,v,w]\\big|=\\underbrace{\\|u\\times v\\|}_{\\text{área da base}}\\cdot\\underbrace{h}_{\\text{altura}}\\]</p>
        <p>\\[[u,v,w]=0\\iff u,\\,v,\\,w\\ \\text{são coplanares}\\]</p>
        <div>
          <iframe
            class="cn-frame"
            src="assets/ga/anim/geo3d.html?ex=paralelepipedo"
            frameborder="0"
            loading="lazy"
            title="Gráfico interativo: paralelepípedo e produto misto"
          ></iframe>
        </div>

        <h4>Superfícies</h4>

        <h5>Superfícies cilíndricas</h5>
        <p>
          Formadas pelas retas (geratrizes) paralelas a um vetor \\(v=(v_1,v_2,v_3)\\) que passam pelos
          pontos de uma curva (diretriz). Com a diretriz \\(f(x,z)=0\\) no plano \\(y=0\\) e
          \\(v_2\\neq 0\\):
        </p>
        <p>\\[(x,y,z)=(x_0,0,z_0)+\\lambda v\\;\\Longrightarrow\\;\\lambda=\\frac{y}{v_2},\\quad x_0=x-\\frac{v_1}{v_2}\\,y,\\quad z_0=z-\\frac{v_3}{v_2}\\,y\\;\\Longrightarrow\\; f\\Big(x-\\frac{v_1}{v_2}\\,y,\\;z-\\frac{v_3}{v_2}\\,y\\Big)=0\\]</p>
        <div>
          <iframe
            class="cn-frame"
            src="assets/ga/anim/geo3d.html?ex=cilindrica"
            frameborder="0"
            loading="lazy"
            title="Gráfico interativo: superfície cilíndrica"
          ></iframe>
        </div>

        <h5>Superfícies cônicas</h5>
        <p>
          Formadas pelas retas que passam por um ponto fixo \\(V=(a,b,c)\\) (vértice) e pelos pontos de
          uma curva (diretriz). Com a diretriz \\(f(x,y)=0\\) no plano \\(z=0\\) e \\(c\\neq 0\\):
        </p>
        <p>\\[f\\Big(\\frac{c\\,x-a\\,z}{c-z},\\;\\frac{c\\,y-b\\,z}{c-z}\\Big)=0\\]</p>
        <div>
          <iframe
            class="cn-frame"
            src="assets/ga/anim/geo3d.html?ex=conica"
            frameborder="0"
            loading="lazy"
            title="Gráfico interativo: superfície cônica"
          ></iframe>
        </div>

        <h5>Superfícies de revolução</h5>
        <p>
          Obtidas girando uma curva em torno de uma reta (eixo). Girando \\(y=g(x)\\), do plano
          \\(xy\\), em torno do eixo \\(x\\), cada ponto descreve uma circunferência de raio
          \\(|g(x)|\\):
        </p>
        <p>\\[(x,\\;g(x)\\cos\\varphi,\\;g(x)\\operatorname{sen}\\varphi),\\quad \\varphi\\in[0,2\\pi]\\qquad\\Longrightarrow\\qquad y^2+z^2=g(x)^2\\]</p>
        <div>
          <iframe
            class="cn-frame"
            src="assets/ga/anim/geo3d.html?ex=revolucao"
            frameborder="0"
            loading="lazy"
            title="Gráfico interativo: superfície de revolução"
          ></iframe>
        </div>

        <h4>Arquivos</h4>
        <div class="file-list auto-files" data-dir="assets/ga">
          <a class="resource-row" href="assets/ga/Lista de exercicios P1.pdf" target="_blank" rel="noopener noreferrer"
            ><span>Lista de exercícios P1</span><span class="tag">PDF ↗</span></a
          >
          <a class="resource-row" href="assets/ga/Livro-Matrizes-Vetores-Geometria-Analitica.pdf" target="_blank" rel="noopener noreferrer"
            ><span>Livro “Matrizes, Vetores e Geometria Analítica”</span><span class="tag">PDF ↗</span></a
          >
          <a class="resource-row" href="assets/ga/P1_simulado.pdf" target="_blank" rel="noopener noreferrer"
            ><span>P1 simulado</span><span class="tag">PDF ↗</span></a
          >
          <a class="resource-row" href="assets/ga/Plano de Desenvolvimento GA 2025.pdf" target="_blank" rel="noopener noreferrer"
            ><span>Plano de Desenvolvimento GA 2025</span><span class="tag">PDF ↗</span></a
          >
          <a class="resource-row" href="assets/ga/p1GA2024.pdf" target="_blank" rel="noopener noreferrer"
            ><span>P1 GA 2024</span><span class="tag">PDF ↗</span></a
          >
        </div>
      </div>
    </section>
  `,


  // ===== cdp132.html =====
  "cdp132.html": `
    <section class="lesson-section" id="topic-intro">
      <div class="container">
        <p class="code-note">
          Cada aula traz a apresentação usada em sala e, logo abaixo, os códigos dos slides com a saída
          de cada um. Nas apresentações, as setas avançam, R executa o código do slide e F abre em tela
          cheia; o código das células pode ser editado e executado ali mesmo. Os códigos de cada aula
          também podem ser baixados como um arquivo .py, que roda do início ao fim; os exemplos que
          terminam em erro de propósito ficam dentro de um try/except.
        </p>
      </div>
    </section>
    <section class="lesson-section" id="topic-0">
      <div class="container">
        <h4>Aula 01 · Visão geral de coleções</h4>
        <p>O que é uma coleção, como classificá-la e o que fazemos com ela.</p>
        <p class="cdp-links">
          <a
            href="assets/cdp132/slides/Aula_01_Visao_geral_de_colecoes.html"
            target="_blank"
            rel="noopener"
            >Abrir a apresentação em tela cheia ↗</a
          ><a href="assets/cdp132/codigos/aula_01_visao_geral_de_colecoes.py" download
            >Baixar os códigos da aula (.py)</a
          >
        </p>
        <div class="slides-frame">
          <iframe
            src="assets/cdp132/slides/Aula_01_Visao_geral_de_colecoes.html"
            loading="lazy"
            title="Apresentação da Aula 01"
            allowfullscreen
          ></iframe>
        </div>
        <details class="cdp-codes">
          <summary>Códigos da Aula 01 <span>16 exemplos, com a saída de cada um</span></summary>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 7 · Coleção heterogênea</p>
            <pre
          class="codeinput"
        >itens = [10, <span class="string">"Ana"</span>, 3.5, <span class="keyword">True</span>, [1, 2]]
<span class="keyword">for</span> item <span class="keyword">in</span> itens:
    print(type(item).__name__, item)</pre>
            <pre class="cdp-out">
int 10
str Ana
float 3.5
bool True
list [1, 2]</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 9 · Dinâmica ou estática</p>
            <pre class="codeinput">
lista = [1, 2, 3]
lista.append(4)
print(lista)

tupla = (1, 2, 3)
tupla.append(4)</pre>
            <pre class="cdp-out cdp-err">
[1, 2, 3, 4]
AttributeError: 'tuple' object has no attribute 'append'</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 16 · Conjunto não tem índice</p>
            <pre
          class="codeinput"
        >conjunto = {<span class="string">"D1"</span>, <span class="string">"D2"</span>, <span class="string">"D3"</span>}
print(<span class="string">"D2"</span> <span class="keyword">in</span> conjunto)
print(conjunto[0])</pre>
            <pre class="cdp-out cdp-err">
True
TypeError: 'set' object is not subscriptable</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 18 · Ordenada por valor</p>
            <pre class="codeinput">conjunto = {30, 10, 20}
print(sorted(conjunto))
print(sorted([<span class="string">"Pedro"</span>, <span class="string">"Ana"</span>, <span class="string">"Bia"</span>]))</pre>
            <pre class="cdp-out">
[10, 20, 30]
['Ana', 'Bia', 'Pedro']</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 21 · len, in e for</p>
            <pre
          class="codeinput"
        >D = [<span class="string">"D1"</span>, <span class="string">"D2"</span>, <span class="string">"D3"</span>]
print(len(D))
print(<span class="string">"D2"</span> <span class="keyword">in</span> D)
<span class="keyword">for</span> item <span class="keyword">in</span> D:
    print(item)</pre>
            <pre class="cdp-out">
3
True
D1
D2
D3</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 22 · Convertendo em texto</p>
            <pre
          class="codeinput"
        >D = [<span class="string">"D1"</span>, <span class="string">"D2"</span>, <span class="string">"D3"</span>]
texto = str(D)
print(texto)
print(type(texto).__name__, len(texto))</pre>
            <pre class="cdp-out">
['D1', 'D2', 'D3']
str 18</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 23 · Comparando com ==</p>
            <pre class="codeinput">
print([1, 2, 3] == [1, 2, 3])
print([1, 2, 3] == [3, 2, 1])
print({1, 2, 3} == {3, 2, 1})</pre>
            <pre class="cdp-out">
True
False
True</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 24 · Concatenando</p>
            <pre class="codeinput">print([1, 2] + [3, 4])
print((1, 2) + (3,))
print(<span class="string">"Py"</span> + <span class="string">"thon"</span>)
print({1, 2} | {2, 3})</pre>
            <pre class="cdp-out">
[1, 2, 3, 4]
(1, 2, 3)
Python
{1, 2, 3}</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 25 · Alterando uma lista</p>
            <pre
          class="codeinput"
        >D = [<span class="string">"D1"</span>, <span class="string">"D2"</span>, <span class="string">"D3"</span>]
D.insert(1, <span class="string">"D9"</span>)
print(D)
D.remove(<span class="string">"D1"</span>)
print(D)
D[0] = <span class="string">"D7"</span>
print(D, D[1])</pre>
            <pre class="cdp-out">
['D1', 'D9', 'D2', 'D3']
['D9', 'D2', 'D3']
['D7', 'D2', 'D3'] D2</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 26 · Convertendo entre tipos</p>
            <pre class="codeinput">lista = [3, 1, 3, 2]
print(tuple(lista))
print(set(lista))
print(list(range(4)))
print(list(<span class="string">"abc"</span>))</pre>
            <pre class="cdp-out">
(3, 1, 3, 2)
{1, 2, 3}
[0, 1, 2, 3]
['a', 'b', 'c']</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 27 · Criando um dicionário</p>
            <pre
          class="codeinput"
        >pares = [(<span class="string">"D1"</span>, 10), (<span class="string">"D2"</span>, 20)]
d = dict(pares)
print(d)
print(dict([(<span class="string">"D1"</span>, 10, 5)]))</pre>
            <pre class="cdp-out cdp-err">
{'D1': 10, 'D2': 20}
ValueError: dictionary update sequence element #0 has length 3; 2 is required</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 29 · Clonando uma lista</p>
            <pre class="codeinput">
lista1 = [1, 2, 3]
lista2 = list(lista1)
print(lista1 == lista2)
print(lista1 is lista2)
lista2.append(4)
print(lista1, lista2)</pre>
            <pre class="cdp-out">
True
False
[1, 2, 3] [1, 2, 3, 4]</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 30 · Cópia superficial</p>
            <pre
          class="codeinput"
        >notas = [[<span class="string">"Ana"</span>, 7], [<span class="string">"Bia"</span>, 8]]
copia = list(notas)
copia[1][1] = 10
print(notas)
print(copia)</pre>
            <pre class="cdp-out">
[['Ana', 7], ['Bia', 10]]
[['Ana', 7], ['Bia', 10]]</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 31 · Cópia profunda</p>
            <pre
          class="codeinput"
        >notas = [[<span class="string">"Ana"</span>, 7], [<span class="string">"Bia"</span>, 8]]
copia = [list(par) <span class="keyword">for</span> par <span class="keyword">in</span> notas]
copia[1][1] = 10
print(notas)
print(copia)</pre>
            <pre class="cdp-out">
[['Ana', 7], ['Bia', 8]]
[['Ana', 7], ['Bia', 10]]</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 32 · Funções sobre coleções</p>
            <pre class="codeinput">notas = [7, 9, 4, 8]
print(sum(notas), max(notas), min(notas))
print(list(map(<span class="keyword">lambda</span> n: n * 10, notas)))
print(list(filter(<span class="keyword">lambda</span> n: n &gt;= 7, notas)))</pre>
            <pre class="cdp-out">
28 9 4
[70, 90, 40, 80]
[7, 9, 8]</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 33 · reduce</p>
            <pre
          class="codeinput"
        ><span class="keyword">from</span> functools <span class="keyword">import</span> reduce
notas = [7, 9, 4, 8]
total = reduce(<span class="keyword">lambda</span> a, b: a + b, notas)
print(total)</pre>
            <pre class="cdp-out">28</pre>
          </div>
        </details>
      </div>
    </section>
    <section class="lesson-section" id="topic-1">
      <div class="container">
        <h4>Aula 02 · Análise de complexidade</h4>
        <p>Como comparar algoritmos sem depender da máquina.</p>
        <p class="cdp-links">
          <a
            href="assets/cdp132/slides/Aula_02_Analise_de_complexidade.html"
            target="_blank"
            rel="noopener"
            >Abrir a apresentação em tela cheia ↗</a
          ><a href="assets/cdp132/codigos/aula_02_analise_de_complexidade.py" download
            >Baixar os códigos da aula (.py)</a
          >
        </p>
        <div class="slides-frame">
          <iframe
            src="assets/cdp132/slides/Aula_02_Analise_de_complexidade.html"
            loading="lazy"
            title="Apresentação da Aula 02"
            allowfullscreen
          ></iframe>
        </div>
        <details class="cdp-codes">
          <summary>Códigos da Aula 02 <span>14 exemplos, com a saída de cada um</span></summary>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 7 · Cronometrando um laço</p>
            <pre class="codeinput"><span class="keyword">import</span> time

<span class="keyword">def</span> cronometrar(n):
    inicio = time.time()
    trabalho = 1
    <span class="keyword">for</span> x <span class="keyword">in</span> range(n):
        trabalho += 1
        trabalho -= 1
    <span class="keyword">return</span> time.time() - inicio

t1 = cronometrar(1_000_000)
t2 = cronometrar(2_000_000)
print(<span class="string">"Dobrando n, o tempo aumentou?"</span>, t2 &gt; t1)</pre>
            <pre class="cdp-out">Dobrando n, o tempo aumentou? True</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 8 · Laço dentro de laço</p>
            <pre class="codeinput"><span class="keyword">import</span> time

<span class="keyword">def</span> cronometrar2(n):
    inicio = time.time()
    trabalho = 1
    <span class="keyword">for</span> x <span class="keyword">in</span> range(n):
        <span class="keyword">for</span> y <span class="keyword">in</span> range(n):
            trabalho += 1
            trabalho -= 1
    <span class="keyword">return</span> time.time() - inicio

t1 = cronometrar2(400)
t2 = cronometrar2(800)
print(<span class="string">"O tempo mais que dobrou?"</span>, t2 &gt; 2 * t1)</pre>
            <pre class="cdp-out">O tempo mais que dobrou? True</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 11 · Contando iterações: laço simples</p>
            <pre class="codeinput"><span class="keyword">def</span> iteracoes_linear(n):
    numero = 0
    <span class="keyword">for</span> x <span class="keyword">in</span> range(n):
        numero += 1
    <span class="keyword">return</span> numero

tamanho = 1000
<span class="keyword">for</span> vez <span class="keyword">in</span> range(5):
    print(tamanho, iteracoes_linear(tamanho))
    tamanho *= 2</pre>
            <pre class="cdp-out">
1000 1000
2000 2000
4000 4000
8000 8000
16000 16000</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 12 · Contando iterações: laço aninhado</p>
            <pre class="codeinput"><span class="keyword">def</span> iteracoes_quadratica(n):
    numero = 0
    <span class="keyword">for</span> x <span class="keyword">in</span> range(n):
        <span class="keyword">for</span> y <span class="keyword">in</span> range(n):
            numero += 1
    <span class="keyword">return</span> numero

tamanho = 1000
<span class="keyword">for</span> vez <span class="keyword">in</span> range(5):
    print(tamanho, iteracoes_quadratica(tamanho))
    tamanho *= 2</pre>
            <pre class="cdp-out">
1000 1000000
2000 4000000
4000 16000000
8000 64000000
16000 256000000</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 13 · Contando chamadas de função</p>
            <pre class="codeinput"><span class="keyword">def</span> fib(n, contador):
    contador[0] += 1
    <span class="keyword">if</span> n &lt; 3:
        <span class="keyword">return</span> 1
    <span class="keyword">return</span> fib(n - 1, contador) + fib(n - 2, contador)

n = 5
<span class="keyword">for</span> vez <span class="keyword">in</span> range(5):
    contador = [0]
    fib(n, contador)
    print(n, contador[0])
    n += 5</pre>
            <pre class="cdp-out">
5 9
10 109
15 1219
20 13529
25 150049</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 17 · Linear e quadrática</p>
            <pre
          class="codeinput"
        >print(<span class="string">"n"</span>, <span class="string">"linear"</span>, <span class="string">"quadrática"</span>)
<span class="keyword">for</span> n <span class="keyword">in</span> (2, 10, 1000):
    print(n, n, n * n)</pre>
            <pre class="cdp-out">
n linear quadrática
2 2 4
10 10 100
1000 1000 1000000</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 20 · Logaritmo: dividir por dois</p>
            <pre class="codeinput"><span class="keyword">def</span> passos(n):
    contador = 0
    <span class="keyword">while</span> n &gt; 0:
        n = n // 2
        contador += 1
    <span class="keyword">return</span> contador

<span class="keyword">for</span> n <span class="keyword">in</span> (1000, 10000, 100000):
    print(n, passos(n))</pre>
            <pre class="cdp-out">
1000 10
10000 14
100000 17</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 21 · Comparando as ordens</p>
            <pre
          class="codeinput"
        ><span class="keyword">from</span> math <span class="keyword">import</span> log2

print(<span class="string">"n  log2   n   n^2    2^n"</span>)
<span class="keyword">for</span> n <span class="keyword">in</span> (10, 20, 30):
    print(n, round(log2(n), 1), n, n**2, 2**n)</pre>
            <pre class="cdp-out">
n  log2   n   n^2    2^n
10 3.3 10 100 1024
20 4.3 20 400 1048576
30 4.9 30 900 1073741824</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 24 · O termo dominante domina</p>
            <pre
          class="codeinput"
        ><span class="keyword">for</span> n <span class="keyword">in</span> (10, 100, 10000):
    completo = n**2 / 2 - n / 2
    dominante = n**2 / 2
    print(n, completo, dominante)</pre>
            <pre class="cdp-out">
10 45.0 50.0
100 4950.0 5000.0
10000 49995000.0 50000000.0</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 26 · Constante de proporcionalidade</p>
            <pre class="codeinput"><span class="keyword">def</span> instrucoes(n):
    total = 1
    trabalho = 1
    <span class="keyword">for</span> x <span class="keyword">in</span> range(n):
        trabalho += 1
        trabalho -= 1
        total += 3
    <span class="keyword">return</span> total

print(instrucoes(10))
print(instrucoes(1000))</pre>
            <pre class="cdp-out">
31
3001</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 32 · Resposta do exercício 2</p>
            <pre
          class="codeinput"
        ><span class="keyword">for</span> n <span class="keyword">in</span> (1, 2, 10, 100):
    a = n * n
    b = n * (n + 1) / 2
    print(n, a, b)</pre>
            <pre class="cdp-out">
1 1 1.0
2 4 3.0
10 100 55.0
100 10000 5050.0</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 33 · Máximo de uma lista: algoritmo A</p>
            <pre class="codeinput"><span class="keyword">def</span> maximo_a(lista):
    maior = lista[0]
    comparacoes = 0
    <span class="keyword">for</span> i <span class="keyword">in</span> range(1, len(lista)):
        comparacoes += 1
        <span class="keyword">if</span> lista[i] &gt; maior:
            maior = lista[i]
    <span class="keyword">return</span> maior, comparacoes</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 34 · Máximo de uma lista: algoritmo B</p>
            <pre class="codeinput"><span class="keyword">def</span> maximo_b(lista):
    lista = list(lista)
    n = len(lista)
    comparacoes = 0
    <span class="keyword">for</span> i <span class="keyword">in</span> range(n):
        menor = i
        <span class="keyword">for</span> j <span class="keyword">in</span> range(i + 1, n):
            comparacoes += 1
            <span class="keyword">if</span> lista[j] &lt; lista[menor]:
                menor = j
        <span class="keyword">if</span> menor != i:
            lista[i], lista[menor] = lista[menor], lista[i]
    <span class="keyword">return</span> lista[-1], comparacoes</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 35 · Comparando A e B</p>
            <pre
          class="codeinput"
        ><span class="keyword">for</span> n <span class="keyword">in</span> (10, 100, 1000):
    lista = list(range(n, 0, -1))
    print(n, maximo_a(lista), maximo_b(lista))</pre>
            <pre class="cdp-out">
10 (10, 9) (10, 45)
100 (100, 99) (100, 4950)
1000 (1000, 999) (1000, 499500)</pre>
          </div>
        </details>
      </div>
    </section>
    <section class="lesson-section" id="topic-2">
      <div class="container">
        <h4>Aula 03 · Algoritmos de busca</h4>
        <p>Busca do mínimo, busca sequencial e busca binária.</p>
        <p class="cdp-links">
          <a href="assets/cdp132/slides/Aula_03_Algoritmos_de_busca.html" target="_blank" rel="noopener"
            >Abrir a apresentação em tela cheia ↗</a
          ><a href="assets/cdp132/codigos/aula_03_algoritmos_de_busca.py" download
            >Baixar os códigos da aula (.py)</a
          >
        </p>
        <div class="slides-frame">
          <iframe
            src="assets/cdp132/slides/Aula_03_Algoritmos_de_busca.html"
            loading="lazy"
            title="Apresentação da Aula 03"
            allowfullscreen
          ></iframe>
        </div>
        <details class="cdp-codes">
          <summary>Códigos da Aula 03 <span>8 exemplos, com a saída de cada um</span></summary>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 5 · Índice do mínimo</p>
            <pre class="codeinput"><span class="keyword">def</span> indice_do_minimo(lista):
    menor = 0
    atual = 1
    <span class="keyword">while</span> atual &lt; len(lista):
        <span class="keyword">if</span> lista[atual] &lt; lista[menor]:
            menor = atual
        atual += 1
    <span class="keyword">return</span> menor</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 6 · Testando o mínimo</p>
            <pre class="codeinput">
lista = [7, 3, 9, 1, 8]
posicao = indice_do_minimo(lista)
print(posicao, lista[posicao])
print(min(lista))</pre>
            <pre class="cdp-out">
3 1
1</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 10 · Busca sequencial</p>
            <pre class="codeinput"><span class="keyword">def</span> busca_sequencial(alvo, lista):
    posicao = 0
    <span class="keyword">while</span> posicao &lt; len(lista):
        <span class="keyword">if</span> alvo == lista[posicao]:
            <span class="keyword">return</span> posicao
        posicao += 1
    <span class="keyword">return</span> -1</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 11 · Testando a busca sequencial</p>
            <pre class="codeinput">lista = [7, 3, 9, 1, 8]
print(busca_sequencial(9, lista))
print(busca_sequencial(5, lista))
print(9 <span class="keyword">in</span> lista, 5 <span class="keyword">in</span> lista)</pre>
            <pre class="cdp-out">
2
-1
True False</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 13 · Contando comparações</p>
            <pre class="codeinput"><span class="keyword">def</span> comparacoes(alvo, lista):
    contador = 0
    <span class="keyword">for</span> item <span class="keyword">in</span> lista:
        contador += 1
        <span class="keyword">if</span> item == alvo:
            <span class="keyword">break</span>
    <span class="keyword">return</span> contador

lista = list(range(10))
todas = [comparacoes(x, lista) <span class="keyword">for</span> x <span class="keyword">in</span> lista]
print(todas)
print(sum(todas) / len(todas))
print(comparacoes(99, lista))</pre>
            <pre class="cdp-out">
[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
5.5
10</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 18 · Busca binária</p>
            <pre class="codeinput"><span class="keyword">def</span> busca_binaria(alvo, lista_ordenada):
    esquerda = 0
    direita = len(lista_ordenada) - 1
    <span class="keyword">while</span> esquerda &lt;= direita:
        meio = (esquerda + direita) // 2
        <span class="keyword">if</span> alvo == lista_ordenada[meio]:
            <span class="keyword">return</span> meio
        <span class="keyword">elif</span> alvo &lt; lista_ordenada[meio]:
            direita = meio - 1
        <span class="keyword">else</span>:
            esquerda = meio + 1
    <span class="keyword">return</span> -1</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 19 · Testando a busca binária</p>
            <pre class="codeinput">
lista = [1, 3, 5, 7, 9, 11]
print(busca_binaria(7, lista))
print(busca_binaria(1, lista))
print(busca_binaria(10, lista))</pre>
            <pre class="cdp-out">
3
0
-1</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 20 · Contando as repetições do laço</p>
            <pre class="codeinput"><span class="keyword">def</span> passos_binaria(alvo, lista):
    esquerda, direita, passos = 0, len(lista) - 1, 0
    <span class="keyword">while</span> esquerda &lt;= direita:
        passos += 1
        meio = (esquerda + direita) // 2
        <span class="keyword">if</span> alvo &lt; lista[meio]:
            direita = meio - 1
        <span class="keyword">else</span>:
            esquerda = meio + 1
    <span class="keyword">return</span> passos
<span class="keyword">for</span> n <span class="keyword">in</span> (9, 1000, 1_000_000):
    print(n, n, passos_binaria(n, list(range(n))))</pre>
            <pre class="cdp-out">
9 9 4
1000 1000 10
1000000 1000000 20</pre>
          </div>
        </details>
      </div>
    </section>
    <section class="lesson-section" id="topic-3">
      <div class="container">
        <h4>Aula 04 · Algoritmos de ordenação</h4>
        <p>Seleção, bolha e inserção: simples, mas quadráticos.</p>
        <p class="cdp-links">
          <a href="assets/cdp132/slides/Aula_04_Ordenacao_basica.html" target="_blank" rel="noopener"
            >Abrir a apresentação em tela cheia ↗</a
          ><a href="assets/cdp132/codigos/aula_04_algoritmos_de_ordenacao.py" download
            >Baixar os códigos da aula (.py)</a
          >
        </p>
        <div class="slides-frame">
          <iframe
            src="assets/cdp132/slides/Aula_04_Ordenacao_basica.html"
            loading="lazy"
            title="Apresentação da Aula 04"
            allowfullscreen
          ></iframe>
        </div>
        <details class="cdp-codes">
          <summary>Códigos da Aula 04 <span>9 exemplos, com a saída de cada um</span></summary>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 4 · A função trocar</p>
            <pre class="codeinput"><span class="keyword">def</span> trocar(lista, i, j):
    lista[i], lista[j] = lista[j], lista[i]

numeros = [5, 3, 1]
trocar(numeros, 0, 2)
print(numeros)</pre>
            <pre class="cdp-out">[1, 3, 5]</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 7 · Ordenação por seleção</p>
            <pre class="codeinput"><span class="keyword">def</span> ordenar_selecao(lista):
    comparacoes = trocas = 0
    <span class="keyword">for</span> i <span class="keyword">in</span> range(len(lista) - 1):
        menor = i
        <span class="keyword">for</span> j <span class="keyword">in</span> range(i + 1, len(lista)):
            comparacoes += 1
            <span class="keyword">if</span> lista[j] &lt; lista[menor]:
                menor = j
        <span class="keyword">if</span> menor != i:
            trocar(lista, i, menor)
            trocas += 1
    <span class="keyword">return</span> comparacoes, trocas</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 8 · Testando a seleção</p>
            <pre class="codeinput">
numeros = [5, 3, 1, 2, 4]
resultado = ordenar_selecao(numeros)
print(numeros)
print(resultado)</pre>
            <pre class="cdp-out">
[1, 2, 3, 4, 5]
(10, 4)</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 12 · Ordenação por bolha</p>
            <pre class="codeinput"><span class="keyword">def</span> ordenar_bolha(lista):
    comparacoes = trocas = 0
    <span class="keyword">for</span> fim <span class="keyword">in</span> range(len(lista) - 1, 0, -1):
        trocou = <span class="keyword">False</span>
        <span class="keyword">for</span> i <span class="keyword">in</span> range(fim):
            comparacoes += 1
            <span class="keyword">if</span> lista[i] &gt; lista[i + 1]:
                trocar(lista, i, i + 1)
                trocas += 1
                trocou = <span class="keyword">True</span>
        <span class="keyword">if</span> <span class="keyword">not</span> trocou:
            <span class="keyword">break</span>
    <span class="keyword">return</span> comparacoes, trocas</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 13 · Testando a bolha</p>
            <pre class="codeinput">
numeros = [5, 4, 2, 1, 3]
resultado = ordenar_bolha(numeros)
print(numeros)
print(resultado)</pre>
            <pre class="cdp-out">
[1, 2, 3, 4, 5]
(10, 8)</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 17 · Ordenação por inserção</p>
            <pre class="codeinput"><span class="keyword">def</span> ordenar_insercao(lista):
    comparacoes = deslocamentos = 0
    <span class="keyword">for</span> i <span class="keyword">in</span> range(1, len(lista)):
        item = lista[i]
        j = i - 1
        <span class="keyword">while</span> j &gt;= 0:
            comparacoes += 1
            <span class="keyword">if</span> item &lt; lista[j]:
                lista[j + 1] = lista[j]
                deslocamentos += 1
                j -= 1
            <span class="keyword">else</span>:
                <span class="keyword">break</span>
        lista[j + 1] = item
    <span class="keyword">return</span> comparacoes, deslocamentos</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 18 · Testando a inserção</p>
            <pre class="codeinput">
numeros = [2, 5, 1, 4, 3]
resultado = ordenar_insercao(numeros)
print(numeros)
print(resultado)</pre>
            <pre class="cdp-out">
[1, 2, 3, 4, 5]
(8, 5)</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 21 · Lista ordenada: melhor caso</p>
            <pre class="codeinput">print(<span class="string">"n  selecao  bolha  insercao"</span>)
<span class="keyword">for</span> n <span class="keyword">in</span> (10, 20, 40):
    ordenada = list(range(n))
    s = ordenar_selecao(list(ordenada))[0]
    b = ordenar_bolha(list(ordenada))[0]
    i = ordenar_insercao(list(ordenada))[0]
    print(n, s, b, i)</pre>
            <pre class="cdp-out">
n  selecao  bolha  insercao
10 45 9 9
20 190 19 19
40 780 39 39</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 22 · Lista invertida: pior caso</p>
            <pre class="codeinput">print(<span class="string">"n  selecao  bolha  insercao"</span>)
<span class="keyword">for</span> n <span class="keyword">in</span> (10, 20, 40):
    invertida = list(range(n, 0, -1))
    s = ordenar_selecao(list(invertida))[0]
    b = ordenar_bolha(list(invertida))[0]
    i = ordenar_insercao(list(invertida))[0]
    print(n, s, b, i)</pre>
            <pre class="cdp-out">
n  selecao  bolha  insercao
10 45 45 45
20 190 190 190
40 780 780 780</pre>
          </div>
        </details>
      </div>
    </section>
    <section class="lesson-section" id="topic-4">
      <div class="container">
        <h4>Aula 05 · Ordenação rápida</h4>
        <p>Dividir e conquistar: quicksort e ordenação por mistura.</p>
        <p class="cdp-links">
          <a href="assets/cdp132/slides/Aula_05_Ordenacao_rapida.html" target="_blank" rel="noopener"
            >Abrir a apresentação em tela cheia ↗</a
          ><a href="assets/cdp132/codigos/aula_05_ordenacao_rapida.py" download
            >Baixar os códigos da aula (.py)</a
          >
        </p>
        <div class="slides-frame">
          <iframe
            src="assets/cdp132/slides/Aula_05_Ordenacao_rapida.html"
            loading="lazy"
            title="Apresentação da Aula 05"
            allowfullscreen
          ></iframe>
        </div>
        <details class="cdp-codes">
          <summary>Códigos da Aula 05 <span>11 exemplos, com a saída de cada um</span></summary>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 5 · n log n contra n²</p>
            <pre
          class="codeinput"
        ><span class="keyword">from</span> math <span class="keyword">import</span> log2

print(<span class="string">"n  n log2(n)  n^2"</span>)
<span class="keyword">for</span> n <span class="keyword">in</span> (512, 1024, 2048, 8192, 32768):
    print(n, round(n * log2(n)), n * n)</pre>
            <pre class="cdp-out">
n  n log2(n)  n^2
512 4608 262144
1024 10240 1048576
2048 22528 4194304
8192 106496 67108864
32768 491520 1073741824</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 10 · Função trocar</p>
            <pre class="codeinput"><span class="keyword">def</span> trocar(lista, i, j):
    lista[i], lista[j] = lista[j], lista[i]</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 11 · A função particionar</p>
            <pre class="codeinput"><span class="keyword">def</span> particionar(lista, inicio, fim):
    meio = (inicio + fim) // 2
    pivo = lista[meio]
    trocar(lista, meio, fim)
    divisor = inicio
    <span class="keyword">for</span> i <span class="keyword">in</span> range(inicio, fim):
        <span class="keyword">if</span> lista[i] &lt; pivo:
            trocar(lista, i, divisor)
            divisor += 1
    trocar(lista, fim, divisor)
    <span class="keyword">return</span> divisor</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 12 · Testando a partição</p>
            <pre class="codeinput">
lista = [7, 2, 9, 4, 6, 1, 5]
posicao = particionar(lista, 0, len(lista) - 1)
print(lista)
print(posicao, lista[posicao])</pre>
            <pre class="cdp-out">
[2, 1, 4, 5, 6, 7, 9]
2 4</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 13 · Quicksort</p>
            <pre
          class="codeinput"
        ><span class="keyword">def</span> quicksort(lista, inicio=0, fim=<span class="keyword">None</span>):
    <span class="keyword">if</span> fim is <span class="keyword">None</span>:
        fim = len(lista) - 1
    <span class="keyword">if</span> inicio &lt; fim:
        pivo = particionar(lista, inicio, fim)
        quicksort(lista, inicio, pivo - 1)
        quicksort(lista, pivo + 1, fim)</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 14 · Testando o quicksort</p>
            <pre class="codeinput">
lista = [7, 2, 9, 4, 6, 1, 5, 8, 3]
quicksort(lista)
print(lista)
print(lista == sorted([7, 2, 9, 4, 6, 1, 5, 8, 3]))</pre>
            <pre class="cdp-out">
[1, 2, 3, 4, 5, 6, 7, 8, 9]
True</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 16 · Escolha do pivô</p>
            <pre class="codeinput"><span class="keyword">def</span> profundidade(lista, no_meio):
    <span class="keyword">if</span> len(lista) &lt;= 1:
        <span class="keyword">return</span> 0
    <span class="keyword">if</span> no_meio:
        pivo = lista[len(lista) // 2]
    <span class="keyword">else</span>:
        pivo = lista[0]
    menores = [x <span class="keyword">for</span> x <span class="keyword">in</span> lista <span class="keyword">if</span> x &lt; pivo]
    maiores = [x <span class="keyword">for</span> x <span class="keyword">in</span> lista <span class="keyword">if</span> x &gt; pivo]
    <span class="keyword">return</span> 1 + max(profundidade(menores, no_meio),
                   profundidade(maiores, no_meio))

ordenada = list(range(500))
print(profundidade(ordenada, <span class="keyword">True</span>))
print(profundidade(ordenada, <span class="keyword">False</span>))</pre>
            <pre class="cdp-out">
8
499</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 19 · Juntando duas listas ordenadas</p>
            <pre class="codeinput"><span class="keyword">def</span> juntar(a, b):
    resultado = []
    i = j = 0
    <span class="keyword">while</span> i &lt; len(a) <span class="keyword">and</span> j &lt; len(b):
        <span class="keyword">if</span> a[i] &lt;= b[j]:
            resultado.append(a[i])
            i += 1
        <span class="keyword">else</span>:
            resultado.append(b[j])
            j += 1
    <span class="keyword">return</span> resultado + a[i:] + b[j:]</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 20 · Ordenação por mistura</p>
            <pre class="codeinput"><span class="keyword">def</span> ordenar_mistura(lista):
    <span class="keyword">if</span> len(lista) &lt;= 1:
        <span class="keyword">return</span> lista
    meio = len(lista) // 2
    esquerda = ordenar_mistura(lista[:meio])
    direita = ordenar_mistura(lista[meio:])
    <span class="keyword">return</span> juntar(esquerda, direita)</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 21 · Testando a mistura</p>
            <pre class="codeinput">
lista = [7, 2, 9, 4, 6, 1, 5]
nova = ordenar_mistura(lista)
print(nova)
print(lista)</pre>
            <pre class="cdp-out">
[1, 2, 4, 5, 6, 7, 9]
[7, 2, 9, 4, 6, 1, 5]</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 23 · O sort do Python</p>
            <pre class="codeinput">lista = [7, 2, 9, 4, 6, 1, 5]
print(sorted(lista))
lista.sort()
print(lista)
print(sorted(lista, reverse=<span class="keyword">True</span>))</pre>
            <pre class="cdp-out">
[1, 2, 4, 5, 6, 7, 9]
[1, 2, 4, 5, 6, 7, 9]
[9, 7, 6, 5, 4, 2, 1]</pre>
          </div>
        </details>
      </div>
    </section>
    <section class="lesson-section" id="topic-5">
      <div class="container">
        <h4>Aula 06 · Programação orientada a objetos</h4>
        <p>Classes, objetos, atributos e métodos.</p>
        <p class="cdp-links">
          <a href="assets/cdp132/slides/Aula_06_Introducao_a_POO.html" target="_blank" rel="noopener"
            >Abrir a apresentação em tela cheia ↗</a
          ><a href="assets/cdp132/codigos/aula_06_programacao_orientada_a_objetos.py" download
            >Baixar os códigos da aula (.py)</a
          >
        </p>
        <div class="slides-frame">
          <iframe
            src="assets/cdp132/slides/Aula_06_Introducao_a_POO.html"
            loading="lazy"
            title="Apresentação da Aula 06"
            allowfullscreen
          ></iframe>
        </div>
        <details class="cdp-codes">
          <summary>Códigos da Aula 06 <span>10 exemplos, com a saída de cada um</span></summary>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 10 · Definindo uma classe</p>
            <pre class="codeinput">class Pessoa:
    <span class="keyword">def</span> __init__(self, nome, idade):
        self.nome = nome
        self.idade = idade

    <span class="keyword">def</span> saudacao(self):
        <span class="keyword">return</span> (<span class="string">f"Meu nome é {self.nome} "</span>
                <span class="string">f"e tenho {self.idade} anos."</span>)</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 11 · Criando objetos</p>
            <pre class="codeinput">pessoa1 = Pessoa(<span class="string">"João"</span>, 30)
pessoa2 = Pessoa(<span class="string">"Maria"</span>, 25)
print(pessoa1.nome)
print(pessoa2.idade)
print(pessoa1.saudacao())
print(pessoa2.saudacao())</pre>
            <pre class="cdp-out">
João
25
Meu nome é João e tenho 30 anos.
Meu nome é Maria e tenho 25 anos.</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 14 · Objetos são independentes</p>
            <pre class="codeinput">pessoa1 = Pessoa(<span class="string">"João"</span>, 30)
pessoa2 = Pessoa(<span class="string">"João"</span>, 30)
print(pessoa1 is pessoa2)
pessoa1.nome = <span class="string">"Joana"</span>
print(pessoa1.nome, pessoa2.nome)</pre>
            <pre class="cdp-out">
False
Joana João</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 17 · Atributo de classe</p>
            <pre class="codeinput">class Pessoa:
    especie = <span class="string">"Humana"</span>

    <span class="keyword">def</span> __init__(self, nome, idade):
        self.nome = nome
        self.idade = idade

pessoa1 = Pessoa(<span class="string">"João"</span>, 25)
print(pessoa1.nome, pessoa1.idade)
print(pessoa1.especie, Pessoa.especie)</pre>
            <pre class="cdp-out">
João 25
Humana Humana</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 18 · Alterando o atributo de classe</p>
            <pre class="codeinput">a = Pessoa(<span class="string">"Ana"</span>, 20)
b = Pessoa(<span class="string">"Bia"</span>, 22)
Pessoa.especie = <span class="string">"Homo sapiens"</span>
print(a.especie, b.especie)</pre>
            <pre class="cdp-out">Homo sapiens Homo sapiens</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 20 · Métodos de instância</p>
            <pre class="codeinput">class Estudante:
    NOTA_MINIMA = 60.0

    <span class="keyword">def</span> __init__(self, nome, notas):
        self.nome = nome
        self.notas = notas

    <span class="keyword">def</span> calcular_media(self):
        <span class="keyword">if</span> len(self.notas) == 0:
            <span class="keyword">return</span> 0.0
        <span class="keyword">return</span> sum(self.notas) / len(self.notas)

    <span class="keyword">def</span> esta_aprovado(self):
        <span class="keyword">return</span> self.calcular_media() &gt;= self.NOTA_MINIMA</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 21 · Usando o Estudante</p>
            <pre class="codeinput">e = Estudante(<span class="string">"Ana"</span>, [70, 55, 80])
print(round(e.calcular_media(), 1))
print(e.esta_aprovado())</pre>
            <pre class="cdp-out">
68.3
True</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 22 · Método de classe e estático</p>
            <pre class="codeinput">class Estudante:
    <span class="keyword">def</span> __init__(self, nome, notas):
        self.nome, self.notas = nome, notas
    @classmethod
    <span class="keyword">def</span> de_linha_csv(cls, linha):
        partes = linha.split(<span class="string">","</span>)
        notas = [float(n) <span class="keyword">for</span> n <span class="keyword">in</span> partes[1:]]
        <span class="keyword">return</span> cls(partes[0], notas)
    @staticmethod
    <span class="keyword">def</span> validar_nota(valor):
        <span class="keyword">return</span> 0.0 &lt;= valor &lt;= 100.0

e = Estudante.de_linha_csv(<span class="string">"Ana,70,55,80"</span>)
print(e.nome, e.notas, Estudante.validar_nota(105))</pre>
            <pre class="cdp-out">Ana [70.0, 55.0, 80.0] False</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 27 · Atributo privado</p>
            <pre class="codeinput">class Pessoa:
    <span class="keyword">def</span> __init__(self, nome, idade):
        self.nome = nome
        self.__idade = idade

pessoa1 = Pessoa(<span class="string">"João"</span>, 30)
print(pessoa1.nome)
print(pessoa1.__idade)</pre>
            <pre class="cdp-out cdp-err">
João
AttributeError: 'Pessoa' object has no attribute '__idade'</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 28 · Privado não é segredo</p>
            <pre class="codeinput">p = Pessoa(<span class="string">"João"</span>, 30)
print(p.__dict__)
print(p._Pessoa__idade)</pre>
            <pre class="cdp-out">
{'nome': 'João', '_Pessoa__idade': 30}
30</pre>
          </div>
        </details>
      </div>
    </section>
    <section class="lesson-section" id="topic-6">
      <div class="container">
        <h4>Aula 07 · Métodos especiais</h4>
        <p>Fazendo as nossas classes se comportarem como os tipos do Python.</p>
        <p class="cdp-links">
          <a href="assets/cdp132/slides/Aula_07_Metodos_especiais.html" target="_blank" rel="noopener"
            >Abrir a apresentação em tela cheia ↗</a
          ><a href="assets/cdp132/codigos/aula_07_metodos_especiais.py" download
            >Baixar os códigos da aula (.py)</a
          >
        </p>
        <div class="slides-frame">
          <iframe
            src="assets/cdp132/slides/Aula_07_Metodos_especiais.html"
            loading="lazy"
            title="Apresentação da Aula 07"
            allowfullscreen
          ></iframe>
        </div>
        <details class="cdp-codes">
          <summary>Códigos da Aula 07 <span>12 exemplos, com a saída de cada um</span></summary>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 6 · Construtor e destrutor</p>
            <pre class="codeinput">class Pessoa:
    <span class="keyword">def</span> __init__(self, nome, idade):
        self.nome = nome
        self.idade = idade
        print(<span class="string">f"Pessoa criada: {nome}"</span>)

    <span class="keyword">def</span> __del__(self):
        print(<span class="string">f"Objeto {self.nome} foi removido."</span>)

p = Pessoa(<span class="string">"Ana"</span>, 25)
del p</pre>
            <pre class="cdp-out">
Pessoa criada: Ana
Objeto Ana foi removido.</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 8 · O problema da lista de objetos</p>
            <pre class="codeinput">class Pessoa:
    <span class="keyword">def</span> __init__(self, nome):
        self.nome = nome

    <span class="keyword">def</span> __str__(self):
        <span class="keyword">return</span> self.nome

p1, p2 = Pessoa(<span class="string">"Ana"</span>), Pessoa(<span class="string">"Pedro"</span>)
print(p1, p2)
print([p1, p2])</pre>
            <pre class="cdp-out">
Ana Pedro
[&lt;__main__.Pessoa object at 0x7f1afbf31a90&gt;, &lt;__main__.Pessoa object at 0x7f1afc0a9bd0&gt;]</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 9 · A solução: __repr__</p>
            <pre class="codeinput">class Pessoa:
    <span class="keyword">def</span> __init__(self, nome):
        self.nome = nome

    <span class="keyword">def</span> __str__(self):
        <span class="keyword">return</span> <span class="string">"Nome: "</span> + self.nome

    <span class="keyword">def</span> __repr__(self):
        <span class="keyword">return</span> self.nome

p1, p2 = Pessoa(<span class="string">"Ana"</span>), Pessoa(<span class="string">"Pedro"</span>)
print(p1, p2)
print([p1, p2])</pre>
            <pre class="cdp-out">
Nome: Ana Nome: Pedro
[Ana, Pedro]</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 11 · Um nó encadeado</p>
            <pre class="codeinput">class Node:
    <span class="keyword">def</span> __init__(self, data, next=<span class="keyword">None</span>):
        self.data = data
        self.next = next

    <span class="keyword">def</span> __repr__(self):
        <span class="keyword">return</span> <span class="string">f"Node({self.data!r}, {self.next!r})"</span>

    <span class="keyword">def</span> __str__(self):
        <span class="keyword">if</span> self.next is <span class="keyword">None</span>:
            <span class="keyword">return</span> <span class="string">f"[{self.data}] -&gt; None"</span>
        <span class="keyword">return</span> <span class="string">f"[{self.data}] -&gt; {self.next}"</span></pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 12 · Nós encadeados em ação</p>
            <pre class="codeinput">
n = Node(1, Node(2, Node(3)))
print(n)
print(repr(n))
print([n.next])</pre>
            <pre class="cdp-out">
[1] -&gt; [2] -&gt; [3] -&gt; None
Node(1, Node(2, Node(3, None)))
[Node(2, Node(3, None))]</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 15 · Array com verificação de limites</p>
            <pre class="codeinput">class Array:
    <span class="keyword">def</span> __init__(self, capacity, fill_value=<span class="keyword">None</span>):
        <span class="keyword">if</span> capacity &lt;= 0:
            raise ValueError(<span class="string">"capacidade deve ser positiva"</span>)
        self._items = [fill_value] * capacity
    <span class="keyword">def</span> __len__(self):
        <span class="keyword">return</span> len(self._items)
    <span class="keyword">def</span> __getitem__(self, i):
        <span class="keyword">if</span> <span class="keyword">not</span> 0 &lt;= i &lt; len(self._items):
            raise IndexError(<span class="string">f"índice inválido: {i}"</span>)
        <span class="keyword">return</span> self._items[i]
    <span class="keyword">def</span> __setitem__(self, i, v):
        <span class="keyword">if</span> <span class="keyword">not</span> 0 &lt;= i &lt; len(self._items):
            raise IndexError(<span class="string">f"índice inválido: {i}"</span>)
        self._items[i] = v</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 16 · Usando o Array</p>
            <pre class="codeinput">a = Array(4, 0)
a[0] = 7
a[2] = 9
print(len(a), a[2])
print([x <span class="keyword">for</span> x <span class="keyword">in</span> a])</pre>
            <pre class="cdp-out">
4 9
[7, 0, 9, 0]</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 17 · Índice fora dos limites</p>
            <pre class="codeinput">
a = Array(4, 0)
a[-1]</pre>
            <pre class="cdp-out cdp-err">IndexError: índice inválido: -1</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 18 · Capacidade inválida</p>
            <pre class="codeinput">a = Array(0)</pre>
            <pre class="cdp-out cdp-err">ValueError: capacidade deve ser positiva</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 20 · in com busca linear</p>
            <pre class="codeinput">class Caixa:
    <span class="keyword">def</span> __init__(self, itens):
        self._items = list(itens)

    <span class="keyword">def</span> __contains__(self, alvo):
        <span class="keyword">for</span> item <span class="keyword">in</span> self._items:
            <span class="keyword">if</span> item == alvo:
                <span class="keyword">return</span> <span class="keyword">True</span>
        <span class="keyword">return</span> <span class="keyword">False</span>

c = Caixa([7, 0, 9, 0])
print(7 <span class="keyword">in</span> c, 5 <span class="keyword">in</span> c)</pre>
            <pre class="cdp-out">True False</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 21 · in com busca binária</p>
            <pre class="codeinput">class Ordenada:
    <span class="keyword">def</span> __init__(self, itens):
        self._items = sorted(itens)
    <span class="keyword">def</span> __contains__(self, alvo):
        lo, hi = 0, len(self._items) - 1
        <span class="keyword">while</span> lo &lt;= hi:
            meio = (lo + hi) // 2
            <span class="keyword">if</span> self._items[meio] == alvo:
                <span class="keyword">return</span> <span class="keyword">True</span>
            <span class="keyword">if</span> self._items[meio] &lt; alvo:
                lo = meio + 1
            <span class="keyword">else</span>:
                hi = meio - 1
        <span class="keyword">return</span> <span class="keyword">False</span>

print(7 <span class="keyword">in</span> Ordenada([9, 7, 0]))</pre>
            <pre class="cdp-out">True</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 25 · Somando e comparando</p>
            <pre class="codeinput">class Ponto:
    <span class="keyword">def</span> __init__(self, x, y):
        self.x, self.y = x, y

    <span class="keyword">def</span> __add__(self, outro):
        <span class="keyword">return</span> Ponto(self.x + outro.x, self.y + outro.y)

    <span class="keyword">def</span> __eq__(self, outro):
        <span class="keyword">return</span> self.x == outro.x <span class="keyword">and</span> self.y == outro.y

p1 = Ponto(2, 3)
p2 = Ponto(2, 3)
p3 = p1 + p2
print(p1 == p2, p1 is p2)
print(p3.x, p3.y)</pre>
            <pre class="cdp-out">
True False
4 6</pre>
          </div>
        </details>
      </div>
    </section>
    <section class="lesson-section" id="topic-7">
      <div class="container">
        <h4>Aula 08 · Matrizes (arrays)</h4>
        <p>Uma sequência de posições e como ela fica guardada na memória.</p>
        <p class="cdp-links">
          <a href="assets/cdp132/slides/Aula_08_Matrizes_arrays.html" target="_blank" rel="noopener"
            >Abrir a apresentação em tela cheia ↗</a
          ><a href="assets/cdp132/codigos/aula_08_matrizes_arrays.py" download
            >Baixar os códigos da aula (.py)</a
          >
        </p>
        <div class="slides-frame">
          <iframe
            src="assets/cdp132/slides/Aula_08_Matrizes_arrays.html"
            loading="lazy"
            title="Apresentação da Aula 08"
            allowfullscreen
          ></iframe>
        </div>
        <details class="cdp-codes">
          <summary>Códigos da Aula 08 <span>10 exemplos, com a saída de cada um</span></summary>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 6 · A classe Array</p>
            <pre class="codeinput">class Array(object):
    <span class="keyword">def</span> __init__(self, capacity, fillValue=<span class="keyword">None</span>):
        self.items = list()
        <span class="keyword">for</span> count <span class="keyword">in</span> range(capacity):
            self.items.append(fillValue)
    <span class="keyword">def</span> __len__(self):
        <span class="keyword">return</span> len(self.items)
    <span class="keyword">def</span> __str__(self):
        <span class="keyword">return</span> str(self.items)
    <span class="keyword">def</span> __iter__(self):
        <span class="keyword">return</span> iter(self.items)
    <span class="keyword">def</span> __getitem__(self, index):
        <span class="keyword">return</span> self.items[index]
    <span class="keyword">def</span> __setitem__(self, index, newItem):
        self.items[index] = newItem</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 7 · Usando o Array</p>
            <pre class="codeinput">a = Array(5)
print(a, len(a))
a[0] = <span class="string">"D1"</span>
a[4] = <span class="string">"D5"</span>
print(a)
<span class="keyword">for</span> item <span class="keyword">in</span> a:
    print(item, end=<span class="string">" "</span>)</pre>
            <pre class="cdp-out">
[None, None, None, None, None] 5
['D1', None, None, None, 'D5']
D1 None None None D5 </pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 8 · O array não cresce</p>
            <pre class="codeinput">a = Array(3)
a[3] = <span class="string">"novo"</span></pre>
            <pre class="cdp-out cdp-err">IndexError: list assignment index out of range</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 13 · O cálculo na prática</p>
            <pre class="codeinput">base = 0b10011101
indice = 2
endereco = base + indice
print(format(base, <span class="string">"08b"</span>), <span class="string">"+"</span>, format(indice, <span class="string">"08b"</span>))
print(<span class="string">"="</span>, format(endereco, <span class="string">"08b"</span>))</pre>
            <pre class="cdp-out">
10011101 + 00000010
= 10011111</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 18 · Os dois tamanhos em código</p>
            <pre class="codeinput">capacidade = 5
tamanho_logico = 0
a = Array(capacidade)
<span class="keyword">for</span> item <span class="keyword">in</span> (<span class="string">"D1"</span>, <span class="string">"D2"</span>, <span class="string">"D3"</span>):
    a[tamanho_logico] = item
    tamanho_logico += 1
print(a, tamanho_logico, len(a))</pre>
            <pre class="cdp-out">['D1', 'D2', 'D3', None, None] 3 5</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 19 · Aumentando o tamanho</p>
            <pre class="codeinput"><span class="keyword">def</span> aumentar(array):
    novo = Array(len(array) + 1)
    <span class="keyword">for</span> i <span class="keyword">in</span> range(len(array)):
        novo[i] = array[i]
    <span class="keyword">return</span> novo

a = Array(3)
a[0], a[1], a[2] = <span class="string">"A"</span>, <span class="string">"B"</span>, <span class="string">"C"</span>
a = aumentar(a)
print(a, len(a))</pre>
            <pre class="cdp-out">['A', 'B', 'C', None] 4</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 20 · Quanto custa crescer?</p>
            <pre class="codeinput"><span class="keyword">def</span> copias(n, dobrando):
    capacidade, total = 1, 0
    <span class="keyword">for</span> tamanho <span class="keyword">in</span> range(n):
        <span class="keyword">if</span> tamanho == capacidade:
            total += capacidade
            <span class="keyword">if</span> dobrando:
                capacidade = capacidade * 2
            <span class="keyword">else</span>:
                capacidade = capacidade + 1
    <span class="keyword">return</span> total

print(copias(1000, <span class="keyword">False</span>), copias(1000, <span class="keyword">True</span>))</pre>
            <pre class="cdp-out">499500 1023</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 21 · Diminuindo o tamanho</p>
            <pre class="codeinput"><span class="keyword">def</span> diminuir(array, tamanho_logico):
    novo = Array(tamanho_logico)
    <span class="keyword">for</span> i <span class="keyword">in</span> range(tamanho_logico):
        novo[i] = array[i]
    <span class="keyword">return</span> novo

b = Array(5)
<span class="keyword">for</span> i <span class="keyword">in</span> range(3):
    b[i] = i * 10
b = diminuir(b, 3)
print(b, len(b))</pre>
            <pre class="cdp-out">[0, 10, 20] 3</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 25 · O código de inserir</p>
            <pre class="codeinput"><span class="keyword">def</span> inserir(a, n, pos, item):
    <span class="keyword">if</span> n == len(a):
        a = aumentar(a)
    <span class="keyword">for</span> i <span class="keyword">in</span> range(n, pos, -1):
        a[i] = a[i - 1]
        print(a)
    a[pos] = item
    print(a)
    <span class="keyword">return</span> a, n + 1
a = Array(5)
a[0], a[1], a[2], a[3] = <span class="string">"D1"</span>, <span class="string">"D2"</span>, <span class="string">"D3"</span>, <span class="string">"D4"</span>
a, n = inserir(a, 4, 1, <span class="string">"D5"</span>)</pre>
            <pre class="cdp-out">
['D1', 'D2', 'D3', 'D4', 'D4']
['D1', 'D2', 'D3', 'D3', 'D4']
['D1', 'D2', 'D2', 'D3', 'D4']
['D1', 'D5', 'D2', 'D3', 'D4']</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 28 · O código de remover</p>
            <pre class="codeinput"><span class="keyword">def</span> remover(a, n, pos):
    <span class="keyword">for</span> i <span class="keyword">in</span> range(pos, n - 1):
        a[i] = a[i + 1]
        print(a)
    <span class="keyword">return</span> n - 1

a = Array(5)
<span class="keyword">for</span> i <span class="keyword">in</span> range(5):
    a[i] = <span class="string">"D"</span> + str(i + 1)
n = remover(a, 5, 1)
print(n, list(a)[:n])</pre>
            <pre class="cdp-out">
['D1', 'D3', 'D3', 'D4', 'D5']
['D1', 'D3', 'D4', 'D4', 'D5']
['D1', 'D3', 'D4', 'D5', 'D5']
4 ['D1', 'D3', 'D4', 'D5']</pre>
          </div>
        </details>
      </div>
    </section>
    <section class="lesson-section" id="topic-8">
      <div class="container">
        <h4>Aula 09 · Grids (matrizes 2D)</h4>
        <p>Linhas, colunas e o mapeamento de 2D para 1D.</p>
        <p class="cdp-links">
          <a href="assets/cdp132/slides/Aula_09_Grids.html" target="_blank" rel="noopener"
            >Abrir a apresentação em tela cheia ↗</a
          ><a href="assets/cdp132/codigos/aula_09_grids_matrizes_2d.py" download
            >Baixar os códigos da aula (.py)</a
          >
        </p>
        <div class="slides-frame">
          <iframe
            src="assets/cdp132/slides/Aula_09_Grids.html"
            loading="lazy"
            title="Apresentação da Aula 09"
            allowfullscreen
          ></iframe>
        </div>
        <details class="cdp-codes">
          <summary>Códigos da Aula 09 <span>14 exemplos, com a saída de cada um</span></summary>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 8 · Array compacto</p>
            <pre class="codeinput">class Array:
    <span class="keyword">def</span> __init__(self, tamanho, valor=<span class="keyword">None</span>):
        self._itens = [valor] * tamanho

    <span class="keyword">def</span> __len__(self):
        <span class="keyword">return</span> len(self._itens)

    <span class="keyword">def</span> __getitem__(self, i):
        <span class="keyword">return</span> self._itens[i]

    <span class="keyword">def</span> __setitem__(self, i, valor):
        self._itens[i] = valor</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 9 · A classe Grid</p>
            <pre class="codeinput">class Grid:
    <span class="keyword">def</span> __init__(self, linhas, colunas, valor=<span class="keyword">None</span>):
        self._linhas = Array(linhas)
        <span class="keyword">for</span> i <span class="keyword">in</span> range(linhas):
            self._linhas[i] = Array(colunas, valor)

    <span class="keyword">def</span> linhas(self):
        <span class="keyword">return</span> len(self._linhas)

    <span class="keyword">def</span> colunas(self):
        <span class="keyword">return</span> len(self._linhas[0])

    <span class="keyword">def</span> __getitem__(self, i):
        <span class="keyword">return</span> self._linhas[i]</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 10 · Mostrando um grid</p>
            <pre class="codeinput"><span class="keyword">def</span> mostrar(grid):
    <span class="keyword">for</span> i <span class="keyword">in</span> range(grid.linhas()):
        linha = [grid[i][j] <span class="keyword">for</span> j <span class="keyword">in</span> range(grid.colunas())]
        print(*linha)</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 11 · Criando um grid</p>
            <pre class="codeinput">
grid = Grid(2, 4)
mostrar(grid)
grid = Grid(2, 4, 0)
mostrar(grid)</pre>
            <pre class="cdp-out">
None None None None
None None None None
0 0 0 0
0 0 0 0</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 12 · Modificando as células</p>
            <pre class="codeinput">grid = Grid(4, 5, 0)
<span class="keyword">for</span> linha <span class="keyword">in</span> range(grid.linhas()):
    <span class="keyword">for</span> coluna <span class="keyword">in</span> range(grid.colunas()):
        grid[linha][coluna] = 10 * linha + coluna
mostrar(grid)</pre>
            <pre class="cdp-out">
0 1 2 3 4
10 11 12 13 14
20 21 22 23 24
30 31 32 33 34</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 13 · Somando as células</p>
            <pre class="codeinput">grid = Grid(4, 5, 1)
soma = 0
<span class="keyword">for</span> linha <span class="keyword">in</span> range(grid.linhas()):
    <span class="keyword">for</span> coluna <span class="keyword">in</span> range(grid.colunas()):
        soma += grid[linha][coluna]
print(soma)</pre>
            <pre class="cdp-out">20</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 15 · Grade irregular</p>
            <pre class="codeinput">tamanhos = [3, 6, 9]
grade = [[0] * t <span class="keyword">for</span> t <span class="keyword">in</span> tamanhos]
<span class="keyword">for</span> linha <span class="keyword">in</span> grade:
    print(*linha)
print(len(grade[0]), len(grade[2]))</pre>
            <pre class="cdp-out">
0 0 0
0 0 0 0 0 0
0 0 0 0 0 0 0 0 0
3 9</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 17 · Grade 3D</p>
            <pre
          class="codeinput"
        >m3 = [[[100 * c + 10 * l + k <span class="keyword">for</span> c <span class="keyword">in</span> range(3)]
       <span class="keyword">for</span> k <span class="keyword">in</span> range(3)] <span class="keyword">for</span> l <span class="keyword">in</span> range(2)]
<span class="keyword">for</span> c <span class="keyword">in</span> range(3):
    fatia = [[m3[l][k][c] <span class="keyword">for</span> k <span class="keyword">in</span> range(3)] <span class="keyword">for</span> l <span class="keyword">in</span> range(2)]
    print(<span class="string">"camada"</span>, c, fatia)</pre>
            <pre class="cdp-out">
camada 0 [[0, 1, 2], [10, 11, 12]]
camada 1 [[100, 101, 102], [110, 111, 112]]
camada 2 [[200, 201, 202], [210, 211, 212]]</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 19 · O bug do aliasing</p>
            <pre class="codeinput">
a = [[0] * 3] * 2
print(a)
a[0][0] = 1
print(a)
print(a[0] is a[1])</pre>
            <pre class="cdp-out">
[[0, 0, 0], [0, 0, 0]]
[[1, 0, 0], [1, 0, 0]]
True</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 20 · A correção</p>
            <pre
          class="codeinput"
        >a = [[0] * 3 <span class="keyword">for</span> i <span class="keyword">in</span> range(2)]
a[0][0] = 1
print(a)
print(a[0] is a[1])</pre>
            <pre class="cdp-out">
[[1, 0, 0], [0, 0, 0]]
False</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 23 · Grid sobre um vetor</p>
            <pre class="codeinput">class Grid1D:
    <span class="keyword">def</span> __init__(self, linhas, colunas, valor=<span class="keyword">None</span>):
        <span class="keyword">if</span> linhas &lt;= 0 <span class="keyword">or</span> colunas &lt;= 0:
            raise ValueError(<span class="string">"Dimensões devem ser positivas"</span>)
        self.linhas, self.colunas = linhas, colunas
        self._dados = [valor] * (linhas * colunas)
    <span class="keyword">def</span> _indice(self, pos):
        linha, coluna = pos
        <span class="keyword">if</span> <span class="keyword">not</span> (0 &lt;= linha &lt; self.linhas <span class="keyword">and</span>
                0 &lt;= coluna &lt; self.colunas):
            raise IndexError(<span class="string">f"Posição {pos} fora dos limites"</span>)
        <span class="keyword">return</span> linha * self.colunas + coluna
    <span class="keyword">def</span> __getitem__(self, pos):
        <span class="keyword">return</span> self._dados[self._indice(pos)]
    <span class="keyword">def</span> __setitem__(self, pos, valor):
        self._dados[self._indice(pos)] = valor</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 24 · Usando o Grid1D</p>
            <pre class="codeinput">matriz = Grid1D(3, 4, 0)
matriz[1, 2] = 99
print(matriz[1, 2])
<span class="keyword">for</span> linha <span class="keyword">in</span> range(3):
    print(*[matriz[linha, c] <span class="keyword">for</span> c <span class="keyword">in</span> range(4)])</pre>
            <pre class="cdp-out">
99
0 0 0 0
0 0 99 0
0 0 0 0</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 25 · Posição fora dos limites</p>
            <pre class="codeinput">
matriz = Grid1D(3, 4, 0)
matriz[3, 0]</pre>
            <pre class="cdp-out cdp-err">IndexError: Posição (3, 0) fora dos limites</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 26 · Estilo lista de listas</p>
            <pre class="codeinput">
matriz = Grid1D(3, 4, 0)
matriz[1][2]</pre>
            <pre class="cdp-out cdp-err">TypeError: cannot unpack non-iterable int object</pre>
          </div>
        </details>
      </div>
    </section>
    <section class="lesson-section" id="topic-9">
      <div class="container">
        <h4>Aula 10 · Estruturas encadeadas</h4>
        <p>Nós, links e as operações que seguem os links.</p>
        <p class="cdp-links">
          <a
            href="assets/cdp132/slides/Aula_10_Estruturas_encadeadas.html"
            target="_blank"
            rel="noopener"
            >Abrir a apresentação em tela cheia ↗</a
          ><a href="assets/cdp132/codigos/aula_10_estruturas_encadeadas.py" download
            >Baixar os códigos da aula (.py)</a
          >
        </p>
        <div class="slides-frame">
          <iframe
            src="assets/cdp132/slides/Aula_10_Estruturas_encadeadas.html"
            loading="lazy"
            title="Apresentação da Aula 10"
            allowfullscreen
          ></iframe>
        </div>
        <details class="cdp-codes">
          <summary>Códigos da Aula 10 <span>19 exemplos, com a saída de cada um</span></summary>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 8 · Arrays paralelos</p>
            <pre
          class="codeinput"
        >dados   = [<span class="string">"D1"</span>, <span class="string">"D3"</span>, <span class="string">"D2"</span>, <span class="keyword">None</span>, <span class="string">"D4"</span>]
proximo = [2, 4, 1, <span class="keyword">None</span>, -1]

atual = 0
<span class="keyword">while</span> atual != -1:
    print(dados[atual])
    atual = proximo[atual]</pre>
            <pre class="cdp-out">
D1
D2
D3
D4</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 10 · A classe Node</p>
            <pre class="codeinput">class Node:
    <span class="keyword">def</span> __init__(self, data, next=<span class="keyword">None</span>):
        self.data = data
        self.next = next

    <span class="keyword">def</span> __repr__(self):
        <span class="keyword">return</span> <span class="string">f"Node({self.data!r}, {self.next!r})"</span></pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 11 · Ligando nós</p>
            <pre class="codeinput">node1 = Node(<span class="string">"D1"</span>)
node2 = Node(<span class="string">"D2"</span>)
node3 = Node(<span class="string">"D3"</span>, node2)
print(node1)
print(node3)
print(node2.next)</pre>
            <pre class="cdp-out">
Node('D1', None)
Node('D3', Node('D2', None))
None</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 14 · Construindo por inserção no início</p>
            <pre class="codeinput">head = <span class="keyword">None</span>
<span class="keyword">for</span> item <span class="keyword">in</span> [<span class="string">"D1"</span>, <span class="string">"D2"</span>, <span class="string">"D3"</span>]:
    head = Node(item, head)
print(head)</pre>
            <pre class="cdp-out">Node('D3', Node('D2', Node('D1', None)))</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 16 · Auxiliares para os exemplos</p>
            <pre class="codeinput"><span class="keyword">def</span> montar(*itens):
    head = <span class="keyword">None</span>
    <span class="keyword">for</span> item <span class="keyword">in</span> reversed(itens):
        head = Node(item, head)
    <span class="keyword">return</span> head

<span class="keyword">def</span> como_lista(head):
    <span class="keyword">if</span> head is <span class="keyword">None</span>:
        <span class="keyword">return</span> []
    <span class="keyword">return</span> [head.data] + como_lista(head.next)</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 18 · Travessia</p>
            <pre class="codeinput"><span class="keyword">def</span> percorrer(head):
    atual = head
    <span class="keyword">while</span> atual is <span class="keyword">not</span> <span class="keyword">None</span>:
        print(atual.data)
        atual = atual.next

percorrer(montar(<span class="string">"D1"</span>, <span class="string">"D2"</span>, <span class="string">"D3"</span>))</pre>
            <pre class="cdp-out">
D1
D2
D3</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 20 · Busca por alvo e por posição</p>
            <pre class="codeinput"><span class="keyword">def</span> buscar_alvo(head, alvo):
    atual = head
    <span class="keyword">while</span> atual is <span class="keyword">not</span> <span class="keyword">None</span> <span class="keyword">and</span> atual.data != alvo:
        atual = atual.next
    <span class="keyword">return</span> atual

<span class="keyword">def</span> buscar_posicao(head, i):
    atual = head
    <span class="keyword">while</span> atual is <span class="keyword">not</span> <span class="keyword">None</span> <span class="keyword">and</span> i &gt; 0:
        atual = atual.next
        i -= 1
    <span class="keyword">return</span> atual</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 21 · Testando as buscas</p>
            <pre
          class="codeinput"
        >head = montar(<span class="string">"D1"</span>, <span class="string">"D2"</span>, <span class="string">"D3"</span>)
print(buscar_alvo(head, <span class="string">"D2"</span>).data)
print(buscar_alvo(head, <span class="string">"D9"</span>))
print(buscar_posicao(head, 2).data)
print(buscar_posicao(head, 5))</pre>
            <pre class="cdp-out">
D2
None
D3
None</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 22 · Substituição</p>
            <pre class="codeinput"><span class="keyword">def</span> substituir_alvo(head, alvo, novo):
    no = buscar_alvo(head, alvo)
    <span class="keyword">if</span> no is <span class="keyword">None</span>:
        <span class="keyword">return</span> <span class="keyword">False</span>
    no.data = novo
    <span class="keyword">return</span> <span class="keyword">True</span>

<span class="keyword">def</span> substituir_posicao(head, i, novo):
    no = buscar_posicao(head, i)
    <span class="keyword">if</span> no is <span class="keyword">None</span>:
        raise IndexError(<span class="string">"posição inválida"</span>)
    no.data = novo</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 23 · Testando a substituição</p>
            <pre
          class="codeinput"
        >head = montar(<span class="string">"D1"</span>, <span class="string">"D2"</span>, <span class="string">"D3"</span>)
print(substituir_alvo(head, <span class="string">"D2"</span>, <span class="string">"X"</span>))
print(substituir_alvo(head, <span class="string">"D9"</span>, <span class="string">"Y"</span>))
substituir_posicao(head, 0, <span class="string">"Z"</span>)
print(head)</pre>
            <pre class="cdp-out">
True
False
Node('Z', Node('X', Node('D3', None)))</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 24 · Inserir e remover no início</p>
            <pre class="codeinput"><span class="keyword">def</span> inserir_inicio(head, item):
    <span class="keyword">return</span> Node(item, head)

<span class="keyword">def</span> remover_inicio(head):
    <span class="keyword">if</span> head is <span class="keyword">None</span>:
        raise IndexError(<span class="string">"remoção em estrutura vazia"</span>)
    <span class="keyword">return</span> head.next

head = montar(<span class="string">"D1"</span>, <span class="string">"D2"</span>)
head = inserir_inicio(head, <span class="string">"D0"</span>)
head = remover_inicio(head)
print(head)</pre>
            <pre class="cdp-out">Node('D1', Node('D2', None))</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 26 · Inserir no fim</p>
            <pre class="codeinput"><span class="keyword">def</span> inserir_fim(head, item):
    novo = Node(item)
    <span class="keyword">if</span> head is <span class="keyword">None</span>:
        <span class="keyword">return</span> novo
    atual = head
    <span class="keyword">while</span> atual.next is <span class="keyword">not</span> <span class="keyword">None</span>:
        atual = atual.next
    atual.next = novo
    <span class="keyword">return</span> head</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 27 · Remover do fim</p>
            <pre class="codeinput"><span class="keyword">def</span> remover_fim(head):
    <span class="keyword">if</span> head is <span class="keyword">None</span>:
        raise IndexError(<span class="string">"remoção em estrutura vazia"</span>)
    <span class="keyword">if</span> head.next is <span class="keyword">None</span>:
        <span class="keyword">return</span> <span class="keyword">None</span>
    atual = head
    <span class="keyword">while</span> atual.next.next is <span class="keyword">not</span> <span class="keyword">None</span>:
        atual = atual.next
    atual.next = <span class="keyword">None</span>
    <span class="keyword">return</span> head</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 28 · Testando o fim</p>
            <pre
          class="codeinput"
        >head = montar(<span class="string">"D1"</span>, <span class="string">"D2"</span>)
head = inserir_fim(head, <span class="string">"D3"</span>)
print(como_lista(head))
head = remover_fim(head)
head = remover_fim(head)
print(como_lista(head))</pre>
            <pre class="cdp-out">
['D1', 'D2', 'D3']
['D1']</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 30 · Inserir na posição i</p>
            <pre class="codeinput"><span class="keyword">def</span> inserir_posicao(head, i, item):
    <span class="keyword">if</span> i &lt;= 0 <span class="keyword">or</span> head is <span class="keyword">None</span>:
        <span class="keyword">return</span> Node(item, head)
    atual = head
    <span class="keyword">while</span> i &gt; 1 <span class="keyword">and</span> atual.next is <span class="keyword">not</span> <span class="keyword">None</span>:
        atual = atual.next
        i -= 1
    atual.next = Node(item, atual.next)
    <span class="keyword">return</span> head</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 31 · Remover da posição i</p>
            <pre class="codeinput"><span class="keyword">def</span> remover_posicao(head, i):
    <span class="keyword">if</span> head is <span class="keyword">None</span>:
        raise IndexError(<span class="string">"remoção em estrutura vazia"</span>)
    <span class="keyword">if</span> i &lt;= 0:
        <span class="keyword">return</span> head.next
    <span class="keyword">if</span> head.next is <span class="keyword">None</span>:
        <span class="keyword">return</span> <span class="keyword">None</span>
    atual = head
    <span class="keyword">while</span> i &gt; 1 <span class="keyword">and</span> atual.next.next is <span class="keyword">not</span> <span class="keyword">None</span>:
        atual = atual.next
        i -= 1
    atual.next = atual.next.next
    <span class="keyword">return</span> head</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 32 · Testando as posições</p>
            <pre
          class="codeinput"
        >head = montar(<span class="string">"D1"</span>, <span class="string">"D2"</span>, <span class="string">"D3"</span>)
head = inserir_posicao(head, 1, <span class="string">"X"</span>)
print(como_lista(head))
head = inserir_posicao(head, 99, <span class="string">"Y"</span>)
head = remover_posicao(head, 2)
head = remover_posicao(head, -5)
print(como_lista(head))</pre>
            <pre class="cdp-out">
['D1', 'X', 'D2', 'D3']
['X', 'D3', 'Y']</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 35 · O ponteiro tail</p>
            <pre class="codeinput">class ListaLigada:
    <span class="keyword">def</span> __init__(self):
        self.head = self.tail = <span class="keyword">None</span>
        self.tamanho = 0
    <span class="keyword">def</span> inserir_inicio(self, item):
        self.head = Node(item, self.head)
        <span class="keyword">if</span> self.tamanho == 0:
            self.tail = self.head
        self.tamanho += 1
    <span class="keyword">def</span> inserir_fim(self, item):
        novo = Node(item)
        <span class="keyword">if</span> self.tamanho == 0:
            self.head = self.tail = novo
        <span class="keyword">else</span>:
            self.tail.next = novo
            self.tail = novo
        self.tamanho += 1</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 36 · Usando a ListaLigada</p>
            <pre class="codeinput">lista = ListaLigada()
lista.inserir_fim(<span class="string">"D2"</span>)
lista.inserir_fim(<span class="string">"D3"</span>)
lista.inserir_inicio(<span class="string">"D1"</span>)
print(lista.head)
print(lista.tamanho, lista.tail.data)</pre>
            <pre class="cdp-out">
Node('D1', Node('D2', Node('D3', None)))
3 D3</pre>
          </div>
        </details>
      </div>
    </section>
    <section class="lesson-section" id="topic-10">
      <div class="container">
        <h4>Aula 11 · Encapsulamento e propriedades</h4>
        <p>@property, invariantes e __slots__.</p>
        <p class="cdp-links">
          <a
            href="assets/cdp132/slides/Aula_11_Encapsulamento_e_propriedades.html"
            target="_blank"
            rel="noopener"
            >Abrir a apresentação em tela cheia ↗</a
          ><a href="assets/cdp132/codigos/aula_11_encapsulamento_e_propriedades.py" download
            >Baixar os códigos da aula (.py)</a
          >
        </p>
        <div class="slides-frame">
          <iframe
            src="assets/cdp132/slides/Aula_11_Encapsulamento_e_propriedades.html"
            loading="lazy"
            title="Apresentação da Aula 11"
            allowfullscreen
          ></iframe>
        </div>
        <details class="cdp-codes">
          <summary>Códigos da Aula 11 <span>13 exemplos, com a saída de cada um</span></summary>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 5 · A convenção _atributo</p>
            <pre class="codeinput">class Conta:
    <span class="keyword">def</span> __init__(self, saldo):
        self._saldo = saldo

    <span class="keyword">def</span> saldo(self):
        <span class="keyword">return</span> self._saldo

c = Conta(100)
print(c.saldo())
print(c._saldo)</pre>
            <pre class="cdp-out">
100
100</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 8 · Estilo getter e setter</p>
            <pre class="codeinput">class Vetor:
    <span class="keyword">def</span> __init__(self):
        self._tamanho = 0

    <span class="keyword">def</span> get_tamanho(self):
        <span class="keyword">return</span> self._tamanho

    <span class="keyword">def</span> set_tamanho(self, valor):
        self._tamanho = valor

v = Vetor()
v.set_tamanho(v.get_tamanho() + 1)
print(v.get_tamanho())</pre>
            <pre class="cdp-out">1</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 10 · Leitura, escrita e validação</p>
            <pre class="codeinput">class Temperatura:
    <span class="keyword">def</span> __init__(self, celsius):
        self.celsius = celsius

    @property
    <span class="keyword">def</span> celsius(self):
        <span class="keyword">return</span> self._celsius

    @celsius.setter
    <span class="keyword">def</span> celsius(self, valor):
        <span class="keyword">if</span> valor &lt; -273.15:
            raise ValueError(<span class="string">"abaixo do zero absoluto"</span>)
        self._celsius = valor

    @property
    <span class="keyword">def</span> fahrenheit(self):
        <span class="keyword">return</span> self._celsius * 9 / 5 + 32</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 11 · Usando a propriedade</p>
            <pre class="codeinput">
t = Temperatura(25)
print(t.celsius, t.fahrenheit)
t.celsius = 100
print(t.celsius, t.fahrenheit)</pre>
            <pre class="cdp-out">
25 77.0
100 212.0</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 12 · Valor inválido</p>
            <pre class="codeinput">
t = Temperatura(25)
t.celsius = -300</pre>
            <pre class="cdp-out cdp-err">ValueError: abaixo do zero absoluto</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 13 · Somente leitura</p>
            <pre class="codeinput">
t = Temperatura(25)
t.fahrenheit = 100</pre>
            <pre class="cdp-out cdp-err">
AttributeError: property 'fahrenheit' of 'Temperatura' object has no setter</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 14 · Array dinâmico</p>
            <pre class="codeinput">class DynamicArray:
    <span class="keyword">def</span> __init__(self, capacidade=1):
        self._capacidade, self.tamanho = capacidade, 0
        self._itens = [<span class="keyword">None</span>] * capacidade
    @property
    <span class="keyword">def</span> capacidade(self):
        <span class="keyword">return</span> self._capacidade
    @capacidade.setter
    <span class="keyword">def</span> capacidade(self, nova):
        <span class="keyword">if</span> nova &lt; self.tamanho:
            raise ValueError(<span class="string">"menor que o tamanho atual"</span>)
        self._itens += [<span class="keyword">None</span>] * (nova - self._capacidade)
        self._capacidade = nova
    <span class="keyword">def</span> append(self, item):
        <span class="keyword">if</span> self.tamanho == self._capacidade:
            self.capacidade = 2 * self._capacidade
        self._itens[self.tamanho] = item
        self.tamanho += 1</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 15 · Crescendo sozinho</p>
            <pre class="codeinput">d = DynamicArray(2)
<span class="keyword">for</span> item <span class="keyword">in</span> (10, 20, 30, 40, 50):
    d.append(item)
    print(d.tamanho, d.capacidade)</pre>
            <pre class="cdp-out">
1 2
2 2
3 4
4 4
5 8</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 16 · Capacidade inválida</p>
            <pre class="codeinput">
d = DynamicArray(4)
d.append(1)
d.append(2)
d.append(3)
d.capacidade = 2</pre>
            <pre class="cdp-out cdp-err">ValueError: menor que o tamanho atual</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 20 · Fail-fast: checagem na primeira linha</p>
            <pre class="codeinput">class Pilha:
    <span class="keyword">def</span> __init__(self, itens):
        self._itens = list(itens)
    <span class="keyword">def</span> desempilhar(self):
        <span class="keyword">if</span> <span class="keyword">not</span> self._itens:
            raise IndexError(<span class="string">"desempilhar de pilha vazia"</span>)
        <span class="keyword">return</span> self._itens.pop()
p = Pilha([1])
print(p.desempilhar())
p.desempilhar()</pre>
            <pre class="cdp-out cdp-err">
1
IndexError: desempilhar de pilha vazia</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 23 · __dict__ e __slots__</p>
            <pre class="codeinput">class N1:
    <span class="keyword">def</span> __init__(self, d, n=<span class="keyword">None</span>):
        self.data, self.next = d, n

class N2:
    __slots__ = (<span class="string">"data"</span>, <span class="string">"next"</span>)
    <span class="keyword">def</span> __init__(self, d, n=<span class="keyword">None</span>):
        self.data, self.next = d, n

print(N1(1).__dict__)
print(hasattr(N2(1), <span class="string">"__dict__"</span>))</pre>
            <pre class="cdp-out">
{'data': 1, 'next': None}
False</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 24 · O preço do __slots__</p>
            <pre class="codeinput">class N2:
    __slots__ = (<span class="string">"data"</span>, <span class="string">"next"</span>)
    <span class="keyword">def</span> __init__(self, d, n=<span class="keyword">None</span>):
        self.data, self.next = d, n

n = N2(1)
n.next = <span class="keyword">None</span>
n.extra = 5</pre>
            <pre class="cdp-out cdp-err">
AttributeError: 'N2' object has no attribute 'extra' and no __dict__ for setting new attributes</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 25 · Medindo a economia</p>
            <pre class="codeinput"><span class="keyword">import</span> tracemalloc
class N1:
    <span class="keyword">def</span> __init__(self, d, n=<span class="keyword">None</span>):
        self.data, self.next = d, n
class N2:
    __slots__ = (<span class="string">"data"</span>, <span class="string">"next"</span>)
    <span class="keyword">def</span> __init__(self, d, n=<span class="keyword">None</span>):
        self.data, self.next = d, n
uso = {}
<span class="keyword">for</span> C <span class="keyword">in</span> (N1, N2):
    tracemalloc.start()
    nos = [C(i) <span class="keyword">for</span> i <span class="keyword">in</span> range(100000)]
    uso[C.__name__] = tracemalloc.get_traced_memory()[0]
    tracemalloc.stop()
print(<span class="string">"N2 usa menos memória?"</span>, uso[<span class="string">"N2"</span>] &lt; uso[<span class="string">"N1"</span>])</pre>
            <pre class="cdp-out">N2 usa menos memória? True</pre>
          </div>
        </details>
      </div>
    </section>
    <section class="lesson-section" id="topic-11">
      <div class="container">
        <h4>Aula 12 · Funções puras e modificadoras</h4>
        <p>Efeito colateral, aliasing e de função a método.</p>
        <p class="cdp-links">
          <a
            href="assets/cdp132/slides/Aula_12_Funcoes_puras_e_modificadoras.html"
            target="_blank"
            rel="noopener"
            >Abrir a apresentação em tela cheia ↗</a
          ><a href="assets/cdp132/codigos/aula_12_funcoes_puras_e_modificadoras.py" download
            >Baixar os códigos da aula (.py)</a
          >
        </p>
        <div class="slides-frame">
          <iframe
            src="assets/cdp132/slides/Aula_12_Funcoes_puras_e_modificadoras.html"
            loading="lazy"
            title="Apresentação da Aula 12"
            allowfullscreen
          ></iframe>
        </div>
        <details class="cdp-codes">
          <summary>Códigos da Aula 12 <span>12 exemplos, com a saída de cada um</span></summary>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 5 · A classe Tempo</p>
            <pre class="codeinput">class Tempo:
    <span class="keyword">def</span> __init__(self, horas=0, minutos=0):
        self.horas = horas
        self.minutos = minutos

    <span class="keyword">def</span> __repr__(self):
        <span class="keyword">return</span> <span class="string">f"{self.horas:02d}h {self.minutos:02d}m"</span></pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 6 · Função pura: somar_tempos</p>
            <pre class="codeinput"><span class="keyword">def</span> somar_tempos(t1, t2):
    total = (t1.horas + t2.horas) * 60
    total += t1.minutos + t2.minutos
    <span class="keyword">return</span> Tempo(total // 60, total % 60)

aula1 = Tempo(1, 40)
aula2 = Tempo(0, 50)
total = somar_tempos(aula1, aula2)
print(aula1, aula2)
print(total)</pre>
            <pre class="cdp-out">
01h 40m 00h 50m
02h 30m</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 8 · Listas já se comportam assim</p>
            <pre class="codeinput"><span class="keyword">def</span> dobrar_primeiro(lista):
    lista[0] = lista[0] * 2

nums = [3, 1, 2]
resultado = dobrar_primeiro(nums)
print(nums)
print(resultado)</pre>
            <pre class="cdp-out">
[6, 1, 2]
None</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 10 · Modificadora: incrementar_tempo</p>
            <pre class="codeinput"><span class="keyword">def</span> incrementar_tempo(tempo, minutos):
    tempo.minutos += minutos
    tempo.horas += tempo.minutos // 60
    tempo.minutos = tempo.minutos % 60

horario = Tempo(9, 45)
print(<span class="string">"Antes:"</span>, horario)
incrementar_tempo(horario, 30)
print(<span class="string">"Depois:"</span>, horario)</pre>
            <pre class="cdp-out">
Antes: 09h 45m
Depois: 10h 15m</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 11 · Aliasing</p>
            <pre class="codeinput"><span class="keyword">def</span> incrementar_tempo(tempo, minutos):
    tempo.minutos += minutos
    tempo.horas += tempo.minutos // 60
    tempo.minutos = tempo.minutos % 60

horario = Tempo(9, 45)
outro = horario
incrementar_tempo(horario, 30)
print(horario, outro, horario is outro)</pre>
            <pre class="cdp-out">10h 15m 10h 15m True</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 13 · Exercício: pura ou modificadora?</p>
            <pre class="codeinput"><span class="keyword">def</span> f(t):
    <span class="keyword">return</span> Tempo(t.horas + 1, t.minutos)
<span class="keyword">def</span> g(t):
    t.horas += 1
<span class="keyword">def</span> h(t):
    t.horas += 1
    <span class="keyword">return</span> t

a = Tempo(1, 0)
print(f(a), a)
print(g(a), a)
print(h(a) is a, a)</pre>
            <pre class="cdp-out">
02h 00m 01h 00m
None 02h 00m
True 03h 00m</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 16 · Métodos puros e modificadores</p>
            <pre class="codeinput">class Tempo:
    <span class="keyword">def</span> __init__(self, horas=0, minutos=0):
        self.horas = horas
        self.minutos = minutos
    <span class="keyword">def</span> incrementar(self, minutos):
        self.minutos += minutos
        self.horas += self.minutos // 60
        self.minutos = self.minutos % 60
    <span class="keyword">def</span> __add__(self, outro):
        total = (self.horas + outro.horas) * 60
        total += self.minutos + outro.minutos
        <span class="keyword">return</span> Tempo(total // 60, total % 60)
    <span class="keyword">def</span> __repr__(self):
        <span class="keyword">return</span> <span class="string">f"{self.horas:02d}h {self.minutos:02d}m"</span></pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 17 · Usando os métodos</p>
            <pre class="codeinput">
t1 = Tempo(1, 40)
t2 = Tempo(0, 50)
print(t1 + t2)
print(t1, t2)
t1.incrementar(30)
print(t1)</pre>
            <pre class="cdp-out">
02h 30m
01h 40m 00h 50m
02h 10m</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 19 · As duas formas de chamar</p>
            <pre class="codeinput">
t = Tempo(14, 20)
t.incrementar(10)
print(t)
Tempo.incrementar(t, 10)
print(t)</pre>
            <pre class="cdp-out">
14h 30m
14h 40m</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 20 · self é o próprio objeto</p>
            <pre class="codeinput">class Teste:
    <span class="keyword">def</span> mostrar_id(self):
        <span class="keyword">return</span> id(self)

t = Teste()
print(t.mostrar_id() == id(t))</pre>
            <pre class="cdp-out">True</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 22 · Os três tipos juntos</p>
            <pre class="codeinput">class IntervaloTempo:
    <span class="keyword">def</span> __init__(self, minutos):
        self.minutos = minutos
    <span class="keyword">def</span> em_horas(self):
        <span class="keyword">return</span> self.minutos / 60
    @classmethod
    <span class="keyword">def</span> de_horas(cls, horas, minutos):
        <span class="keyword">return</span> cls(horas * 60 + minutos)
    @classmethod
    <span class="keyword">def</span> de_texto(cls, texto):
        h, m = texto.replace(<span class="string">"m"</span>, <span class="string">""</span>).split(<span class="string">"h"</span>)
        <span class="keyword">return</span> cls.de_horas(int(h), int(m))
    @staticmethod
    <span class="keyword">def</span> minutos_validos(valor):
        <span class="keyword">return</span> isinstance(valor, (int, float)) <span class="keyword">and</span> valor &gt;= 0
    <span class="keyword">def</span> __repr__(self):
        <span class="keyword">return</span> <span class="string">f"IntervaloTempo({self.minutos} min)"</span></pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 23 · Construtores alternativos</p>
            <pre class="codeinput">a = IntervaloTempo(150)
b = IntervaloTempo.de_horas(2, 30)
c = IntervaloTempo.de_texto(<span class="string">"2h 30m"</span>)
print(a, b, c)
print(a.em_horas())
print(IntervaloTempo.minutos_validos(-5))
print(IntervaloTempo.minutos_validos(120))</pre>
            <pre class="cdp-out">
IntervaloTempo(150 min) IntervaloTempo(150 min) IntervaloTempo(150 min)
2.5
False
True</pre>
          </div>
        </details>
      </div>
    </section>
    <section class="lesson-section" id="topic-12">
      <div class="container">
        <h4>Aula 13 · Cópia de objetos</h4>
        <p>Atribuição, cópia rasa e cópia profunda.</p>
        <p class="cdp-links">
          <a href="assets/cdp132/slides/Aula_13_Copia_de_objetos.html" target="_blank" rel="noopener"
            >Abrir a apresentação em tela cheia ↗</a
          ><a href="assets/cdp132/codigos/aula_13_copia_de_objetos.py" download
            >Baixar os códigos da aula (.py)</a
          >
        </p>
        <div class="slides-frame">
          <iframe
            src="assets/cdp132/slides/Aula_13_Copia_de_objetos.html"
            loading="lazy"
            title="Apresentação da Aula 13"
            allowfullscreen
          ></iframe>
        </div>
        <details class="cdp-codes">
          <summary>Códigos da Aula 13 <span>11 exemplos, com a saída de cada um</span></summary>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 5 · Atribuição não copia</p>
            <pre class="codeinput">class Pessoa:
    <span class="keyword">def</span> __init__(self, nome, idade):
        self.nome = nome
        self.idade = idade

a = Pessoa(<span class="string">"João"</span>, 30)
b = a
b.idade = 20
print(a.idade, b.idade)
print(a is b)</pre>
            <pre class="cdp-out">
20 20
True</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 7 · Pessoa com lista</p>
            <pre class="codeinput"><span class="keyword">import</span> copy

class Pessoa:
    <span class="keyword">def</span> __init__(self, nome, idade, lista):
        self.nome = nome
        self.idade = idade
        self.lista = lista
    <span class="keyword">def</span> __str__(self):
        <span class="keyword">return</span> <span class="string">f"{self.nome}, {self.idade}, {self.lista}"</span></pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 8 · Comparando as três</p>
            <pre class="codeinput">p1 = Pessoa(<span class="string">"João"</span>, 30, [10, 20])
p2 = p1
p3 = copy.copy(p1)
p4 = copy.deepcopy(p1)

p1.idade = 20
p1.lista[0] = 100

print(p1)
print(p2)
print(p3)
print(p4)</pre>
            <pre class="cdp-out">
João, 20, [100, 20]
João, 20, [100, 20]
João, 30, [100, 20]
João, 30, [10, 20]</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 9 · O que é compartilhado</p>
            <pre class="codeinput">p1 = Pessoa(<span class="string">"João"</span>, 30, [10, 20])
p3 = copy.copy(p1)
p4 = copy.deepcopy(p1)
print(p1 is p3, p1 is p4)
print(p1.lista is p3.lista)
print(p1.lista is p4.lista)</pre>
            <pre class="cdp-out">
False False
True
False</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 12 · Formas de copiar uma lista</p>
            <pre class="codeinput"><span class="keyword">import</span> copy
lista = [[1, 2], [3, 4]]
copias = [list(lista), lista[:], lista.copy(), copy.copy(lista)]
<span class="keyword">for</span> c <span class="keyword">in</span> copias:
    print(c is lista, c[0] is lista[0])</pre>
            <pre class="cdp-out">
False True
False True
False True
False True</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 13 · Lista de listas</p>
            <pre class="codeinput"><span class="keyword">import</span> copy
notas = [[<span class="string">"Ana"</span>, 7], [<span class="string">"Bia"</span>, 8]]
rasa = list(notas)
funda = copy.deepcopy(notas)
rasa[1][1] = 10
print(notas)
print(funda)</pre>
            <pre class="cdp-out">
[['Ana', 7], ['Bia', 10]]
[['Ana', 7], ['Bia', 8]]</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 14 · Copiando nós encadeados</p>
            <pre class="codeinput">class Node:
    <span class="keyword">def</span> __init__(self, data, next=<span class="keyword">None</span>):
        self.data = data
        self.next = next

c = Node(3)
b = Node(2, c)
a = Node(1, b)</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 15 · Cópia rasa e profunda de uma cadeia</p>
            <pre class="codeinput"><span class="keyword">import</span> copy
rasa = copy.copy(a)
funda = copy.deepcopy(a)
print(rasa is a, rasa.next is a.next)
print(funda is a, funda.next is a.next)
print(funda.next.next.data)</pre>
            <pre class="cdp-out">
False True
False False
3</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 17 · A armadilha</p>
            <pre class="codeinput">class Carrinho:
    <span class="keyword">def</span> __init__(self, itens=[]):
        self.itens = itens

    <span class="keyword">def</span> adicionar(self, item):
        self.itens.append(item)</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 18 · O efeito</p>
            <pre class="codeinput">c1 = Carrinho()
c1.adicionar(<span class="string">"café"</span>)
c2 = Carrinho()
print(c2.itens)
print(c1.itens is c2.itens)
print(Carrinho.__init__.__defaults__)</pre>
            <pre class="cdp-out">
['café']
True
(['café'],)</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 19 · A correção</p>
            <pre class="codeinput">class Carrinho:
    <span class="keyword">def</span> __init__(self, itens=<span class="keyword">None</span>):
        self.itens = [] <span class="keyword">if</span> itens is <span class="keyword">None</span> <span class="keyword">else</span> list(itens)

    <span class="keyword">def</span> adicionar(self, item):
        self.itens.append(item)

c1 = Carrinho()
c1.adicionar(<span class="string">"café"</span>)
c2 = Carrinho()
print(c1.itens, c2.itens)</pre>
            <pre class="cdp-out">['café'] []</pre>
          </div>
        </details>
      </div>
    </section>
    <section class="lesson-section" id="topic-13">
      <div class="container">
        <h4>Aula 14 · Herança</h4>
        <p>Subclasses, sobreposição, super() e herança múltipla.</p>
        <p class="cdp-links">
          <a href="assets/cdp132/slides/Aula_14_Heranca.html" target="_blank" rel="noopener"
            >Abrir a apresentação em tela cheia ↗</a
          ><a href="assets/cdp132/codigos/aula_14_heranca.py" download
            >Baixar os códigos da aula (.py)</a
          >
        </p>
        <div class="slides-frame">
          <iframe
            src="assets/cdp132/slides/Aula_14_Heranca.html"
            loading="lazy"
            title="Apresentação da Aula 14"
            allowfullscreen
          ></iframe>
        </div>
        <details class="cdp-codes">
          <summary>Códigos da Aula 14 <span>13 exemplos, com a saída de cada um</span></summary>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 6 · Classes derivadas</p>
            <pre class="codeinput">class Animal:
    <span class="keyword">def</span> __init__(self, nome):
        self.nome = nome

    <span class="keyword">def</span> fazer_som(self):
        <span class="keyword">return</span> <span class="string">"Som genérico de animal"</span>

class Cachorro(Animal):
    <span class="keyword">def</span> fazer_som(self):
        <span class="keyword">return</span> <span class="string">"Au Au!"</span>

class Gato(Animal):
    <span class="keyword">def</span> fazer_som(self):
        <span class="keyword">return</span> <span class="string">"Miau!"</span></pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 7 · Usando as subclasses</p>
            <pre class="codeinput">dog = Cachorro(<span class="string">"Rex"</span>)
cat = Gato(<span class="string">"Tom"</span>)
print(dog.nome, dog.fazer_som())
print(cat.nome, cat.fazer_som())
print(isinstance(dog, Animal), isinstance(dog, Gato))</pre>
            <pre class="cdp-out">
Rex Au Au!
Tom Miau!
True False</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 10 · Sobreposição na prática</p>
            <pre class="codeinput">animal = Animal(<span class="string">"Bicho"</span>)
dog = Cachorro(<span class="string">"Rex"</span>)
print(animal.fazer_som())
print(dog.fazer_som())</pre>
            <pre class="cdp-out">
Som genérico de animal
Au Au!</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 12 · super().__init__</p>
            <pre class="codeinput">class Labrador(Animal):
    <span class="keyword">def</span> __init__(self, nome, raca):
        super().__init__(nome)
        self.raca = raca

    <span class="keyword">def</span> fazer_som(self):
        <span class="keyword">return</span> <span class="string">"Au Au!"</span>

dog = Labrador(<span class="string">"Rex"</span>, <span class="string">"Labrador"</span>)
print(dog.nome, dog.raca, dog.fazer_som())</pre>
            <pre class="cdp-out">Rex Labrador Au Au!</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 13 · O que acontece sem super()</p>
            <pre class="codeinput">class Filhote(Animal):
    <span class="keyword">def</span> __init__(self, nome, idade):
        self.idade = idade

f = Filhote(<span class="string">"Bolt"</span>, 1)
print(f.idade)
print(f.nome)</pre>
            <pre class="cdp-out cdp-err">
1
AttributeError: 'Filhote' object has no attribute 'nome'</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 14 · super() em métodos comuns</p>
            <pre class="codeinput">class Filhote(Animal):
    <span class="keyword">def</span> fazer_som(self):
        <span class="keyword">return</span> super().fazer_som() + <span class="string">", mas agudo"</span>

print(Filhote(<span class="string">"Bolt"</span>).fazer_som())</pre>
            <pre class="cdp-out">Som genérico de animal, mas agudo</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 15 · A cadeia de classes</p>
            <pre class="codeinput">print(issubclass(Cachorro, Animal))
print(issubclass(Animal, Cachorro))
print(Cachorro.__bases__)
print(isinstance(Cachorro(<span class="string">"Rex"</span>), object))</pre>
            <pre class="cdp-out">
True
False
(&lt;class '__main__.Animal'&gt;,)
True</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 17 · Herança múltipla</p>
            <pre class="codeinput">class Animal:
    <span class="keyword">def</span> __init__(self, nome):
        self.nome = nome

class Voador:
    <span class="keyword">def</span> voar(self):
        <span class="keyword">return</span> <span class="string">"Voando!"</span>

class Pato(Animal, Voador):
    <span class="keyword">def</span> fazer_som(self):
        <span class="keyword">return</span> <span class="string">"Quack!"</span></pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 18 · Usando as duas heranças</p>
            <pre class="codeinput">pato = Pato(<span class="string">"Donald"</span>)
print(pato.nome)
print(pato.voar())
print(pato.fazer_som())</pre>
            <pre class="cdp-out">
Donald
Voando!
Quack!</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 19 · Ordem de busca (MRO)</p>
            <pre
          class="codeinput"
        ><span class="keyword">for</span> classe <span class="keyword">in</span> Pato.__mro__:
    print(classe.__name__)</pre>
            <pre class="cdp-out">
Pato
Animal
Voador
object</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 20 · Quando dois pais têm o mesmo método</p>
            <pre class="codeinput">class A:
    <span class="keyword">def</span> oi(self):
        <span class="keyword">return</span> <span class="string">"oi de A"</span>

class B:
    <span class="keyword">def</span> oi(self):
        <span class="keyword">return</span> <span class="string">"oi de B"</span>

class C(A, B):
    pass

print(C().oi())
print([k.__name__ <span class="keyword">for</span> k <span class="keyword">in</span> C.__mro__])</pre>
            <pre class="cdp-out">
oi de A
['C', 'A', 'B', 'object']</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 22 · Colisão de nomes e __</p>
            <pre class="codeinput">class Usuario:
    <span class="keyword">def</span> __init__(self, senha):
        self.__senha = senha

class Professor(Usuario):
    <span class="keyword">def</span> __init__(self, senha, senha_diario):
        super().__init__(senha)
        self.__senha = senha_diario

p = Professor(<span class="string">"Portal123"</span>, <span class="string">"Diario00"</span>)
print(sorted(p.__dict__))
print(p._Usuario__senha, p._Professor__senha)</pre>
            <pre class="cdp-out">
['_Professor__senha', '_Usuario__senha']
Portal123 Diario00</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 24 · Uma pilha que herda de list</p>
            <pre class="codeinput">class Pilha(list):
    <span class="keyword">def</span> empilhar(self, item):
        self.append(item)
    <span class="keyword">def</span> desempilhar(self):
        <span class="keyword">return</span> self.pop()

p = Pilha()
p.empilhar(1)
p.empilhar(2)
p.insert(0, <span class="string">"intruso"</span>)
print(p)</pre>
            <pre class="cdp-out">['intruso', 1, 2]</pre>
          </div>
        </details>
      </div>
    </section>
    <section class="lesson-section" id="topic-14">
      <div class="container">
        <h4>Aula 15 · Polimorfismo e classes abstratas</h4>
        <p>Contratos, composição e herança.</p>
        <p class="cdp-links">
          <a
            href="assets/cdp132/slides/Aula_15_Polimorfismo_e_classes_abstratas.html"
            target="_blank"
            rel="noopener"
            >Abrir a apresentação em tela cheia ↗</a
          ><a href="assets/cdp132/codigos/aula_15_polimorfismo_e_classes_abstratas.py" download
            >Baixar os códigos da aula (.py)</a
          >
        </p>
        <div class="slides-frame">
          <iframe
            src="assets/cdp132/slides/Aula_15_Polimorfismo_e_classes_abstratas.html"
            loading="lazy"
            title="Apresentação da Aula 15"
            allowfullscreen
          ></iframe>
        </div>
        <details class="cdp-codes">
          <summary>Códigos da Aula 15 <span>13 exemplos, com a saída de cada um</span></summary>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 5 · Formas geométricas</p>
            <pre class="codeinput"><span class="keyword">import</span> math

class Retangulo:
    <span class="keyword">def</span> __init__(self, base, altura):
        self.base, self.altura = base, altura
    <span class="keyword">def</span> area(self):
        <span class="keyword">return</span> self.base * self.altura

class Circulo:
    <span class="keyword">def</span> __init__(self, raio):
        self.raio = raio
    <span class="keyword">def</span> area(self):
        <span class="keyword">return</span> math.pi * self.raio ** 2</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 6 · Um código para todas</p>
            <pre class="codeinput">formas = [Retangulo(3, 4), Circulo(1), Retangulo(2, 5)]
<span class="keyword">for</span> forma <span class="keyword">in</span> formas:
    print(type(forma).__name__, round(forma.area(), 2))
total = sum(f.area() <span class="keyword">for</span> f <span class="keyword">in</span> formas)
print(round(total, 2))</pre>
            <pre class="cdp-out">
Retangulo 12
Circulo 3.14
Retangulo 10
25.14</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 7 · Duck typing</p>
            <pre class="codeinput">class Pato:
    <span class="keyword">def</span> falar(self):
        <span class="keyword">return</span> <span class="string">"Quack"</span>

class Robo:
    <span class="keyword">def</span> falar(self):
        <span class="keyword">return</span> <span class="string">"Bip bop"</span>

<span class="keyword">for</span> ser <span class="keyword">in</span> [Pato(), Robo()]:
    print(ser.falar())</pre>
            <pre class="cdp-out">
Quack
Bip bop</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 8 · Polimorfismo nos tipos nativos</p>
            <pre class="codeinput">class Fila:
    <span class="keyword">def</span> __init__(self, itens):
        self._itens = list(itens)
    <span class="keyword">def</span> __len__(self):
        <span class="keyword">return</span> len(self._itens)

<span class="keyword">for</span> objeto <span class="keyword">in</span> [<span class="string">"texto"</span>, [1, 2, 3], {<span class="string">"a"</span>: 1}, Fila(<span class="string">"ab"</span>)]:
    print(len(objeto))</pre>
            <pre class="cdp-out">
5
3
1
2</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 11 · Herança indevida</p>
            <pre class="codeinput">class PilhaErrada(list):
    <span class="keyword">def</span> empilhar(self, item):
        self.append(item)

p = PilhaErrada()
p.empilhar(10)
p.empilhar(20)
p.insert(0, 999)
print(p)</pre>
            <pre class="cdp-out">[999, 10, 20]</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 12 · Composição</p>
            <pre class="codeinput">class PilhaSegura:
    <span class="keyword">def</span> __init__(self):
        self._dados = []
    <span class="keyword">def</span> empilhar(self, item):
        self._dados.append(item)
    <span class="keyword">def</span> desempilhar(self):
        <span class="keyword">if</span> <span class="keyword">not</span> self._dados:
            raise IndexError(<span class="string">"pilha vazia"</span>)
        <span class="keyword">return</span> self._dados.pop()
    <span class="keyword">def</span> __len__(self):
        <span class="keyword">return</span> len(self._dados)

ps = PilhaSegura()
ps.empilhar(1)
print(hasattr(ps, <span class="string">"insert"</span>), len(ps))</pre>
            <pre class="cdp-out">False 1</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 15 · O problema do pass</p>
            <pre class="codeinput">class Colecao:
    <span class="keyword">def</span> __len__(self):
        pass
    <span class="keyword">def</span> inserir_fim(self, item):
        pass

c = Colecao()
len(c)</pre>
            <pre class="cdp-out cdp-err">
TypeError: 'NoneType' object cannot be interpreted as an integer</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 17 · O contrato de uma coleção linear</p>
            <pre
          class="codeinput"
        ><span class="keyword">from</span> abc <span class="keyword">import</span> ABC, abstractmethod

class ColecaoLinear(ABC):
    @abstractmethod
    <span class="keyword">def</span> __len__(self):
        <span class="string">"""Toda coleção informa seu tamanho."""</span>

    @abstractmethod
    <span class="keyword">def</span> inserir_fim(self, item):
        <span class="string">"""Toda coleção sabe inserir ao final."""</span>

    <span class="keyword">def</span> esta_vazia(self):
        <span class="keyword">return</span> len(self) == 0</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 18 · Não se instancia a abstrata</p>
            <pre class="codeinput">ColecaoLinear()</pre>
            <pre class="cdp-out cdp-err">
TypeError: Can't instantiate abstract class ColecaoLinear without an implementation for abstract methods '__len__', 'inserir_fim'</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 19 · Subclasse incompleta</p>
            <pre class="codeinput">class Incompleta(ColecaoLinear):
    <span class="keyword">def</span> __len__(self):
        <span class="keyword">return</span> 0

Incompleta()</pre>
            <pre class="cdp-out cdp-err">
TypeError: Can't instantiate abstract class Incompleta without an implementation for abstract method 'inserir_fim'</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 20 · Implementação sobre lista</p>
            <pre class="codeinput">class ListaArray(ColecaoLinear):
    <span class="keyword">def</span> __init__(self):
        self._itens = []

    <span class="keyword">def</span> __len__(self):
        <span class="keyword">return</span> len(self._itens)

    <span class="keyword">def</span> inserir_fim(self, item):
        self._itens.append(item)</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 21 · Implementação sobre nós</p>
            <pre class="codeinput">class No:
    <span class="keyword">def</span> __init__(self, dado):
        self.dado, self.prox = dado, <span class="keyword">None</span>

class ListaNos(ColecaoLinear):
    <span class="keyword">def</span> __init__(self):
        self._head = self._tail = <span class="keyword">None</span>
        self._n = 0
    <span class="keyword">def</span> __len__(self):
        <span class="keyword">return</span> self._n
    <span class="keyword">def</span> inserir_fim(self, item):
        novo = No(item)
        <span class="keyword">if</span> self._head is <span class="keyword">None</span>:
            self._head = novo
        <span class="keyword">else</span>:
            self._tail.prox = novo
        self._tail = novo
        self._n += 1</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 22 · Polimorfismo com o contrato</p>
            <pre class="codeinput"><span class="keyword">def</span> preencher(colecao, itens):
    <span class="keyword">for</span> item <span class="keyword">in</span> itens:
        colecao.inserir_fim(item)
    <span class="keyword">return</span> len(colecao)

<span class="keyword">for</span> classe <span class="keyword">in</span> (ListaArray, ListaNos):
    c = classe()
    print(c.esta_vazia(), preencher(c, <span class="string">"abc"</span>), c.esta_vazia())</pre>
            <pre class="cdp-out">
True 3 False
True 3 False</pre>
          </div>
        </details>
      </div>
    </section>
    <section class="lesson-section" id="topic-15">
      <div class="container">
        <h4>Aula 16 · Iteradores e geradores</h4>
        <p>O que o for faz por baixo dos panos, e o yield.</p>
        <p class="cdp-links">
          <a
            href="assets/cdp132/slides/Aula_16_Iteradores_e_geradores.html"
            target="_blank"
            rel="noopener"
            >Abrir a apresentação em tela cheia ↗</a
          ><a href="assets/cdp132/codigos/aula_16_iteradores_e_geradores.py" download
            >Baixar os códigos da aula (.py)</a
          >
        </p>
        <div class="slides-frame">
          <iframe
            src="assets/cdp132/slides/Aula_16_Iteradores_e_geradores.html"
            loading="lazy"
            title="Apresentação da Aula 16"
            allowfullscreen
          ></iframe>
        </div>
        <details class="cdp-codes">
          <summary>Códigos da Aula 16 <span>14 exemplos, com a saída de cada um</span></summary>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 5 · O for, passo a passo</p>
            <pre
          class="codeinput"
        >lista = [<span class="string">"a"</span>, <span class="string">"b"</span>, <span class="string">"c"</span>]
it = iter(lista)
print(next(it))
print(next(it))
print(next(it))
print(next(it))</pre>
            <pre class="cdp-out cdp-err">
a
b
c
StopIteration: </pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 6 · O for escrito à mão</p>
            <pre
          class="codeinput"
        >lista = [<span class="string">"a"</span>, <span class="string">"b"</span>, <span class="string">"c"</span>]
it = iter(lista)
<span class="keyword">while</span> <span class="keyword">True</span>:
    try:
        item = next(it)
    except StopIteration:
        <span class="keyword">break</span>
    print(item)</pre>
            <pre class="cdp-out">
a
b
c</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 8 · Um iterador na própria classe</p>
            <pre class="codeinput">class Contador:
    <span class="keyword">def</span> __init__(self, inicio, fim):
        self.atual = inicio
        self.fim = fim
    <span class="keyword">def</span> __iter__(self):
        <span class="keyword">return</span> self
    <span class="keyword">def</span> __next__(self):
        <span class="keyword">if</span> self.atual &gt; self.fim:
            raise StopIteration
        valor = self.atual
        self.atual += 1
        <span class="keyword">return</span> valor</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 9 · Usando o Contador</p>
            <pre class="codeinput">c = Contador(1, 3)
<span class="keyword">for</span> n <span class="keyword">in</span> c:
    print(n)
print(<span class="string">"segunda vez:"</span>)
<span class="keyword">for</span> n <span class="keyword">in</span> c:
    print(n)</pre>
            <pre class="cdp-out">
1
2
3
segunda vez:</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 11 · Iterável e iterador separados</p>
            <pre class="codeinput">class IteradorPalavras:
    <span class="keyword">def</span> __init__(self, palavras):
        self.palavras = palavras
        self.indice = 0
    <span class="keyword">def</span> __iter__(self):
        <span class="keyword">return</span> self
    <span class="keyword">def</span> __next__(self):
        <span class="keyword">if</span> self.indice &gt;= len(self.palavras):
            raise StopIteration
        palavra = self.palavras[self.indice]
        self.indice += 1
        <span class="keyword">return</span> palavra
class Palavras:
    <span class="keyword">def</span> __init__(self, texto):
        self.palavras = texto.split()
    <span class="keyword">def</span> __iter__(self):
        <span class="keyword">return</span> IteradorPalavras(self.palavras)</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 12 · Laços repetidos e aninhados</p>
            <pre class="codeinput">p = Palavras(<span class="string">"Python é legal"</span>)
<span class="keyword">for</span> x <span class="keyword">in</span> p:
    <span class="keyword">for</span> y <span class="keyword">in</span> p:
        print(x, y)</pre>
            <pre class="cdp-out">
Python Python
Python é
Python legal
é Python
é é
é legal
legal Python
legal é
legal legal</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 14 · Gerador com yield</p>
            <pre class="codeinput">class Palavras2:
    <span class="keyword">def</span> __init__(self, texto):
        self.palavras = texto.split()

    <span class="keyword">def</span> __iter__(self):
        <span class="keyword">for</span> palavra <span class="keyword">in</span> self.palavras:
            yield palavra</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 15 · Usando o gerador</p>
            <pre class="codeinput">p = Palavras2(<span class="string">"Python é legal"</span>)
<span class="keyword">for</span> x <span class="keyword">in</span> p:
    <span class="keyword">for</span> y <span class="keyword">in</span> p:
        print(x, y)</pre>
            <pre class="cdp-out">
Python Python
Python é
Python legal
é Python
é é
é legal
legal Python
legal é
legal legal</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 16 · Como o yield pausa a função</p>
            <pre class="codeinput"><span class="keyword">def</span> cont():
    print(<span class="string">"a"</span>)
    yield 1
    print(<span class="string">"b"</span>)
    yield 2
c = cont()
print(next(c))
print(next(c))
next(c)</pre>
            <pre class="cdp-out cdp-err">
a
1
b
2
StopIteration: </pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 17 · Gerador: uso único</p>
            <pre class="codeinput"><span class="keyword">def</span> tres():
    yield 1
    yield 2
    yield 3

g = tres()
print(list(g), list(g))
print(list(tres()), list(tres()))</pre>
            <pre class="cdp-out">
[1, 2, 3] []
[1, 2, 3] [1, 2, 3]</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 18 · Geradores não guardam tudo</p>
            <pre class="codeinput"><span class="keyword">def</span> quadrados(n):
    <span class="keyword">for</span> i <span class="keyword">in</span> range(n):
        yield i * i

print(sum(quadrados(1_000_000)))
print(sum(x * x <span class="keyword">for</span> x <span class="keyword">in</span> range(5)))</pre>
            <pre class="cdp-out">
333332833333500000
30</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 19 · Geradores infinitos</p>
            <pre
          class="codeinput"
        ><span class="keyword">from</span> itertools <span class="keyword">import</span> islice

<span class="keyword">def</span> fibonacci():
    a, b = 0, 1
    <span class="keyword">while</span> <span class="keyword">True</span>:
        yield a
        a, b = b, a + b

print(list(islice(fibonacci(), 10)))</pre>
            <pre class="cdp-out">[0, 1, 1, 2, 3, 5, 8, 13, 21, 34]</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 22 · Lista ligada iterável</p>
            <pre class="codeinput">class No:
    <span class="keyword">def</span> __init__(self, dado, prox=<span class="keyword">None</span>):
        self.dado, self.prox = dado, prox

class ListaLigada:
    <span class="keyword">def</span> __init__(self, itens=()):
        self._head = <span class="keyword">None</span>
        <span class="keyword">for</span> item <span class="keyword">in</span> reversed(list(itens)):
            self._head = No(item, self._head)
    <span class="keyword">def</span> __iter__(self):
        atual = self._head
        <span class="keyword">while</span> atual is <span class="keyword">not</span> <span class="keyword">None</span>:
            yield atual.dado
            atual = atual.prox</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 23 · Tudo funciona com for</p>
            <pre class="codeinput">lista = ListaLigada([3, 1, 2])
<span class="keyword">for</span> x <span class="keyword">in</span> lista:
    print(x)
print(2 <span class="keyword">in</span> lista)
print(list(lista), sum(lista), max(lista))</pre>
            <pre class="cdp-out">
3
1
2
True
[3, 1, 2] 6 3</pre>
          </div>
        </details>
      </div>
    </section>
    <section class="lesson-section" id="topic-16">
      <div class="container">
        <h4>Aula 17 · Ordenar objetos e __call__</h4>
        <p>Comparações, NotImplemented e instâncias invocáveis.</p>
        <p class="cdp-links">
          <a
            href="assets/cdp132/slides/Aula_17_Ordenar_objetos_e_call.html"
            target="_blank"
            rel="noopener"
            >Abrir a apresentação em tela cheia ↗</a
          ><a href="assets/cdp132/codigos/aula_17_ordenar_objetos_e_call.py" download
            >Baixar os códigos da aula (.py)</a
          >
        </p>
        <div class="slides-frame">
          <iframe
            src="assets/cdp132/slides/Aula_17_Ordenar_objetos_e_call.html"
            loading="lazy"
            title="Apresentação da Aula 17"
            allowfullscreen
          ></iframe>
        </div>
        <details class="cdp-codes">
          <summary>Códigos da Aula 17 <span>9 exemplos, com a saída de cada um</span></summary>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 5 · Só o __lt__</p>
            <pre class="codeinput">class Item:
    <span class="keyword">def</span> __init__(self, prioridade):
        self.prioridade = prioridade
    <span class="keyword">def</span> __lt__(self, outro):
        <span class="keyword">return</span> self.prioridade &lt; outro.prioridade
    <span class="keyword">def</span> __repr__(self):
        <span class="keyword">return</span> <span class="string">f"Item({self.prioridade})"</span>

lista = [Item(3), Item(1), Item(2)]
print(sorted(lista))
print(Item(1) &lt;= Item(2))</pre>
            <pre class="cdp-out cdp-err">
[Item(1), Item(2), Item(3)]
TypeError: '&lt;=' not supported between instances of 'Item' and 'Item'</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 7 · Item de prioridade</p>
            <pre
          class="codeinput"
        ><span class="keyword">from</span> functools <span class="keyword">import</span> total_ordering

@total_ordering
class ItemPrioridade:
    <span class="keyword">def</span> __init__(self, prioridade, dado):
        self.prioridade = prioridade
        self.dado = dado
    <span class="keyword">def</span> __eq__(self, outro):
        <span class="keyword">return</span> self.prioridade == outro.prioridade
    <span class="keyword">def</span> __lt__(self, outro):
        <span class="keyword">return</span> self.prioridade &lt; outro.prioridade
    <span class="keyword">def</span> __repr__(self):
        <span class="keyword">return</span> <span class="string">f"Item({self.prioridade}, {self.dado!r})"</span></pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 8 · Ordenando, máximo e mínimo</p>
            <pre
          class="codeinput"
        >itens = [ItemPrioridade(3, <span class="string">"c"</span>), ItemPrioridade(1, <span class="string">"a"</span>),
         ItemPrioridade(2, <span class="string">"b"</span>)]
print(sorted(itens))
print(max(itens), min(itens))
print(ItemPrioridade(1, <span class="string">"x"</span>) &lt;= ItemPrioridade(1, <span class="string">"y"</span>))
print(ItemPrioridade(2, <span class="string">"x"</span>) &gt;= ItemPrioridade(3, <span class="string">"y"</span>))</pre>
            <pre class="cdp-out">
[Item(1, 'a'), Item(2, 'b'), Item(3, 'c')]
Item(3, 'c') Item(1, 'a')
True
False</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 9 · Alternativa: o parâmetro key</p>
            <pre
          class="codeinput"
        >itens = [ItemPrioridade(3, <span class="string">"c"</span>), ItemPrioridade(1, <span class="string">"a"</span>),
         ItemPrioridade(2, <span class="string">"b"</span>)]
print(sorted(itens, key=<span class="keyword">lambda</span> i: i.dado))
print(sorted(itens, key=<span class="keyword">lambda</span> i: -i.prioridade))</pre>
            <pre class="cdp-out">
[Item(1, 'a'), Item(2, 'b'), Item(3, 'c')]
[Item(3, 'c'), Item(2, 'b'), Item(1, 'a')]</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 12 · Comparando com um tipo desconhecido</p>
            <pre
          class="codeinput"
        ><span class="keyword">from</span> functools <span class="keyword">import</span> total_ordering
@total_ordering
class ItemPrioridade:
    <span class="keyword">def</span> __init__(self, prioridade):
        self.prioridade = prioridade
    <span class="keyword">def</span> __eq__(self, outro):
        <span class="keyword">if</span> <span class="keyword">not</span> isinstance(outro, ItemPrioridade):
            <span class="keyword">return</span> NotImplemented
        <span class="keyword">return</span> self.prioridade == outro.prioridade
    <span class="keyword">def</span> __lt__(self, outro):
        <span class="keyword">if</span> <span class="keyword">not</span> isinstance(outro, ItemPrioridade):
            <span class="keyword">return</span> NotImplemented
        <span class="keyword">return</span> self.prioridade &lt; outro.prioridade</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 13 · O resultado final</p>
            <pre class="codeinput">
item = ItemPrioridade(1)
print(item == 5)
print(item != 5)
print(item &lt; 5)</pre>
            <pre class="cdp-out cdp-err">
False
True
TypeError: '&lt;' not supported between instances of 'ItemPrioridade' and 'int'</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 16 · Um objeto que conta</p>
            <pre class="codeinput">class Contador:
    <span class="keyword">def</span> __init__(self):
        self.chamadas = 0
    <span class="keyword">def</span> __call__(self):
        self.chamadas += 1
        <span class="keyword">return</span> self.chamadas

conta = Contador()
print(conta(), conta(), conta())
print(callable(conta), callable(len), callable(5))</pre>
            <pre class="cdp-out">
1 2 3
True True False</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 17 · Polinômio</p>
            <pre
          class="codeinput"
        ><span class="keyword">from</span> itertools <span class="keyword">import</span> zip_longest

class Polinomio:
    <span class="keyword">def</span> __init__(self, coef):
        self.coef = list(coef)
    <span class="keyword">def</span> __call__(self, x):
        <span class="keyword">return</span> sum(c * x ** i <span class="keyword">for</span> i, c <span class="keyword">in</span> enumerate(self.coef))
    <span class="keyword">def</span> __eq__(self, outro):
        <span class="keyword">return</span> self.coef == outro.coef
    <span class="keyword">def</span> __add__(self, outro):
        pares = zip_longest(self.coef, outro.coef, fillvalue=0)
        <span class="keyword">return</span> Polinomio(a + b <span class="keyword">for</span> a, b <span class="keyword">in</span> pares)
    <span class="keyword">def</span> __repr__(self):
        <span class="keyword">return</span> <span class="string">f"Polinomio({self.coef})"</span></pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 18 · Usando o polinômio</p>
            <pre class="codeinput">
p = Polinomio([2, 3, 1])
q = Polinomio([1, 1])
print(p(0), p(2))
print(p + q)
print((p + q)(2) == p(2) + q(2))
print(list(map(p, [0, 1, 2])))</pre>
            <pre class="cdp-out">
2 12
Polinomio([3, 4, 1])
True
[2, 6, 12]</pre>
          </div>
        </details>
      </div>
    </section>
    <section class="lesson-section" id="topic-17">
      <div class="container">
        <h4>Aula 18 · Tabelas hash</h4>
        <p>Dicionários, conjuntos, função hash e objetos hasheáveis.</p>
        <p class="cdp-links">
          <a href="assets/cdp132/slides/Aula_18_Tabelas_hash.html" target="_blank" rel="noopener"
            >Abrir a apresentação em tela cheia ↗</a
          ><a href="assets/cdp132/codigos/aula_18_tabelas_hash.py" download
            >Baixar os códigos da aula (.py)</a
          >
        </p>
        <div class="slides-frame">
          <iframe
            src="assets/cdp132/slides/Aula_18_Tabelas_hash.html"
            loading="lazy"
            title="Apresentação da Aula 18"
            allowfullscreen
          ></iframe>
        </div>
        <details class="cdp-codes">
          <summary>Códigos da Aula 18 <span>19 exemplos, com a saída de cada um</span></summary>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 4 · Buscar um alvo: lista ou conjunto</p>
            <pre class="codeinput"><span class="keyword">import</span> timeit

n = 200_000
lista = list(range(n))
conjunto = set(lista)
t = timeit.timeit
tl = t(<span class="keyword">lambda</span>: (n - 1) <span class="keyword">in</span> lista, number=20) / 20
ts = t(<span class="keyword">lambda</span>: (n - 1) <span class="keyword">in</span> conjunto, number=20000) / 20000
print(<span class="string">"Lista mais de mil vezes mais lenta?"</span>, tl &gt; 1000 * ts)</pre>
            <pre class="cdp-out">Lista mais de mil vezes mais lenta? True</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 6 · Dicionário: chave e valor</p>
            <pre
          class="codeinput"
        >d = {<span class="string">"a"</span>: 1, <span class="string">"b"</span>: 2}
print(<span class="string">"a"</span> <span class="keyword">in</span> d, 1 <span class="keyword">in</span> d, 1 <span class="keyword">in</span> d.values())
d[<span class="string">"c"</span>] = 3
print(list(d))
d[<span class="string">"z"</span>]</pre>
            <pre class="cdp-out cdp-err">
True False True
['a', 'b', 'c']
KeyError: 'z'</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 7 · Conjunto: só chaves</p>
            <pre class="codeinput">
A = {1, 2, 3, 4}
B = {3, 4, 5}
print(A | B, A &amp; B, A - B)
A[0]</pre>
            <pre class="cdp-out cdp-err">
{1, 2, 3, 4, 5} {3, 4} {1, 2}
TypeError: 'set' object is not subscriptable</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 8 · Contador de palavras</p>
            <pre class="codeinput">texto = <span class="string">"a casa a porta a casa"</span>.split()
contagem = {}
<span class="keyword">for</span> palavra <span class="keyword">in</span> texto:
    contagem[palavra] = contagem.get(palavra, 0) + 1
print(contagem)
print(sorted(set(texto)))</pre>
            <pre class="cdp-out">
{'a': 3, 'casa': 2, 'porta': 1}
['a', 'casa', 'porta']</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 12 · Índices com capacidade 8</p>
            <pre
          class="codeinput"
        ><span class="keyword">for</span> k <span class="keyword">in</span> (0, 1, 7, 8, 10, 18, 26):
    print(k, hash(k) % 8)</pre>
            <pre class="cdp-out">
0 0
1 1
7 7
8 0
10 2
18 2
26 2</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 14 · Um conjunto hash por encadeamento</p>
            <pre class="codeinput">class ConjuntoHash:
    <span class="keyword">def</span> __init__(self, capacidade=8):
        self._baldes = [[] <span class="keyword">for</span> _ <span class="keyword">in</span> range(capacidade)]

    <span class="keyword">def</span> _balde(self, x):
        <span class="keyword">return</span> self._baldes[hash(x) % len(self._baldes)]

    <span class="keyword">def</span> adicionar(self, x):
        <span class="keyword">if</span> x <span class="keyword">not</span> <span class="keyword">in</span> self._balde(x):
            self._balde(x).append(x)

    <span class="keyword">def</span> __contains__(self, x):
        <span class="keyword">return</span> x <span class="keyword">in</span> self._balde(x)</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 15 · Usando o ConjuntoHash</p>
            <pre class="codeinput">c = ConjuntoHash()
<span class="keyword">for</span> k <span class="keyword">in</span> (1, 10, 18, 26, 10):
    c.adicionar(k)
print([b <span class="keyword">for</span> b <span class="keyword">in</span> c._baldes <span class="keyword">if</span> b])
print(18 <span class="keyword">in</span> c, 19 <span class="keyword">in</span> c)</pre>
            <pre class="cdp-out">
[[1], [10, 18, 26]]
True False</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 17 · hash() na prática</p>
            <pre
          class="codeinput"
        >print(hash(42), hash(-1), hash(<span class="keyword">True</span>), hash(1.0))
print(hash(1) == hash(1.0) == hash(<span class="keyword">True</span>))
print({1, 1.0, <span class="keyword">True</span>})</pre>
            <pre class="cdp-out">
42 -2 1 1
True
{1}</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 20 · Erros típicos</p>
            <pre
          class="codeinput"
        ><span class="keyword">for</span> objeto <span class="keyword">in</span> ([1], {1: 2}, ([1], 2), (1, 2)):
    try:
        print(hash(objeto) is <span class="keyword">not</span> <span class="keyword">None</span>)
    except TypeError <span class="keyword">as</span> erro:
        print(erro)</pre>
            <pre class="cdp-out">
unhashable type: 'list'
unhashable type: 'dict'
unhashable type: 'list'
True</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 21 · Chave composta: grade esparsa</p>
            <pre class="codeinput">
g = {}
g[(0, 2)] = 5
g[(3, 1)] = 7
print(g.get((0, 2), 0), g.get((1, 1), 0), len(g))</pre>
            <pre class="cdp-out">5 0 2</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 22 · Chave mutável: o risco</p>
            <pre class="codeinput">class Mut:
    <span class="keyword">def</span> __init__(self, x):
        self.x = x
    <span class="keyword">def</span> __eq__(self, o):
        <span class="keyword">return</span> self.x == o.x
    <span class="keyword">def</span> __hash__(self):
        <span class="keyword">return</span> hash(self.x)

m = Mut(1)
S = {m}
m.x = 2
print(m <span class="keyword">in</span> S, Mut(2) <span class="keyword">in</span> S, Mut(1) <span class="keyword">in</span> S, len(S))</pre>
            <pre class="cdp-out">False False False 1</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 23 · Função hash ruim</p>
            <pre class="codeinput"><span class="keyword">import</span> timeit
class Ruim:
    <span class="keyword">def</span> __init__(self, v):
        self.v = v
    <span class="keyword">def</span> __eq__(self, o):
        <span class="keyword">return</span> self.v == o.v
    <span class="keyword">def</span> __hash__(self):
        <span class="keyword">return</span> 1
class Bom(Ruim):
    <span class="keyword">def</span> __hash__(self):
        <span class="keyword">return</span> hash(self.v)
t = timeit.timeit
tr = t(<span class="keyword">lambda</span>: {Ruim(i) <span class="keyword">for</span> i <span class="keyword">in</span> range(1500)}, number=1)
tb = t(<span class="keyword">lambda</span>: {Bom(i) <span class="keyword">for</span> i <span class="keyword">in</span> range(1500)}, number=1)
print(<span class="string">"Hash ruim mais de 10 vezes mais lento?"</span>, tr &gt; 10 * tb)</pre>
            <pre class="cdp-out">Hash ruim mais de 10 vezes mais lento? True</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 24 · Padrão: igualdade por identidade</p>
            <pre class="codeinput">class P0:
    <span class="keyword">def</span> __init__(self, x, y):
        self.x, self.y = x, y

a, b = P0(1, 2), P0(1, 2)
print(a == b, hash(a) == hash(b))
print(len({a, b}))</pre>
            <pre class="cdp-out">
False False
2</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 25 · Definiu __eq__? O hash some</p>
            <pre class="codeinput">class P1:
    <span class="keyword">def</span> __init__(self, x, y):
        self.x, self.y = x, y
    <span class="keyword">def</span> __eq__(self, o):
        <span class="keyword">return</span> (self.x, self.y) == (o.x, o.y)

print(P1.__hash__)
{P1(1, 2)}</pre>
            <pre class="cdp-out cdp-err">
None
TypeError: unhashable type: 'P1'</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 26 · Classe hasheável: o Ponto</p>
            <pre class="codeinput">class Ponto:
    __slots__ = (<span class="string">"_x"</span>, <span class="string">"_y"</span>)
    <span class="keyword">def</span> __init__(self, x, y):
        self._x, self._y = x, y
    @property
    <span class="keyword">def</span> x(self):
        <span class="keyword">return</span> self._x
    <span class="keyword">def</span> __eq__(self, o):
        <span class="keyword">if</span> <span class="keyword">not</span> isinstance(o, Ponto):
            <span class="keyword">return</span> NotImplemented
        <span class="keyword">return</span> (self._x, self._y) == (o._x, o._y)
    <span class="keyword">def</span> __hash__(self):
        <span class="keyword">return</span> hash((self._x, self._y))
    <span class="keyword">def</span> __repr__(self):
        <span class="keyword">return</span> <span class="string">f"Ponto({self._x}, {self._y})"</span></pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 27 · Usando o Ponto como chave</p>
            <pre class="codeinput">p = Ponto(1, 2)
print(Ponto(1, 2) <span class="keyword">in</span> {p})
print(len({p, Ponto(1, 2), Ponto(3, 4)}))
print({p: <span class="string">"origem"</span>}[Ponto(1, 2)])</pre>
            <pre class="cdp-out">
True
2
origem</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 28 · Hash sobre parte dos atributos</p>
            <pre class="codeinput">class Registro:
    <span class="keyword">def</span> __init__(self, matricula, nome):
        self._matricula, self.nome = matricula, nome
    <span class="keyword">def</span> __eq__(self, o):
        <span class="keyword">return</span> self._matricula == o._matricula
    <span class="keyword">def</span> __hash__(self):
        <span class="keyword">return</span> hash(self._matricula)

r1 = Registro(202601, <span class="string">"Ana"</span>)
r2 = Registro(202601, <span class="string">"Ana Silva"</span>)
turma = {r1}
print(r2 <span class="keyword">in</span> turma, len(turma | {r2}))</pre>
            <pre class="cdp-out">True 1</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 29 · Atalho: dataclass(frozen=True)</p>
            <pre
          class="codeinput"
        ><span class="keyword">from</span> dataclasses <span class="keyword">import</span> dataclass

@dataclass(frozen=<span class="keyword">True</span>)
class Q:
    x: int
    y: int

q = Q(1, 2)
print(q, hash(q) == hash(Q(1, 2)), len({q, Q(1, 2)}))
q.x = 5</pre>
            <pre class="cdp-out cdp-err">
Q(x=1, y=2) True 1
FrozenInstanceError: cannot assign to field 'x'</pre>
          </div>
          <div class="cdp-cell">
            <p class="cdp-cell-title">Slide 31 · O objeto também é um dicionário</p>
            <pre class="codeinput">class P:
    <span class="keyword">def</span> __init__(self, x, y):
        self.x, self.y = x, y

a = P(1, 2)
print(a.__dict__)
print(a.__dict__[<span class="string">"x"</span>], a.x)</pre>
            <pre class="cdp-out">
{'x': 1, 'y': 2}
1 1</pre>
          </div>
        </details>
      </div>
    </section>
  `,
};
