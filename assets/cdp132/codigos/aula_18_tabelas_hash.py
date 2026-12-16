"""CDP 132 · Programação e Estrutura de Dados I
Aula 18 · Tabelas hash

Os códigos dos slides desta aula, na ordem em que aparecem.
Para executar: python aula_18_tabelas_hash.py
"""


# --------------------------------------------------------------
# Slide 4 · Buscar um alvo: lista ou conjunto
# --------------------------------------------------------------
import timeit

n = 200_000
lista = list(range(n))
conjunto = set(lista)
t = timeit.timeit
tl = t(lambda: (n - 1) in lista, number=20) / 20
ts = t(lambda: (n - 1) in conjunto, number=20000) / 20000
print("Lista mais de mil vezes mais lenta?", tl > 1000 * ts)

# --------------------------------------------------------------
# Slide 6 · Dicionário: chave e valor
# --------------------------------------------------------------
# Este exemplo termina em erro de propósito (KeyError).
try:
    d = {"a": 1, "b": 2}
    print("a" in d, 1 in d, 1 in d.values())
    d["c"] = 3
    print(list(d))
    d["z"]
except Exception as erro:
    print(f"{type(erro).__name__}: {erro}")

# --------------------------------------------------------------
# Slide 7 · Conjunto: só chaves
# --------------------------------------------------------------
# Este exemplo termina em erro de propósito (TypeError).
try:
    A = {1, 2, 3, 4}
    B = {3, 4, 5}
    print(A | B, A & B, A - B)
    A[0]
except Exception as erro:
    print(f"{type(erro).__name__}: {erro}")

# --------------------------------------------------------------
# Slide 8 · Contador de palavras
# --------------------------------------------------------------
texto = "a casa a porta a casa".split()
contagem = {}
for palavra in texto:
    contagem[palavra] = contagem.get(palavra, 0) + 1
print(contagem)
print(sorted(set(texto)))

# --------------------------------------------------------------
# Slide 12 · Índices com capacidade 8
# --------------------------------------------------------------
for k in (0, 1, 7, 8, 10, 18, 26):
    print(k, hash(k) % 8)

# --------------------------------------------------------------
# Slide 14 · Um conjunto hash por encadeamento
# --------------------------------------------------------------
class ConjuntoHash:
    def __init__(self, capacidade=8):
        self._baldes = [[] for _ in range(capacidade)]

    def _balde(self, x):
        return self._baldes[hash(x) % len(self._baldes)]

    def adicionar(self, x):
        if x not in self._balde(x):
            self._balde(x).append(x)

    def __contains__(self, x):
        return x in self._balde(x)

# --------------------------------------------------------------
# Slide 15 · Usando o ConjuntoHash
# --------------------------------------------------------------
c = ConjuntoHash()
for k in (1, 10, 18, 26, 10):
    c.adicionar(k)
print([b for b in c._baldes if b])
print(18 in c, 19 in c)

# --------------------------------------------------------------
# Slide 17 · hash() na prática
# --------------------------------------------------------------
print(hash(42), hash(-1), hash(True), hash(1.0))
print(hash(1) == hash(1.0) == hash(True))
print({1, 1.0, True})

# --------------------------------------------------------------
# Slide 20 · Erros típicos
# --------------------------------------------------------------
for objeto in ([1], {1: 2}, ([1], 2), (1, 2)):
    try:
        print(hash(objeto) is not None)
    except TypeError as erro:
        print(erro)

# --------------------------------------------------------------
# Slide 21 · Chave composta: grade esparsa
# --------------------------------------------------------------
g = {}
g[(0, 2)] = 5
g[(3, 1)] = 7
print(g.get((0, 2), 0), g.get((1, 1), 0), len(g))

# --------------------------------------------------------------
# Slide 22 · Chave mutável: o risco
# --------------------------------------------------------------
class Mut:
    def __init__(self, x):
        self.x = x
    def __eq__(self, o):
        return self.x == o.x
    def __hash__(self):
        return hash(self.x)

