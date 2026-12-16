"""CDP 132 · Programação e Estrutura de Dados I
Aula 01 · Visão geral de coleções

Os códigos dos slides desta aula, na ordem em que aparecem.
Para executar: python aula_01_visao_geral_de_colecoes.py
"""


# --------------------------------------------------------------
# Slide 7 · Coleção heterogênea
# --------------------------------------------------------------
itens = [10, "Ana", 3.5, True, [1, 2]]
for item in itens:
    print(type(item).__name__, item)

# --------------------------------------------------------------
# Slide 9 · Dinâmica ou estática
# --------------------------------------------------------------
# Este exemplo termina em erro de propósito (AttributeError).
try:
    lista = [1, 2, 3]
    lista.append(4)
    print(lista)

    tupla = (1, 2, 3)
    tupla.append(4)
except Exception as erro:
    print(f"{type(erro).__name__}: {erro}")

# --------------------------------------------------------------
# Slide 16 · Conjunto não tem índice
# --------------------------------------------------------------
# Este exemplo termina em erro de propósito (TypeError).
try:
    conjunto = {"D1", "D2", "D3"}
    print("D2" in conjunto)
    print(conjunto[0])
except Exception as erro:
    print(f"{type(erro).__name__}: {erro}")

# --------------------------------------------------------------
# Slide 18 · Ordenada por valor
# --------------------------------------------------------------
conjunto = {30, 10, 20}
print(sorted(conjunto))
print(sorted(["Pedro", "Ana", "Bia"]))

# --------------------------------------------------------------
# Slide 21 · len, in e for
# --------------------------------------------------------------
D = ["D1", "D2", "D3"]
print(len(D))
print("D2" in D)
for item in D:
    print(item)

# --------------------------------------------------------------
# Slide 22 · Convertendo em texto
# --------------------------------------------------------------
D = ["D1", "D2", "D3"]
texto = str(D)
print(texto)
print(type(texto).__name__, len(texto))

# --------------------------------------------------------------
# Slide 23 · Comparando com ==
# --------------------------------------------------------------
print([1, 2, 3] == [1, 2, 3])
print([1, 2, 3] == [3, 2, 1])
print({1, 2, 3} == {3, 2, 1})

# --------------------------------------------------------------
# Slide 24 · Concatenando
# --------------------------------------------------------------
print([1, 2] + [3, 4])
print((1, 2) + (3,))
print("Py" + "thon")
print({1, 2} | {2, 3})

# --------------------------------------------------------------
# Slide 25 · Alterando uma lista
# --------------------------------------------------------------
D = ["D1", "D2", "D3"]
D.insert(1, "D9")
print(D)
D.remove("D1")
print(D)
D[0] = "D7"
print(D, D[1])

# --------------------------------------------------------------
# Slide 26 · Convertendo entre tipos
# --------------------------------------------------------------
lista = [3, 1, 3, 2]
print(tuple(lista))
print(set(lista))
print(list(range(4)))
print(list("abc"))

# --------------------------------------------------------------
# Slide 27 · Criando um dicionário
# --------------------------------------------------------------
# Este exemplo termina em erro de propósito (ValueError).
try:
    pares = [("D1", 10), ("D2", 20)]
    d = dict(pares)
    print(d)
    print(dict([("D1", 10, 5)]))
except Exception as erro:
    print(f"{type(erro).__name__}: {erro}")

# --------------------------------------------------------------
# Slide 29 · Clonando uma lista
# --------------------------------------------------------------
lista1 = [1, 2, 3]
lista2 = list(lista1)
print(lista1 == lista2)
print(lista1 is lista2)
lista2.append(4)
print(lista1, lista2)

# --------------------------------------------------------------
# Slide 30 · Cópia superficial
# --------------------------------------------------------------
notas = [["Ana", 7], ["Bia", 8]]
copia = list(notas)
copia[1][1] = 10
print(notas)
print(copia)

# --------------------------------------------------------------
# Slide 31 · Cópia profunda
# --------------------------------------------------------------
notas = [["Ana", 7], ["Bia", 8]]
copia = [list(par) for par in notas]
copia[1][1] = 10
print(notas)
print(copia)

# --------------------------------------------------------------
# Slide 32 · Funções sobre coleções
# --------------------------------------------------------------
notas = [7, 9, 4, 8]
print(sum(notas), max(notas), min(notas))
print(list(map(lambda n: n * 10, notas)))
print(list(filter(lambda n: n >= 7, notas)))

# --------------------------------------------------------------
# Slide 33 · reduce
# --------------------------------------------------------------
from functools import reduce
notas = [7, 9, 4, 8]
total = reduce(lambda a, b: a + b, notas)
print(total)
