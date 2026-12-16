"""CDP 132 · Programação e Estrutura de Dados I
Aula 11 · Encapsulamento e propriedades

Os códigos dos slides desta aula, na ordem em que aparecem.
Para executar: python aula_11_encapsulamento_e_propriedades.py
"""


# --------------------------------------------------------------
# Slide 5 · A convenção _atributo
# --------------------------------------------------------------
class Conta:
    def __init__(self, saldo):
        self._saldo = saldo

    def saldo(self):
        return self._saldo

c = Conta(100)
print(c.saldo())
print(c._saldo)

# --------------------------------------------------------------
# Slide 8 · Estilo getter e setter
# --------------------------------------------------------------
class Vetor:
    def __init__(self):
        self._tamanho = 0

    def get_tamanho(self):
        return self._tamanho

    def set_tamanho(self, valor):
        self._tamanho = valor

v = Vetor()
v.set_tamanho(v.get_tamanho() + 1)
print(v.get_tamanho())

# --------------------------------------------------------------
# Slide 10 · Leitura, escrita e validação
# --------------------------------------------------------------
class Temperatura:
    def __init__(self, celsius):
        self.celsius = celsius

    @property
    def celsius(self):
        return self._celsius

    @celsius.setter
    def celsius(self, valor):
        if valor < -273.15:
            raise ValueError("abaixo do zero absoluto")
        self._celsius = valor

    @property
    def fahrenheit(self):
        return self._celsius * 9 / 5 + 32

# --------------------------------------------------------------
# Slide 11 · Usando a propriedade
# --------------------------------------------------------------
t = Temperatura(25)
print(t.celsius, t.fahrenheit)
t.celsius = 100
print(t.celsius, t.fahrenheit)

# --------------------------------------------------------------
# Slide 12 · Valor inválido
# --------------------------------------------------------------
# Este exemplo termina em erro de propósito (ValueError).
try:
    t = Temperatura(25)
    t.celsius = -300
except Exception as erro:
    print(f"{type(erro).__name__}: {erro}")

# --------------------------------------------------------------
# Slide 13 · Somente leitura
# --------------------------------------------------------------
# Este exemplo termina em erro de propósito (AttributeError).
try:
    t = Temperatura(25)
    t.fahrenheit = 100
except Exception as erro:
    print(f"{type(erro).__name__}: {erro}")

# --------------------------------------------------------------
# Slide 14 · Array dinâmico
# --------------------------------------------------------------
class DynamicArray:
    def __init__(self, capacidade=1):
        self._capacidade, self.tamanho = capacidade, 0
        self._itens = [None] * capacidade
    @property
    def capacidade(self):
        return self._capacidade
    @capacidade.setter
    def capacidade(self, nova):
        if nova < self.tamanho:
            raise ValueError("menor que o tamanho atual")
        self._itens += [None] * (nova - self._capacidade)
        self._capacidade = nova
    def append(self, item):
        if self.tamanho == self._capacidade:
            self.capacidade = 2 * self._capacidade
        self._itens[self.tamanho] = item
        self.tamanho += 1

# --------------------------------------------------------------
# Slide 15 · Crescendo sozinho
# --------------------------------------------------------------
d = DynamicArray(2)
for item in (10, 20, 30, 40, 50):
    d.append(item)
    print(d.tamanho, d.capacidade)

# --------------------------------------------------------------
# Slide 16 · Capacidade inválida
# --------------------------------------------------------------
# Este exemplo termina em erro de propósito (ValueError).
try:
    d = DynamicArray(4)
    d.append(1)
    d.append(2)
    d.append(3)
    d.capacidade = 2
except Exception as erro:
    print(f"{type(erro).__name__}: {erro}")

# --------------------------------------------------------------
# Slide 20 · Fail-fast: checagem na primeira linha
# --------------------------------------------------------------
# Este exemplo termina em erro de propósito (IndexError).
try:
    class Pilha:
        def __init__(self, itens):
            self._itens = list(itens)
        def desempilhar(self):
            if not self._itens:
                raise IndexError("desempilhar de pilha vazia")
            return self._itens.pop()
    p = Pilha([1])
    print(p.desempilhar())
    p.desempilhar()
except Exception as erro:
    print(f"{type(erro).__name__}: {erro}")

# --------------------------------------------------------------
# Slide 23 · __dict__ e __slots__
# --------------------------------------------------------------
class N1:
    def __init__(self, d, n=None):
        self.data, self.next = d, n

class N2:
    __slots__ = ("data", "next")
    def __init__(self, d, n=None):
        self.data, self.next = d, n

print(N1(1).__dict__)
print(hasattr(N2(1), "__dict__"))

# --------------------------------------------------------------
# Slide 24 · O preço do __slots__
# --------------------------------------------------------------
# Este exemplo termina em erro de propósito (AttributeError).
try:
    class N2:
        __slots__ = ("data", "next")
        def __init__(self, d, n=None):
            self.data, self.next = d, n

    n = N2(1)
    n.next = None
    n.extra = 5
except Exception as erro:
    print(f"{type(erro).__name__}: {erro}")

# --------------------------------------------------------------
# Slide 25 · Medindo a economia
# --------------------------------------------------------------
import tracemalloc
class N1:
    def __init__(self, d, n=None):
        self.data, self.next = d, n
class N2:
    __slots__ = ("data", "next")
    def __init__(self, d, n=None):
        self.data, self.next = d, n
uso = {}
for C in (N1, N2):
    tracemalloc.start()
    nos = [C(i) for i in range(100000)]
    uso[C.__name__] = tracemalloc.get_traced_memory()[0]
    tracemalloc.stop()
print("N2 usa menos memória?", uso["N2"] < uso["N1"])
