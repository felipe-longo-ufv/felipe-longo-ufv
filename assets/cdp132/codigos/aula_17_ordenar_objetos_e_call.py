"""CDP 132 · Programação e Estrutura de Dados I
Aula 17 · Ordenar objetos e __call__

Os códigos dos slides desta aula, na ordem em que aparecem.
Para executar: python aula_17_ordenar_objetos_e_call.py
"""


# --------------------------------------------------------------
# Slide 5 · Só o __lt__
# --------------------------------------------------------------
# Este exemplo termina em erro de propósito (TypeError).
try:
    class Item:
        def __init__(self, prioridade):
            self.prioridade = prioridade
        def __lt__(self, outro):
            return self.prioridade < outro.prioridade
        def __repr__(self):
            return f"Item({self.prioridade})"

    lista = [Item(3), Item(1), Item(2)]
    print(sorted(lista))
    print(Item(1) <= Item(2))
except Exception as erro:
    print(f"{type(erro).__name__}: {erro}")

# --------------------------------------------------------------
# Slide 7 · Item de prioridade
# --------------------------------------------------------------
from functools import total_ordering

@total_ordering
class ItemPrioridade:
    def __init__(self, prioridade, dado):
        self.prioridade = prioridade
        self.dado = dado
    def __eq__(self, outro):
        return self.prioridade == outro.prioridade
    def __lt__(self, outro):
        return self.prioridade < outro.prioridade
    def __repr__(self):
        return f"Item({self.prioridade}, {self.dado!r})"

# --------------------------------------------------------------
# Slide 8 · Ordenando, máximo e mínimo
# --------------------------------------------------------------
itens = [ItemPrioridade(3, "c"), ItemPrioridade(1, "a"),
         ItemPrioridade(2, "b")]
print(sorted(itens))
print(max(itens), min(itens))
print(ItemPrioridade(1, "x") <= ItemPrioridade(1, "y"))
print(ItemPrioridade(2, "x") >= ItemPrioridade(3, "y"))

# --------------------------------------------------------------
# Slide 9 · Alternativa: o parâmetro key
# --------------------------------------------------------------
itens = [ItemPrioridade(3, "c"), ItemPrioridade(1, "a"),
         ItemPrioridade(2, "b")]
print(sorted(itens, key=lambda i: i.dado))
print(sorted(itens, key=lambda i: -i.prioridade))

# --------------------------------------------------------------
# Slide 12 · Comparando com um tipo desconhecido
# --------------------------------------------------------------
from functools import total_ordering
@total_ordering
class ItemPrioridade:
    def __init__(self, prioridade):
        self.prioridade = prioridade
    def __eq__(self, outro):
        if not isinstance(outro, ItemPrioridade):
            return NotImplemented
        return self.prioridade == outro.prioridade
    def __lt__(self, outro):
        if not isinstance(outro, ItemPrioridade):
            return NotImplemented
        return self.prioridade < outro.prioridade

# --------------------------------------------------------------
# Slide 13 · O resultado final
# --------------------------------------------------------------
# Este exemplo termina em erro de propósito (TypeError).
try:
    item = ItemPrioridade(1)
    print(item == 5)
    print(item != 5)
    print(item < 5)
except Exception as erro:
    print(f"{type(erro).__name__}: {erro}")

# --------------------------------------------------------------
# Slide 16 · Um objeto que conta
# --------------------------------------------------------------
class Contador:
    def __init__(self):
        self.chamadas = 0
    def __call__(self):
        self.chamadas += 1
        return self.chamadas

conta = Contador()
print(conta(), conta(), conta())
print(callable(conta), callable(len), callable(5))

# --------------------------------------------------------------
# Slide 17 · Polinômio
# --------------------------------------------------------------
from itertools import zip_longest

class Polinomio:
    def __init__(self, coef):
        self.coef = list(coef)
    def __call__(self, x):
        return sum(c * x ** i for i, c in enumerate(self.coef))
    def __eq__(self, outro):
        return self.coef == outro.coef
    def __add__(self, outro):
        pares = zip_longest(self.coef, outro.coef, fillvalue=0)
        return Polinomio(a + b for a, b in pares)
    def __repr__(self):
        return f"Polinomio({self.coef})"

# --------------------------------------------------------------
# Slide 18 · Usando o polinômio
# --------------------------------------------------------------
p = Polinomio([2, 3, 1])
q = Polinomio([1, 1])
print(p(0), p(2))
print(p + q)
print((p + q)(2) == p(2) + q(2))
print(list(map(p, [0, 1, 2])))
