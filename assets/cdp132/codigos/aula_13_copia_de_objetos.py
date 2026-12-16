"""CDP 132 · Programação e Estrutura de Dados I
Aula 13 · Cópia de objetos

Os códigos dos slides desta aula, na ordem em que aparecem.
Para executar: python aula_13_copia_de_objetos.py
"""


# --------------------------------------------------------------
# Slide 5 · Atribuição não copia
# --------------------------------------------------------------
class Pessoa:
    def __init__(self, nome, idade):
        self.nome = nome
        self.idade = idade

a = Pessoa("João", 30)
b = a
b.idade = 20
print(a.idade, b.idade)
print(a is b)

# --------------------------------------------------------------
# Slide 7 · Pessoa com lista
# --------------------------------------------------------------
import copy

class Pessoa:
    def __init__(self, nome, idade, lista):
        self.nome = nome
        self.idade = idade
        self.lista = lista
    def __str__(self):
        return f"{self.nome}, {self.idade}, {self.lista}"

# --------------------------------------------------------------
# Slide 8 · Comparando as três
# --------------------------------------------------------------
p1 = Pessoa("João", 30, [10, 20])
p2 = p1
p3 = copy.copy(p1)
p4 = copy.deepcopy(p1)

p1.idade = 20
p1.lista[0] = 100

print(p1)
print(p2)
print(p3)
print(p4)

# --------------------------------------------------------------
# Slide 9 · O que é compartilhado
# --------------------------------------------------------------
p1 = Pessoa("João", 30, [10, 20])
p3 = copy.copy(p1)
p4 = copy.deepcopy(p1)
print(p1 is p3, p1 is p4)
print(p1.lista is p3.lista)
print(p1.lista is p4.lista)

# --------------------------------------------------------------
# Slide 12 · Formas de copiar uma lista
# --------------------------------------------------------------
import copy
lista = [[1, 2], [3, 4]]
copias = [list(lista), lista[:], lista.copy(), copy.copy(lista)]
for c in copias:
    print(c is lista, c[0] is lista[0])

# --------------------------------------------------------------
# Slide 13 · Lista de listas
# --------------------------------------------------------------
import copy
notas = [["Ana", 7], ["Bia", 8]]
rasa = list(notas)
funda = copy.deepcopy(notas)
rasa[1][1] = 10
print(notas)
print(funda)

# --------------------------------------------------------------
# Slide 14 · Copiando nós encadeados
# --------------------------------------------------------------
class Node:
    def __init__(self, data, next=None):
        self.data = data
        self.next = next

c = Node(3)
b = Node(2, c)
a = Node(1, b)

# --------------------------------------------------------------
# Slide 15 · Cópia rasa e profunda de uma cadeia
# --------------------------------------------------------------
import copy
rasa = copy.copy(a)
funda = copy.deepcopy(a)
print(rasa is a, rasa.next is a.next)
print(funda is a, funda.next is a.next)
print(funda.next.next.data)

# --------------------------------------------------------------
# Slide 17 · A armadilha
# --------------------------------------------------------------
class Carrinho:
    def __init__(self, itens=[]):
        self.itens = itens

    def adicionar(self, item):
        self.itens.append(item)

# --------------------------------------------------------------
# Slide 18 · O efeito
# --------------------------------------------------------------
c1 = Carrinho()
c1.adicionar("café")
c2 = Carrinho()
print(c2.itens)
print(c1.itens is c2.itens)
print(Carrinho.__init__.__defaults__)

# --------------------------------------------------------------
# Slide 19 · A correção
# --------------------------------------------------------------
class Carrinho:
    def __init__(self, itens=None):
        self.itens = [] if itens is None else list(itens)

    def adicionar(self, item):
        self.itens.append(item)

c1 = Carrinho()
c1.adicionar("café")
c2 = Carrinho()
print(c1.itens, c2.itens)
