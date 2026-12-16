"""CDP 132 · Programação e Estrutura de Dados I
Aula 14 · Herança

Os códigos dos slides desta aula, na ordem em que aparecem.
Para executar: python aula_14_heranca.py
"""


# --------------------------------------------------------------
# Slide 6 · Classes derivadas
# --------------------------------------------------------------
class Animal:
    def __init__(self, nome):
        self.nome = nome

    def fazer_som(self):
        return "Som genérico de animal"

class Cachorro(Animal):
    def fazer_som(self):
        return "Au Au!"

class Gato(Animal):
    def fazer_som(self):
        return "Miau!"

# --------------------------------------------------------------
# Slide 7 · Usando as subclasses
# --------------------------------------------------------------
dog = Cachorro("Rex")
cat = Gato("Tom")
print(dog.nome, dog.fazer_som())
print(cat.nome, cat.fazer_som())
print(isinstance(dog, Animal), isinstance(dog, Gato))

# --------------------------------------------------------------
# Slide 10 · Sobreposição na prática
# --------------------------------------------------------------
animal = Animal("Bicho")
dog = Cachorro("Rex")
print(animal.fazer_som())
print(dog.fazer_som())

# --------------------------------------------------------------
# Slide 12 · super().__init__
# --------------------------------------------------------------
class Labrador(Animal):
    def __init__(self, nome, raca):
        super().__init__(nome)
        self.raca = raca

    def fazer_som(self):
        return "Au Au!"

dog = Labrador("Rex", "Labrador")
print(dog.nome, dog.raca, dog.fazer_som())

# --------------------------------------------------------------
# Slide 13 · O que acontece sem super()
# --------------------------------------------------------------
# Este exemplo termina em erro de propósito (AttributeError).
try:
    class Filhote(Animal):
        def __init__(self, nome, idade):
            self.idade = idade

    f = Filhote("Bolt", 1)
    print(f.idade)
    print(f.nome)
except Exception as erro:
    print(f"{type(erro).__name__}: {erro}")

# --------------------------------------------------------------
# Slide 14 · super() em métodos comuns
# --------------------------------------------------------------
class Filhote(Animal):
    def fazer_som(self):
        return super().fazer_som() + ", mas agudo"

print(Filhote("Bolt").fazer_som())

# --------------------------------------------------------------
# Slide 15 · A cadeia de classes
# --------------------------------------------------------------
print(issubclass(Cachorro, Animal))
print(issubclass(Animal, Cachorro))
print(Cachorro.__bases__)
print(isinstance(Cachorro("Rex"), object))

# --------------------------------------------------------------
# Slide 17 · Herança múltipla
# --------------------------------------------------------------
class Animal:
    def __init__(self, nome):
        self.nome = nome

class Voador:
    def voar(self):
        return "Voando!"

class Pato(Animal, Voador):
    def fazer_som(self):
        return "Quack!"

# --------------------------------------------------------------
# Slide 18 · Usando as duas heranças
# --------------------------------------------------------------
pato = Pato("Donald")
print(pato.nome)
print(pato.voar())
print(pato.fazer_som())

# --------------------------------------------------------------
# Slide 19 · Ordem de busca (MRO)
# --------------------------------------------------------------
for classe in Pato.__mro__:
    print(classe.__name__)

# --------------------------------------------------------------
# Slide 20 · Quando dois pais têm o mesmo método
# --------------------------------------------------------------
class A:
    def oi(self):
        return "oi de A"

class B:
    def oi(self):
        return "oi de B"

class C(A, B):
    pass

print(C().oi())
print([k.__name__ for k in C.__mro__])

# --------------------------------------------------------------
# Slide 22 · Colisão de nomes e __
# --------------------------------------------------------------
class Usuario:
    def __init__(self, senha):
        self.__senha = senha

class Professor(Usuario):
    def __init__(self, senha, senha_diario):
        super().__init__(senha)
        self.__senha = senha_diario

p = Professor("Portal123", "Diario00")
print(sorted(p.__dict__))
print(p._Usuario__senha, p._Professor__senha)

# --------------------------------------------------------------
# Slide 24 · Uma pilha que herda de list
# --------------------------------------------------------------
class Pilha(list):
    def empilhar(self, item):
        self.append(item)
    def desempilhar(self):
        return self.pop()

p = Pilha()
p.empilhar(1)
p.empilhar(2)
p.insert(0, "intruso")
print(p)
