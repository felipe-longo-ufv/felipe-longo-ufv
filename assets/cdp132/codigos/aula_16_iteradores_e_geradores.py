"""CDP 132 · Programação e Estrutura de Dados I
Aula 16 · Iteradores e geradores

Os códigos dos slides desta aula, na ordem em que aparecem.
Para executar: python aula_16_iteradores_e_geradores.py
"""


# --------------------------------------------------------------
# Slide 5 · O for, passo a passo
# --------------------------------------------------------------
# Este exemplo termina em erro de propósito (StopIteration).
try:
    lista = ["a", "b", "c"]
    it = iter(lista)
    print(next(it))
    print(next(it))
    print(next(it))
    print(next(it))
except Exception as erro:
    print(f"{type(erro).__name__}: {erro}")

# --------------------------------------------------------------
# Slide 6 · O for escrito à mão
# --------------------------------------------------------------
lista = ["a", "b", "c"]
it = iter(lista)
while True:
    try:
        item = next(it)
    except StopIteration:
        break
    print(item)

# --------------------------------------------------------------
# Slide 8 · Um iterador na própria classe
# --------------------------------------------------------------
class Contador:
    def __init__(self, inicio, fim):
        self.atual = inicio
        self.fim = fim
    def __iter__(self):
        return self
    def __next__(self):
        if self.atual > self.fim:
            raise StopIteration
        valor = self.atual
        self.atual += 1
        return valor

# --------------------------------------------------------------
# Slide 9 · Usando o Contador
# --------------------------------------------------------------
c = Contador(1, 3)
for n in c:
    print(n)
print("segunda vez:")
for n in c:
    print(n)

# --------------------------------------------------------------
# Slide 11 · Iterável e iterador separados
# --------------------------------------------------------------
class IteradorPalavras:
    def __init__(self, palavras):
        self.palavras = palavras
        self.indice = 0
    def __iter__(self):
        return self
    def __next__(self):
        if self.indice >= len(self.palavras):
            raise StopIteration
        palavra = self.palavras[self.indice]
        self.indice += 1
        return palavra
class Palavras:
    def __init__(self, texto):
        self.palavras = texto.split()
    def __iter__(self):
        return IteradorPalavras(self.palavras)

# --------------------------------------------------------------
# Slide 12 · Laços repetidos e aninhados
# --------------------------------------------------------------
p = Palavras("Python é legal")
for x in p:
    for y in p:
        print(x, y)

# --------------------------------------------------------------
# Slide 14 · Gerador com yield
# --------------------------------------------------------------
class Palavras2:
    def __init__(self, texto):
        self.palavras = texto.split()

    def __iter__(self):
        for palavra in self.palavras:
            yield palavra

# --------------------------------------------------------------
# Slide 15 · Usando o gerador
# --------------------------------------------------------------
p = Palavras2("Python é legal")
for x in p:
    for y in p:
        print(x, y)

# --------------------------------------------------------------
# Slide 16 · Como o yield pausa a função
# --------------------------------------------------------------
# Este exemplo termina em erro de propósito (StopIteration).
try:
    def cont():
        print("a")
        yield 1
        print("b")
        yield 2
    c = cont()
    print(next(c))
    print(next(c))
    next(c)
except Exception as erro:
    print(f"{type(erro).__name__}: {erro}")

# --------------------------------------------------------------
# Slide 17 · Gerador: uso único
# --------------------------------------------------------------
def tres():
    yield 1
    yield 2
    yield 3

g = tres()
print(list(g), list(g))
print(list(tres()), list(tres()))

# --------------------------------------------------------------
# Slide 18 · Geradores não guardam tudo
# --------------------------------------------------------------
def quadrados(n):
    for i in range(n):
        yield i * i

print(sum(quadrados(1_000_000)))
print(sum(x * x for x in range(5)))

# --------------------------------------------------------------
# Slide 19 · Geradores infinitos
# --------------------------------------------------------------
from itertools import islice

def fibonacci():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b

print(list(islice(fibonacci(), 10)))

# --------------------------------------------------------------
# Slide 22 · Lista ligada iterável
# --------------------------------------------------------------
class No:
    def __init__(self, dado, prox=None):
        self.dado, self.prox = dado, prox

class ListaLigada:
    def __init__(self, itens=()):
        self._head = None
        for item in reversed(list(itens)):
            self._head = No(item, self._head)
    def __iter__(self):
        atual = self._head
        while atual is not None:
            yield atual.dado
            atual = atual.prox

# --------------------------------------------------------------
# Slide 23 · Tudo funciona com for
# --------------------------------------------------------------
lista = ListaLigada([3, 1, 2])
for x in lista:
    print(x)
print(2 in lista)
print(list(lista), sum(lista), max(lista))
