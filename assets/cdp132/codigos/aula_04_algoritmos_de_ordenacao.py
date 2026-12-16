"""CDP 132 · Programação e Estrutura de Dados I
Aula 04 · Algoritmos de ordenação

Os códigos dos slides desta aula, na ordem em que aparecem.
Para executar: python aula_04_algoritmos_de_ordenacao.py
"""


# --------------------------------------------------------------
# Slide 4 · A função trocar
# --------------------------------------------------------------
def trocar(lista, i, j):
    lista[i], lista[j] = lista[j], lista[i]

numeros = [5, 3, 1]
trocar(numeros, 0, 2)
print(numeros)

# --------------------------------------------------------------
# Slide 7 · Ordenação por seleção
# --------------------------------------------------------------
def ordenar_selecao(lista):
    comparacoes = trocas = 0
    for i in range(len(lista) - 1):
        menor = i
        for j in range(i + 1, len(lista)):
            comparacoes += 1
            if lista[j] < lista[menor]:
                menor = j
        if menor != i:
            trocar(lista, i, menor)
            trocas += 1
    return comparacoes, trocas

# --------------------------------------------------------------
# Slide 8 · Testando a seleção
# --------------------------------------------------------------
numeros = [5, 3, 1, 2, 4]
resultado = ordenar_selecao(numeros)
print(numeros)
print(resultado)

# --------------------------------------------------------------
# Slide 12 · Ordenação por bolha
# --------------------------------------------------------------
def ordenar_bolha(lista):
    comparacoes = trocas = 0
    for fim in range(len(lista) - 1, 0, -1):
        trocou = False
        for i in range(fim):
            comparacoes += 1
            if lista[i] > lista[i + 1]:
                trocar(lista, i, i + 1)
                trocas += 1
                trocou = True
        if not trocou:
            break
    return comparacoes, trocas

# --------------------------------------------------------------
# Slide 13 · Testando a bolha
# --------------------------------------------------------------
numeros = [5, 4, 2, 1, 3]
resultado = ordenar_bolha(numeros)
print(numeros)
print(resultado)

# --------------------------------------------------------------
# Slide 17 · Ordenação por inserção
# --------------------------------------------------------------
def ordenar_insercao(lista):
    comparacoes = deslocamentos = 0
    for i in range(1, len(lista)):
        item = lista[i]
        j = i - 1
        while j >= 0:
            comparacoes += 1
            if item < lista[j]:
                lista[j + 1] = lista[j]
                deslocamentos += 1
                j -= 1
            else:
                break
        lista[j + 1] = item
    return comparacoes, deslocamentos

# --------------------------------------------------------------
# Slide 18 · Testando a inserção
# --------------------------------------------------------------
numeros = [2, 5, 1, 4, 3]
resultado = ordenar_insercao(numeros)
print(numeros)
print(resultado)

# --------------------------------------------------------------
# Slide 21 · Lista ordenada: melhor caso
# --------------------------------------------------------------
print("n  selecao  bolha  insercao")
for n in (10, 20, 40):
    ordenada = list(range(n))
    s = ordenar_selecao(list(ordenada))[0]
    b = ordenar_bolha(list(ordenada))[0]
    i = ordenar_insercao(list(ordenada))[0]
    print(n, s, b, i)

# --------------------------------------------------------------
# Slide 22 · Lista invertida: pior caso
# --------------------------------------------------------------
print("n  selecao  bolha  insercao")
for n in (10, 20, 40):
    invertida = list(range(n, 0, -1))
    s = ordenar_selecao(list(invertida))[0]
    b = ordenar_bolha(list(invertida))[0]
    i = ordenar_insercao(list(invertida))[0]
    print(n, s, b, i)
