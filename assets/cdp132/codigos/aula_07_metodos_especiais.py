"""CDP 132 · Programação e Estrutura de Dados I
Aula 07 · Métodos especiais

Os códigos dos slides desta aula, na ordem em que aparecem.
Para executar: python aula_07_metodos_especiais.py
"""


# --------------------------------------------------------------
# Slide 6 · Construtor e destrutor
# --------------------------------------------------------------
class Pessoa:
    def __init__(self, nome, idade):
        self.nome = nome
        self.idade = idade
        print(f"Pessoa criada: {nome}")

    def __del__(self):
        print(f"Objeto {self.nome} foi removido.")

p = Pessoa("Ana", 25)
del p

# --------------------------------------------------------------
# Slide 8 · O problema da lista de objetos
# --------------------------------------------------------------
class Pessoa:
    def __init__(self, nome):
        self.nome = nome

    def __str__(self):
        return self.nome

p1, p2 = Pessoa("Ana"), Pessoa("Pedro")
print(p1, p2)
print([p1, p2])

# --------------------------------------------------------------
# Slide 9 · A solução: __repr__
# --------------------------------------------------------------
class Pessoa:
    def __init__(self, nome):
        self.nome = nome

    def __str__(self):
        return "Nome: " + self.nome

    def __repr__(self):
        return self.nome

p1, p2 = Pessoa("Ana"), Pessoa("Pedro")
print(p1, p2)
print([p1, p2])

# --------------------------------------------------------------
# Slide 11 · Um nó encadeado
# --------------------------------------------------------------
class Node:
    def __init__(self, data, next=None):
        self.data = data
        self.next = next

    def __repr__(self):
        return f"Node({self.data!r}, {self.next!r})"

    def __str__(self):
        if self.next is None:
            return f"[{self.data}] -> None"
        return f"[{self.data}] -> {self.next}"

# --------------------------------------------------------------
# Slide 12 · Nós encadeados em ação
# --------------------------------------------------------------
n = Node(1, Node(2, Node(3)))
print(n)
print(repr(n))
print([n.next])

# --------------------------------------------------------------
# Slide 15 · Array com verificação de limites
# --------------------------------------------------------------
class Array:
    def __init__(self, capacity, fill_value=None):
        if capacity <= 0:
            raise ValueError("capacidade deve ser positiva")
        self._items = [fill_value] * capacity
    def __len__(self):
        return len(self._items)
    def __getitem__(self, i):
        if not 0 <= i < len(self._items):
            raise IndexError(f"índice inválido: {i}")
        return self._items[i]
    def __setitem__(self, i, v):
        if not 0 <= i < len(self._items):
            raise IndexError(f"índice inválido: {i}")
        self._items[i] = v

# --------------------------------------------------------------
# Slide 16 · Usando o Array
# --------------------------------------------------------------
a = Array(4, 0)
a[0] = 7
a[2] = 9
print(len(a), a[2])
print([x for x in a])

# --------------------------------------------------------------
# Slide 17 · Índice fora dos limites
# --------------------------------------------------------------
# Este exemplo termina em erro de propósito (IndexError).
try:
    a = Array(4, 0)
    a[-1]
except Exception as erro:
    print(f"{type(erro).__name__}: {erro}")

# --------------------------------------------------------------
# Slide 18 · Capacidade inválida
# --------------------------------------------------------------
# Este exemplo termina em erro de propósito (ValueError).
try:
    a = Array(0)
except Exception as erro:
    print(f"{type(erro).__name__}: {erro}")

# --------------------------------------------------------------
# Slide 20 · in com busca linear
# --------------------------------------------------------------
class Caixa:
    def __init__(self, itens):
        self._items = list(itens)

    def __contains__(self, alvo):
        for item in self._items:
            if item == alvo:
                return True
        return False

c = Caixa([7, 0, 9, 0])
print(7 in c, 5 in c)

# --------------------------------------------------------------
# Slide 21 · in com busca binária
# --------------------------------------------------------------
class Ordenada:
    def __init__(self, itens):
        self._items = sorted(itens)
    def __contains__(self, alvo):
        lo, hi = 0, len(self._items) - 1
        while lo <= hi:
            meio = (lo + hi) // 2
            if self._items[meio] == alvo:
                return True
            if self._items[meio] < alvo:
                lo = meio + 1
            else:
                hi = meio - 1
        return False

print(7 in Ordenada([9, 7, 0]))

# --------------------------------------------------------------
# Slide 25 · Somando e comparando
# --------------------------------------------------------------
class Ponto:
    def __init__(self, x, y):
        self.x, self.y = x, y

    def __add__(self, outro):
        return Ponto(self.x + outro.x, self.y + outro.y)

    def __eq__(self, outro):
        return self.x == outro.x and self.y == outro.y

p1 = Ponto(2, 3)
p2 = Ponto(2, 3)
p3 = p1 + p2
print(p1 == p2, p1 is p2)
print(p3.x, p3.y)
