"""CDP 132 · Programação e Estrutura de Dados I
Aula 09 · Grids (matrizes 2D)

Os códigos dos slides desta aula, na ordem em que aparecem.
Para executar: python aula_09_grids_matrizes_2d.py
"""


# --------------------------------------------------------------
# Slide 8 · Array compacto
# --------------------------------------------------------------
class Array:
    def __init__(self, tamanho, valor=None):
        self._itens = [valor] * tamanho

    def __len__(self):
        return len(self._itens)

    def __getitem__(self, i):
        return self._itens[i]

    def __setitem__(self, i, valor):
        self._itens[i] = valor

# --------------------------------------------------------------
# Slide 9 · A classe Grid
# --------------------------------------------------------------
class Grid:
    def __init__(self, linhas, colunas, valor=None):
        self._linhas = Array(linhas)
        for i in range(linhas):
            self._linhas[i] = Array(colunas, valor)

    def linhas(self):
        return len(self._linhas)

    def colunas(self):
        return len(self._linhas[0])

    def __getitem__(self, i):
        return self._linhas[i]

# --------------------------------------------------------------
# Slide 10 · Mostrando um grid
# --------------------------------------------------------------
def mostrar(grid):
    for i in range(grid.linhas()):
        linha = [grid[i][j] for j in range(grid.colunas())]
        print(*linha)

# --------------------------------------------------------------
# Slide 11 · Criando um grid
# --------------------------------------------------------------
grid = Grid(2, 4)
mostrar(grid)
grid = Grid(2, 4, 0)
mostrar(grid)

# --------------------------------------------------------------
# Slide 12 · Modificando as células
# --------------------------------------------------------------
grid = Grid(4, 5, 0)
for linha in range(grid.linhas()):
    for coluna in range(grid.colunas()):
        grid[linha][coluna] = 10 * linha + coluna
mostrar(grid)

# --------------------------------------------------------------
# Slide 13 · Somando as células
# --------------------------------------------------------------
grid = Grid(4, 5, 1)
soma = 0
for linha in range(grid.linhas()):
    for coluna in range(grid.colunas()):
        soma += grid[linha][coluna]
print(soma)

# --------------------------------------------------------------
# Slide 15 · Grade irregular
# --------------------------------------------------------------
tamanhos = [3, 6, 9]
grade = [[0] * t for t in tamanhos]
for linha in grade:
    print(*linha)
print(len(grade[0]), len(grade[2]))

# --------------------------------------------------------------
# Slide 17 · Grade 3D
# --------------------------------------------------------------
m3 = [[[100 * c + 10 * l + k for c in range(3)]
       for k in range(3)] for l in range(2)]
for c in range(3):
    fatia = [[m3[l][k][c] for k in range(3)] for l in range(2)]
    print("camada", c, fatia)

# --------------------------------------------------------------
# Slide 19 · O bug do aliasing
# --------------------------------------------------------------
a = [[0] * 3] * 2
print(a)
a[0][0] = 1
print(a)
print(a[0] is a[1])

# --------------------------------------------------------------
# Slide 20 · A correção
# --------------------------------------------------------------
a = [[0] * 3 for i in range(2)]
a[0][0] = 1
print(a)
print(a[0] is a[1])

# --------------------------------------------------------------
# Slide 23 · Grid sobre um vetor
# --------------------------------------------------------------
class Grid1D:
    def __init__(self, linhas, colunas, valor=None):
        if linhas <= 0 or colunas <= 0:
            raise ValueError("Dimensões devem ser positivas")
        self.linhas, self.colunas = linhas, colunas
        self._dados = [valor] * (linhas * colunas)
    def _indice(self, pos):
        linha, coluna = pos
        if not (0 <= linha < self.linhas and
                0 <= coluna < self.colunas):
            raise IndexError(f"Posição {pos} fora dos limites")
        return linha * self.colunas + coluna
    def __getitem__(self, pos):
        return self._dados[self._indice(pos)]
    def __setitem__(self, pos, valor):
        self._dados[self._indice(pos)] = valor

# --------------------------------------------------------------
# Slide 24 · Usando o Grid1D
# --------------------------------------------------------------
matriz = Grid1D(3, 4, 0)
matriz[1, 2] = 99
print(matriz[1, 2])
for linha in range(3):
    print(*[matriz[linha, c] for c in range(4)])

# --------------------------------------------------------------
# Slide 25 · Posição fora dos limites
# --------------------------------------------------------------
# Este exemplo termina em erro de propósito (IndexError).
try:
    matriz = Grid1D(3, 4, 0)
    matriz[3, 0]
except Exception as erro:
    print(f"{type(erro).__name__}: {erro}")

# --------------------------------------------------------------
# Slide 26 · Estilo lista de listas
# --------------------------------------------------------------
# Este exemplo termina em erro de propósito (TypeError).
try:
    matriz = Grid1D(3, 4, 0)
    matriz[1][2]
except Exception as erro:
    print(f"{type(erro).__name__}: {erro}")
