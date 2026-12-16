"""CDP 132 · Programação e Estrutura de Dados I
Aula 10 · Estruturas encadeadas

Os códigos dos slides desta aula, na ordem em que aparecem.
Para executar: python aula_10_estruturas_encadeadas.py
"""


# --------------------------------------------------------------
# Slide 8 · Arrays paralelos
# --------------------------------------------------------------
dados   = ["D1", "D3", "D2", None, "D4"]
proximo = [2, 4, 1, None, -1]

atual = 0
while atual != -1:
    print(dados[atual])
    atual = proximo[atual]

# --------------------------------------------------------------
# Slide 10 · A classe Node
# --------------------------------------------------------------
class Node:
    def __init__(self, data, next=None):
        self.data = data
        self.next = next

    def __repr__(self):
        return f"Node({self.data!r}, {self.next!r})"

# --------------------------------------------------------------
# Slide 11 · Ligando nós
# --------------------------------------------------------------
node1 = Node("D1")
node2 = Node("D2")
node3 = Node("D3", node2)
print(node1)
print(node3)
print(node2.next)

# --------------------------------------------------------------
# Slide 14 · Construindo por inserção no início
# --------------------------------------------------------------
head = None
for item in ["D1", "D2", "D3"]:
    head = Node(item, head)
print(head)

# --------------------------------------------------------------
# Slide 16 · Auxiliares para os exemplos
# --------------------------------------------------------------
def montar(*itens):
    head = None
    for item in reversed(itens):
        head = Node(item, head)
    return head

def como_lista(head):
    if head is None:
        return []
    return [head.data] + como_lista(head.next)

# --------------------------------------------------------------
# Slide 18 · Travessia
# --------------------------------------------------------------
def percorrer(head):
    atual = head
    while atual is not None:
        print(atual.data)
        atual = atual.next

percorrer(montar("D1", "D2", "D3"))

# --------------------------------------------------------------
# Slide 20 · Busca por alvo e por posição
# --------------------------------------------------------------
def buscar_alvo(head, alvo):
    atual = head
    while atual is not None and atual.data != alvo:
        atual = atual.next
    return atual

def buscar_posicao(head, i):
    atual = head
    while atual is not None and i > 0:
        atual = atual.next
        i -= 1
    return atual

# --------------------------------------------------------------
# Slide 21 · Testando as buscas
# --------------------------------------------------------------
head = montar("D1", "D2", "D3")
print(buscar_alvo(head, "D2").data)
print(buscar_alvo(head, "D9"))
print(buscar_posicao(head, 2).data)
print(buscar_posicao(head, 5))

# --------------------------------------------------------------
# Slide 22 · Substituição
# --------------------------------------------------------------
def substituir_alvo(head, alvo, novo):
    no = buscar_alvo(head, alvo)
    if no is None:
        return False
    no.data = novo
    return True

def substituir_posicao(head, i, novo):
    no = buscar_posicao(head, i)
    if no is None:
        raise IndexError("posição inválida")
    no.data = novo

# --------------------------------------------------------------
# Slide 23 · Testando a substituição
# --------------------------------------------------------------
head = montar("D1", "D2", "D3")
print(substituir_alvo(head, "D2", "X"))
print(substituir_alvo(head, "D9", "Y"))
substituir_posicao(head, 0, "Z")
print(head)

# --------------------------------------------------------------
# Slide 24 · Inserir e remover no início
# --------------------------------------------------------------
def inserir_inicio(head, item):
    return Node(item, head)

def remover_inicio(head):
    if head is None:
        raise IndexError("remoção em estrutura vazia")
    return head.next

head = montar("D1", "D2")
head = inserir_inicio(head, "D0")
head = remover_inicio(head)
print(head)

# --------------------------------------------------------------
# Slide 26 · Inserir no fim
# --------------------------------------------------------------
def inserir_fim(head, item):
    novo = Node(item)
    if head is None:
        return novo
    atual = head
    while atual.next is not None:
        atual = atual.next
    atual.next = novo
    return head

# --------------------------------------------------------------
# Slide 27 · Remover do fim
# --------------------------------------------------------------
def remover_fim(head):
    if head is None:
        raise IndexError("remoção em estrutura vazia")
    if head.next is None:
        return None
    atual = head
    while atual.next.next is not None:
        atual = atual.next
    atual.next = None
    return head

# --------------------------------------------------------------
# Slide 28 · Testando o fim
# --------------------------------------------------------------
head = montar("D1", "D2")
head = inserir_fim(head, "D3")
print(como_lista(head))
head = remover_fim(head)
head = remover_fim(head)
print(como_lista(head))

# --------------------------------------------------------------
# Slide 30 · Inserir na posição i
# --------------------------------------------------------------
def inserir_posicao(head, i, item):
    if i <= 0 or head is None:
        return Node(item, head)
    atual = head
    while i > 1 and atual.next is not None:
        atual = atual.next
        i -= 1
    atual.next = Node(item, atual.next)
    return head

# --------------------------------------------------------------
# Slide 31 · Remover da posição i
# --------------------------------------------------------------
def remover_posicao(head, i):
    if head is None:
        raise IndexError("remoção em estrutura vazia")
    if i <= 0:
        return head.next
    if head.next is None:
        return None
    atual = head
    while i > 1 and atual.next.next is not None:
        atual = atual.next
        i -= 1
    atual.next = atual.next.next
    return head

# --------------------------------------------------------------
# Slide 32 · Testando as posições
# --------------------------------------------------------------
head = montar("D1", "D2", "D3")
head = inserir_posicao(head, 1, "X")
print(como_lista(head))
head = inserir_posicao(head, 99, "Y")
head = remover_posicao(head, 2)
head = remover_posicao(head, -5)
print(como_lista(head))

# --------------------------------------------------------------
# Slide 35 · O ponteiro tail
# --------------------------------------------------------------
class ListaLigada:
    def __init__(self):
        self.head = self.tail = None
        self.tamanho = 0
    def inserir_inicio(self, item):
        self.head = Node(item, self.head)
        if self.tamanho == 0:
            self.tail = self.head
        self.tamanho += 1
    def inserir_fim(self, item):
        novo = Node(item)
        if self.tamanho == 0:
            self.head = self.tail = novo
        else:
            self.tail.next = novo
            self.tail = novo
        self.tamanho += 1

# --------------------------------------------------------------
# Slide 36 · Usando a ListaLigada
# --------------------------------------------------------------
lista = ListaLigada()
lista.inserir_fim("D2")
lista.inserir_fim("D3")
lista.inserir_inicio("D1")
print(lista.head)
print(lista.tamanho, lista.tail.data)
