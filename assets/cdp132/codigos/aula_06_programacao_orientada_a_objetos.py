"""CDP 132 · Programação e Estrutura de Dados I
Aula 06 · Programação orientada a objetos

Os códigos dos slides desta aula, na ordem em que aparecem.
Para executar: python aula_06_programacao_orientada_a_objetos.py
"""


# --------------------------------------------------------------
# Slide 10 · Definindo uma classe
# --------------------------------------------------------------
class Pessoa:
    def __init__(self, nome, idade):
        self.nome = nome
        self.idade = idade

    def saudacao(self):
        return (f"Meu nome é {self.nome} "
                f"e tenho {self.idade} anos.")

# --------------------------------------------------------------
# Slide 11 · Criando objetos
# --------------------------------------------------------------
pessoa1 = Pessoa("João", 30)
pessoa2 = Pessoa("Maria", 25)
print(pessoa1.nome)
print(pessoa2.idade)
print(pessoa1.saudacao())
print(pessoa2.saudacao())

# --------------------------------------------------------------
# Slide 14 · Objetos são independentes
# --------------------------------------------------------------
pessoa1 = Pessoa("João", 30)
pessoa2 = Pessoa("João", 30)
print(pessoa1 is pessoa2)
pessoa1.nome = "Joana"
print(pessoa1.nome, pessoa2.nome)

# --------------------------------------------------------------
# Slide 17 · Atributo de classe
# --------------------------------------------------------------
class Pessoa:
    especie = "Humana"

    def __init__(self, nome, idade):
        self.nome = nome
        self.idade = idade

pessoa1 = Pessoa("João", 25)
print(pessoa1.nome, pessoa1.idade)
print(pessoa1.especie, Pessoa.especie)

# --------------------------------------------------------------
# Slide 18 · Alterando o atributo de classe
# --------------------------------------------------------------
a = Pessoa("Ana", 20)
b = Pessoa("Bia", 22)
Pessoa.especie = "Homo sapiens"
print(a.especie, b.especie)

# --------------------------------------------------------------
# Slide 20 · Métodos de instância
# --------------------------------------------------------------
class Estudante:
    NOTA_MINIMA = 60.0

    def __init__(self, nome, notas):
        self.nome = nome
        self.notas = notas

    def calcular_media(self):
        if len(self.notas) == 0:
            return 0.0
        return sum(self.notas) / len(self.notas)

    def esta_aprovado(self):
        return self.calcular_media() >= self.NOTA_MINIMA

# --------------------------------------------------------------
# Slide 21 · Usando o Estudante
# --------------------------------------------------------------
e = Estudante("Ana", [70, 55, 80])
print(round(e.calcular_media(), 1))
print(e.esta_aprovado())

# --------------------------------------------------------------
# Slide 22 · Método de classe e estático
# --------------------------------------------------------------
class Estudante:
    def __init__(self, nome, notas):
        self.nome, self.notas = nome, notas
    @classmethod
    def de_linha_csv(cls, linha):
        partes = linha.split(",")
        notas = [float(n) for n in partes[1:]]
        return cls(partes[0], notas)
    @staticmethod
    def validar_nota(valor):
        return 0.0 <= valor <= 100.0

e = Estudante.de_linha_csv("Ana,70,55,80")
print(e.nome, e.notas, Estudante.validar_nota(105))

# --------------------------------------------------------------
# Slide 27 · Atributo privado
# --------------------------------------------------------------
# Este exemplo termina em erro de propósito (AttributeError).
try:
    class Pessoa:
        def __init__(self, nome, idade):
            self.nome = nome
            self.__idade = idade

    pessoa1 = Pessoa("João", 30)
    print(pessoa1.nome)
    print(pessoa1.__idade)
except Exception as erro:
    print(f"{type(erro).__name__}: {erro}")

# --------------------------------------------------------------
# Slide 28 · Privado não é segredo
# --------------------------------------------------------------
p = Pessoa("João", 30)
print(p.__dict__)
print(p._Pessoa__idade)
