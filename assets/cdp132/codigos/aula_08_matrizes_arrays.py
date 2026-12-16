"""CDP 132 · Programação e Estrutura de Dados I
Aula 08 · Matrizes (arrays)

Os códigos dos slides desta aula, na ordem em que aparecem.
Para executar: python aula_08_matrizes_arrays.py
"""


# --------------------------------------------------------------
# Slide 6 · A classe Array
# --------------------------------------------------------------
class Array(object):
    def __init__(self, capacity, fillValue=None):
        self.items = list()
        for count in range(capacity):
            self.items.append(fillValue)
    def __len__(self):
        return len(self.items)
    def __str__(self):
        return str(self.items)
    def __iter__(self):
        return iter(self.items)
    def __getitem__(self, index):
        return self.items[index]
    def __setitem__(self, index, newItem):
        self.items[index] = newItem

# --------------------------------------------------------------
# Slide 7 · Usando o Array
# --------------------------------------------------------------
a = Array(5)
print(a, len(a))
a[0] = "D1"
a[4] = "D5"
print(a)
for item in a:
    print(item, end=" ")

# --------------------------------------------------------------
# Slide 8 · O array não cresce
# --------------------------------------------------------------
# Este exemplo termina em erro de propósito (IndexError).
try:
    a = Array(3)
    a[3] = "novo"
except Exception as erro:
    print(f"{type(erro).__name__}: {erro}")

# --------------------------------------------------------------
# Slide 13 · O cálculo na prática
# --------------------------------------------------------------
base = 0b10011101
indice = 2
endereco = base + indice
print(format(base, "08b"), "+", format(indice, "08b"))
print("=", format(endereco, "08b"))

# --------------------------------------------------------------
# Slide 18 · Os dois tamanhos em código
# --------------------------------------------------------------
capacidade = 5
tamanho_logico = 0
a = Array(capacidade)
for item in ("D1", "D2", "D3"):
    a[tamanho_logico] = item
    tamanho_logico += 1
print(a, tamanho_logico, len(a))

# --------------------------------------------------------------
# Slide 19 · Aumentando o tamanho
# --------------------------------------------------------------
def aumentar(array):
    novo = Array(len(array) + 1)
    for i in range(len(array)):
        novo[i] = array[i]
    return novo

a = Array(3)
a[0], a[1], a[2] = "A", "B", "C"
a = aumentar(a)
print(a, len(a))

# --------------------------------------------------------------
# Slide 20 · Quanto custa crescer?
# --------------------------------------------------------------
def copias(n, dobrando):
    capacidade, total = 1, 0
    for tamanho in range(n):
        if tamanho == capacidade:
            total += capacidade
            if dobrando:
                capacidade = capacidade * 2
            else:
                capacidade = capacidade + 1
    return total

print(copias(1000, False), copias(1000, True))

# --------------------------------------------------------------
# Slide 21 · Diminuindo o tamanho
# --------------------------------------------------------------
def diminuir(array, tamanho_logico):
    novo = Array(tamanho_logico)
    for i in range(tamanho_logico):
        novo[i] = array[i]
    return novo

b = Array(5)
for i in range(3):
    b[i] = i * 10
b = diminuir(b, 3)
print(b, len(b))

# --------------------------------------------------------------
# Slide 25 · O código de inserir
# --------------------------------------------------------------
def inserir(a, n, pos, item):
    if n == len(a):
        a = aumentar(a)
    for i in range(n, pos, -1):
        a[i] = a[i - 1]
        print(a)
    a[pos] = item
    print(a)
    return a, n + 1
a = Array(5)
a[0], a[1], a[2], a[3] = "D1", "D2", "D3", "D4"
a, n = inserir(a, 4, 1, "D5")

# --------------------------------------------------------------
# Slide 28 · O código de remover
# --------------------------------------------------------------
def remover(a, n, pos):
    for i in range(pos, n - 1):
        a[i] = a[i + 1]
        print(a)
    return n - 1

a = Array(5)
for i in range(5):
    a[i] = "D" + str(i + 1)
n = remover(a, 5, 1)
print(n, list(a)[:n])
