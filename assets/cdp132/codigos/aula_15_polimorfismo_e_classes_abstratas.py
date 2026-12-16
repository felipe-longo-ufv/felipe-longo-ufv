"""CDP 132 · Programação e Estrutura de Dados I
Aula 15 · Polimorfismo e classes abstratas

Os códigos dos slides desta aula, na ordem em que aparecem.
Para executar: python aula_15_polimorfismo_e_classes_abstratas.py
"""


# --------------------------------------------------------------
# Slide 5 · Formas geométricas
# --------------------------------------------------------------
import math

class Retangulo:
    def __init__(self, base, altura):
        self.base, self.altura = base, altura
    def area(self):
        return self.base * self.altura

class Circulo:
    def __init__(self, raio):
        self.raio = raio
    def area(self):
        return math.pi * self.raio ** 2

# --------------------------------------------------------------
# Slide 6 · Um código para todas
# --------------------------------------------------------------
formas = [Retangulo(3, 4), Circulo(1), Retangulo(2, 5)]
for forma in formas:
    print(type(forma).__name__, round(forma.area(), 2))
total = sum(f.area() for f in formas)
print(round(total, 2))

# --------------------------------------------------------------
# Slide 7 · Duck typing
# --------------------------------------------------------------
class Pato:
    def falar(self):
        return "Quack"

class Robo:
    def falar(self):
        return "Bip bop"

for ser in [Pato(), Robo()]:
    print(ser.falar())

# --------------------------------------------------------------
# Slide 8 · Polimorfismo nos tipos nativos
# --------------------------------------------------------------
class Fila:
    def __init__(self, itens):
        self._itens = list(itens)
    def __len__(self):
        return len(self._itens)

for objeto in ["texto", [1, 2, 3], {"a": 1}, Fila("ab")]:
    print(len(objeto))

# --------------------------------------------------------------
# Slide 11 · Herança indevida
# --------------------------------------------------------------
class PilhaErrada(list):
    def empilhar(self, item):
        self.append(item)

p = PilhaErrada()
p.empilhar(10)
p.empilhar(20)
p.insert(0, 999)
print(p)

# --------------------------------------------------------------
# Slide 12 · Composição
# --------------------------------------------------------------
class PilhaSegura:
    def __init__(self):
        self._dados = []
    def empilhar(self, item):
        self._dados.append(item)
    def desempilhar(self):
        if not self._dados:
            raise IndexError("pilha vazia")
        return self._dados.pop()
    def __len__(self):
        return len(self._dados)

ps = PilhaSegura()
ps.empilhar(1)
print(hasattr(ps, "insert"), len(ps))

# --------------------------------------------------------------
# Slide 15 · O problema do pass
# --------------------------------------------------------------
# Este exemplo termina em erro de propósito (TypeError).
try:
    class Colecao:
        def __len__(self):
            pass
        def inserir_fim(self, item):
            pass

    c = Colecao()
    len(c)
except Exception as erro:
    print(f"{type(erro).__name__}: {erro}")

# --------------------------------------------------------------
# Slide 17 · O contrato de uma coleção linear
# --------------------------------------------------------------
from abc import ABC, abstractmethod

class ColecaoLinear(ABC):
    @abstractmethod
    def __len__(self):
        """Toda coleção informa seu tamanho."""

    @abstractmethod
    def inserir_fim(self, item):
        """Toda coleção sabe inserir ao final."""

    def esta_vazia(self):
        return len(self) == 0

# --------------------------------------------------------------
# Slide 18 · Não se instancia a abstrata
# --------------------------------------------------------------
# Este exemplo termina em erro de propósito (TypeError).
try:
    ColecaoLinear()
except Exception as erro:
    print(f"{type(erro).__name__}: {erro}")

# --------------------------------------------------------------
# Slide 19 · Subclasse incompleta
# --------------------------------------------------------------
# Este exemplo termina em erro de propósito (TypeError).
try:
    class Incompleta(ColecaoLinear):
        def __len__(self):
            return 0

    Incompleta()
except Exception as erro:
    print(f"{type(erro).__name__}: {erro}")

# --------------------------------------------------------------
# Slide 20 · Implementação sobre lista
# --------------------------------------------------------------
class ListaArray(ColecaoLinear):
    def __init__(self):
        self._itens = []

    def __len__(self):
        return len(self._itens)

    def inserir_fim(self, item):
        self._itens.append(item)

# --------------------------------------------------------------
# Slide 21 · Implementação sobre nós
# --------------------------------------------------------------
class No:
    def __init__(self, dado):
        self.dado, self.prox = dado, None

class ListaNos(ColecaoLinear):
    def __init__(self):
        self._head = self._tail = None
        self._n = 0
    def __len__(self):
        return self._n
    def inserir_fim(self, item):
        novo = No(item)
        if self._head is None:
            self._head = novo
        else:
            self._tail.prox = novo
        self._tail = novo
        self._n += 1

# --------------------------------------------------------------
# Slide 22 · Polimorfismo com o contrato
# --------------------------------------------------------------
def preencher(colecao, itens):
    for item in itens:
        colecao.inserir_fim(item)
    return len(colecao)

for classe in (ListaArray, ListaNos):
    c = classe()
    print(c.esta_vazia(), preencher(c, "abc"), c.esta_vazia())
