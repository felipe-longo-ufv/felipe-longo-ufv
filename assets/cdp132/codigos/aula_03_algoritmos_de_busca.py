"""CDP 132 · Programação e Estrutura de Dados I
Aula 03 · Algoritmos de busca

Os códigos dos slides desta aula, na ordem em que aparecem.
Para executar: python aula_03_algoritmos_de_busca.py
"""


# --------------------------------------------------------------
# Slide 5 · Índice do mínimo
# --------------------------------------------------------------
def indice_do_minimo(lista):
    menor = 0
    atual = 1
    while atual < len(lista):
        if lista[atual] < lista[menor]:
            menor = atual
        atual += 1
    return menor

# --------------------------------------------------------------
# Slide 6 · Testando o mínimo
# --------------------------------------------------------------
lista = [7, 3, 9, 1, 8]
posicao = indice_do_minimo(lista)
print(posicao, lista[posicao])
print(min(lista))

# --------------------------------------------------------------
# Slide 10 · Busca sequencial
# --------------------------------------------------------------
def busca_sequencial(alvo, lista):
    posicao = 0
    while posicao < len(lista):
        if alvo == lista[posicao]:
            return posicao
        posicao += 1
    return -1

# --------------------------------------------------------------
# Slide 11 · Testando a busca sequencial
# --------------------------------------------------------------
lista = [7, 3, 9, 1, 8]
print(busca_sequencial(9, lista))
print(busca_sequencial(5, lista))
print(9 in lista, 5 in lista)

# --------------------------------------------------------------
# Slide 13 · Contando comparações
# --------------------------------------------------------------
def comparacoes(alvo, lista):
    contador = 0
    for item in lista:
        contador += 1
        if item == alvo:
            break
    return contador

lista = list(range(10))
todas = [comparacoes(x, lista) for x in lista]
print(todas)
print(sum(todas) / len(todas))
print(comparacoes(99, lista))

# --------------------------------------------------------------
# Slide 18 · Busca binária
# --------------------------------------------------------------
def busca_binaria(alvo, lista_ordenada):
    esquerda = 0
    direita = len(lista_ordenada) - 1
    while esquerda <= direita:
        meio = (esquerda + direita) // 2
        if alvo == lista_ordenada[meio]:
            return meio
        elif alvo < lista_ordenada[meio]:
            direita = meio - 1
        else:
            esquerda = meio + 1
    return -1

# --------------------------------------------------------------
# Slide 19 · Testando a busca binária
# --------------------------------------------------------------
lista = [1, 3, 5, 7, 9, 11]
print(busca_binaria(7, lista))
print(busca_binaria(1, lista))
print(busca_binaria(10, lista))

# --------------------------------------------------------------
# Slide 20 · Contando as repetições do laço
# --------------------------------------------------------------
def passos_binaria(alvo, lista):
    esquerda, direita, passos = 0, len(lista) - 1, 0
    while esquerda <= direita:
        passos += 1
        meio = (esquerda + direita) // 2
        if alvo < lista[meio]:
            direita = meio - 1
        else:
            esquerda = meio + 1
    return passos
for n in (9, 1000, 1_000_000):
    print(n, n, passos_binaria(n, list(range(n))))
