"""CDP 132 · Programação e Estrutura de Dados I
Aula 02 · Análise de complexidade

Os códigos dos slides desta aula, na ordem em que aparecem.
Para executar: python aula_02_analise_de_complexidade.py
"""


# --------------------------------------------------------------
# Slide 7 · Cronometrando um laço
# --------------------------------------------------------------
import time

def cronometrar(n):
    inicio = time.time()
    trabalho = 1
    for x in range(n):
        trabalho += 1
        trabalho -= 1
    return time.time() - inicio

t1 = cronometrar(1_000_000)
t2 = cronometrar(2_000_000)
print("Dobrando n, o tempo aumentou?", t2 > t1)

# --------------------------------------------------------------
# Slide 8 · Laço dentro de laço
# --------------------------------------------------------------
import time

def cronometrar2(n):
    inicio = time.time()
    trabalho = 1
    for x in range(n):
        for y in range(n):
            trabalho += 1
            trabalho -= 1
    return time.time() - inicio

t1 = cronometrar2(400)
t2 = cronometrar2(800)
print("O tempo mais que dobrou?", t2 > 2 * t1)

# --------------------------------------------------------------
# Slide 11 · Contando iterações: laço simples
# --------------------------------------------------------------
def iteracoes_linear(n):
    numero = 0
    for x in range(n):
        numero += 1
    return numero

tamanho = 1000
for vez in range(5):
    print(tamanho, iteracoes_linear(tamanho))
    tamanho *= 2

# --------------------------------------------------------------
# Slide 12 · Contando iterações: laço aninhado
# --------------------------------------------------------------
def iteracoes_quadratica(n):
    numero = 0
    for x in range(n):
        for y in range(n):
            numero += 1
    return numero

tamanho = 1000
for vez in range(5):
    print(tamanho, iteracoes_quadratica(tamanho))
    tamanho *= 2

# --------------------------------------------------------------
# Slide 13 · Contando chamadas de função
# --------------------------------------------------------------
def fib(n, contador):
    contador[0] += 1
    if n < 3:
        return 1
    return fib(n - 1, contador) + fib(n - 2, contador)

n = 5
for vez in range(5):
    contador = [0]
    fib(n, contador)
    print(n, contador[0])
    n += 5

# --------------------------------------------------------------
# Slide 17 · Linear e quadrática
# --------------------------------------------------------------
print("n", "linear", "quadrática")
for n in (2, 10, 1000):
    print(n, n, n * n)

# --------------------------------------------------------------
# Slide 20 · Logaritmo: dividir por dois
# --------------------------------------------------------------
def passos(n):
    contador = 0
    while n > 0:
        n = n // 2
        contador += 1
    return contador

for n in (1000, 10000, 100000):
    print(n, passos(n))

# --------------------------------------------------------------
# Slide 21 · Comparando as ordens
# --------------------------------------------------------------
from math import log2

print("n  log2   n   n^2    2^n")
for n in (10, 20, 30):
    print(n, round(log2(n), 1), n, n**2, 2**n)

# --------------------------------------------------------------
# Slide 24 · O termo dominante domina
# --------------------------------------------------------------
for n in (10, 100, 10000):
    completo = n**2 / 2 - n / 2
    dominante = n**2 / 2
    print(n, completo, dominante)

# --------------------------------------------------------------
# Slide 26 · Constante de proporcionalidade
# --------------------------------------------------------------
def instrucoes(n):
    total = 1
    trabalho = 1
    for x in range(n):
        trabalho += 1
        trabalho -= 1
        total += 3
    return total

print(instrucoes(10))
print(instrucoes(1000))

# --------------------------------------------------------------
# Slide 32 · Resposta do exercício 2
# --------------------------------------------------------------
for n in (1, 2, 10, 100):
    a = n * n
    b = n * (n + 1) / 2
    print(n, a, b)

# --------------------------------------------------------------
# Slide 33 · Máximo de uma lista: algoritmo A
# --------------------------------------------------------------
def maximo_a(lista):
    maior = lista[0]
    comparacoes = 0
    for i in range(1, len(lista)):
        comparacoes += 1
        if lista[i] > maior:
            maior = lista[i]
    return maior, comparacoes

# --------------------------------------------------------------
# Slide 34 · Máximo de uma lista: algoritmo B
# --------------------------------------------------------------
def maximo_b(lista):
    lista = list(lista)
    n = len(lista)
    comparacoes = 0
    for i in range(n):
        menor = i
        for j in range(i + 1, n):
            comparacoes += 1
            if lista[j] < lista[menor]:
                menor = j
        if menor != i:
            lista[i], lista[menor] = lista[menor], lista[i]
    return lista[-1], comparacoes

# --------------------------------------------------------------
# Slide 35 · Comparando A e B
# --------------------------------------------------------------
for n in (10, 100, 1000):
    lista = list(range(n, 0, -1))
    print(n, maximo_a(lista), maximo_b(lista))
