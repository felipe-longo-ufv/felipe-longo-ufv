"""CDP 132 · Programação e Estrutura de Dados I
Aula 05 · Ordenação rápida

Os códigos dos slides desta aula, na ordem em que aparecem.
Para executar: python aula_05_ordenacao_rapida.py
"""


# --------------------------------------------------------------
# Slide 5 · n log n contra n²
# --------------------------------------------------------------
from math import log2

print("n  n log2(n)  n^2")
for n in (512, 1024, 2048, 8192, 32768):
    print(n, round(n * log2(n)), n * n)

# --------------------------------------------------------------
# Slide 10 · Função trocar
# --------------------------------------------------------------
def trocar(lista, i, j):
    lista[i], lista[j] = lista[j], lista[i]

# --------------------------------------------------------------
# Slide 11 · A função particionar
# --------------------------------------------------------------
def particionar(lista, inicio, fim):
    meio = (inicio + fim) // 2
    pivo = lista[meio]
    trocar(lista, meio, fim)
    divisor = inicio
    for i in range(inicio, fim):
        if lista[i] < pivo:
            trocar(lista, i, divisor)
            divisor += 1
    trocar(lista, fim, divisor)
    return divisor

# --------------------------------------------------------------
# Slide 12 · Testando a partição
# --------------------------------------------------------------
lista = [7, 2, 9, 4, 6, 1, 5]
posicao = particionar(lista, 0, len(lista) - 1)
print(lista)
print(posicao, lista[posicao])

# --------------------------------------------------------------
# Slide 13 · Quicksort
# --------------------------------------------------------------
def quicksort(lista, inicio=0, fim=None):
    if fim is None:
        fim = len(lista) - 1
    if inicio < fim:
        pivo = particionar(lista, inicio, fim)
        quicksort(lista, inicio, pivo - 1)
        quicksort(lista, pivo + 1, fim)

# --------------------------------------------------------------
# Slide 14 · Testando o quicksort
# --------------------------------------------------------------
lista = [7, 2, 9, 4, 6, 1, 5, 8, 3]
quicksort(lista)
print(lista)
print(lista == sorted([7, 2, 9, 4, 6, 1, 5, 8, 3]))

# --------------------------------------------------------------
# Slide 16 · Escolha do pivô
# --------------------------------------------------------------
def profundidade(lista, no_meio):
    if len(lista) <= 1:
        return 0
    if no_meio:
        pivo = lista[len(lista) // 2]
    else:
        pivo = lista[0]
    menores = [x for x in lista if x < pivo]
    maiores = [x for x in lista if x > pivo]
    return 1 + max(profundidade(menores, no_meio),
                   profundidade(maiores, no_meio))

ordenada = list(range(500))
print(profundidade(ordenada, True))
print(profundidade(ordenada, False))

# --------------------------------------------------------------
# Slide 19 · Juntando duas listas ordenadas
# --------------------------------------------------------------
def juntar(a, b):
    resultado = []
    i = j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            resultado.append(a[i])
            i += 1
        else:
            resultado.append(b[j])
            j += 1
    return resultado + a[i:] + b[j:]

# --------------------------------------------------------------
# Slide 20 · Ordenação por mistura
# --------------------------------------------------------------
def ordenar_mistura(lista):
    if len(lista) <= 1:
        return lista
    meio = len(lista) // 2
    esquerda = ordenar_mistura(lista[:meio])
    direita = ordenar_mistura(lista[meio:])
    return juntar(esquerda, direita)

# --------------------------------------------------------------
# Slide 21 · Testando a mistura
# --------------------------------------------------------------
lista = [7, 2, 9, 4, 6, 1, 5]
nova = ordenar_mistura(lista)
print(nova)
print(lista)

# --------------------------------------------------------------
# Slide 23 · O sort do Python
# --------------------------------------------------------------
lista = [7, 2, 9, 4, 6, 1, 5]
print(sorted(lista))
lista.sort()
print(lista)
print(sorted(lista, reverse=True))