m = Mut(1)
S = {m}
m.x = 2
print(m in S, Mut(2) in S, Mut(1) in S, len(S))

# --------------------------------------------------------------
# Slide 23 · Função hash ruim
# --------------------------------------------------------------
import timeit
class Ruim:
    def __init__(self, v):
        self.v = v
    def __eq__(self, o):
        return self.v == o.v
    def __hash__(self):
        return 1
class Bom(Ruim):
    def __hash__(self):
        return hash(self.v)
t = timeit.timeit
tr = t(lambda: {Ruim(i) for i in range(1500)}, number=1)
tb = t(lambda: {Bom(i) for i in range(1500)}, number=1)
print("Hash ruim mais de 10 vezes mais lento?", tr > 10 * tb)

# --------------------------------------------------------------
# Slide 24 · Padrão: igualdade por identidade
# --------------------------------------------------------------
class P0:
    def __init__(self, x, y):
        self.x, self.y = x, y

a, b = P0(1, 2), P0(1, 2)
print(a == b, hash(a) == hash(b))
print(len({a, b}))

# --------------------------------------------------------------
# Slide 25 · Definiu __eq__? O hash some
# --------------------------------------------------------------
# Este exemplo termina em erro de propósito (TypeError).
try:
    class P1:
        def __init__(self, x, y):
            self.x, self.y = x, y
        def __eq__(self, o):
            return (self.x, self.y) == (o.x, o.y)

    print(P1.__hash__)
    {P1(1, 2)}
except Exception as erro:
    print(f"{type(erro).__name__}: {erro}")

# --------------------------------------------------------------
# Slide 26 · Classe hasheável: o Ponto
# --------------------------------------------------------------
class Ponto:
    __slots__ = ("_x", "_y")
    def __init__(self, x, y):
        self._x, self._y = x, y
    @property
    def x(self):
        return self._x
    def __eq__(self, o):
        if not isinstance(o, Ponto):
            return NotImplemented
        return (self._x, self._y) == (o._x, o._y)
    def __hash__(self):
        return hash((self._x, self._y))
    def __repr__(self):
        return f"Ponto({self._x}, {self._y})"

# --------------------------------------------------------------
# Slide 27 · Usando o Ponto como chave
# --------------------------------------------------------------
p = Ponto(1, 2)
print(Ponto(1, 2) in {p})
print(len({p, Ponto(1, 2), Ponto(3, 4)}))
print({p: "origem"}[Ponto(1, 2)])

# --------------------------------------------------------------
# Slide 28 · Hash sobre parte dos atributos
# --------------------------------------------------------------
class Registro:
    def __init__(self, matricula, nome):
        self._matricula, self.nome = matricula, nome
    def __eq__(self, o):
        return self._matricula == o._matricula
    def __hash__(self):
        return hash(self._matricula)

r1 = Registro(202601, "Ana")
r2 = Registro(202601, "Ana Silva")
turma = {r1}
print(r2 in turma, len(turma | {r2}))

# --------------------------------------------------------------
# Slide 29 · Atalho: dataclass(frozen=True)
# --------------------------------------------------------------
# Este exemplo termina em erro de propósito (FrozenInstanceError).
try:
    from dataclasses import dataclass

    @dataclass(frozen=True)
    class Q:
        x: int
        y: int

    q = Q(1, 2)
    print(q, hash(q) == hash(Q(1, 2)), len({q, Q(1, 2)}))
    q.x = 5
except Exception as erro:
    print(f"{type(erro).__name__}: {erro}")

# --------------------------------------------------------------
# Slide 31 · O objeto também é um dicionário
# --------------------------------------------------------------
class P:
    def __init__(self, x, y):
        self.x, self.y = x, y

a = P(1, 2)
print(a.__dict__)
print(a.__dict__["x"], a.x)
