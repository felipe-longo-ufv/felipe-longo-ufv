"""CDP 132 · Programação e Estrutura de Dados I
Aula 12 · Funções puras e modificadoras

Os códigos dos slides desta aula, na ordem em que aparecem.
Para executar: python aula_12_funcoes_puras_e_modificadoras.py
"""


# --------------------------------------------------------------
# Slide 5 · A classe Tempo
# --------------------------------------------------------------
class Tempo:
    def __init__(self, horas=0, minutos=0):
        self.horas = horas
        self.minutos = minutos

    def __repr__(self):
        return f"{self.horas:02d}h {self.minutos:02d}m"

# --------------------------------------------------------------
# Slide 6 · Função pura: somar_tempos
# --------------------------------------------------------------
def somar_tempos(t1, t2):
    total = (t1.horas + t2.horas) * 60
    total += t1.minutos + t2.minutos
    return Tempo(total // 60, total % 60)

aula1 = Tempo(1, 40)
aula2 = Tempo(0, 50)
total = somar_tempos(aula1, aula2)
print(aula1, aula2)
print(total)

# --------------------------------------------------------------
# Slide 8 · Listas já se comportam assim
# --------------------------------------------------------------
def dobrar_primeiro(lista):
    lista[0] = lista[0] * 2

nums = [3, 1, 2]
resultado = dobrar_primeiro(nums)
print(nums)
print(resultado)

# --------------------------------------------------------------
# Slide 10 · Modificadora: incrementar_tempo
# --------------------------------------------------------------
def incrementar_tempo(tempo, minutos):
    tempo.minutos += minutos
    tempo.horas += tempo.minutos // 60
    tempo.minutos = tempo.minutos % 60

horario = Tempo(9, 45)
print("Antes:", horario)
incrementar_tempo(horario, 30)
print("Depois:", horario)

# --------------------------------------------------------------
# Slide 11 · Aliasing
# --------------------------------------------------------------
def incrementar_tempo(tempo, minutos):
    tempo.minutos += minutos
    tempo.horas += tempo.minutos // 60
    tempo.minutos = tempo.minutos % 60

horario = Tempo(9, 45)
outro = horario
incrementar_tempo(horario, 30)
print(horario, outro, horario is outro)

# --------------------------------------------------------------
# Slide 13 · Exercício: pura ou modificadora?
# --------------------------------------------------------------
def f(t):
    return Tempo(t.horas + 1, t.minutos)
def g(t):
    t.horas += 1
def h(t):
    t.horas += 1
    return t

a = Tempo(1, 0)
print(f(a), a)
print(g(a), a)
print(h(a) is a, a)

# --------------------------------------------------------------
# Slide 16 · Métodos puros e modificadores
# --------------------------------------------------------------
class Tempo:
    def __init__(self, horas=0, minutos=0):
        self.horas = horas
        self.minutos = minutos
    def incrementar(self, minutos):
        self.minutos += minutos
        self.horas += self.minutos // 60
        self.minutos = self.minutos % 60
    def __add__(self, outro):
        total = (self.horas + outro.horas) * 60
        total += self.minutos + outro.minutos
        return Tempo(total // 60, total % 60)
    def __repr__(self):
        return f"{self.horas:02d}h {self.minutos:02d}m"

# --------------------------------------------------------------
# Slide 17 · Usando os métodos
# --------------------------------------------------------------
t1 = Tempo(1, 40)
t2 = Tempo(0, 50)
print(t1 + t2)
print(t1, t2)
t1.incrementar(30)
print(t1)

# --------------------------------------------------------------
# Slide 19 · As duas formas de chamar
# --------------------------------------------------------------
t = Tempo(14, 20)
t.incrementar(10)
print(t)
Tempo.incrementar(t, 10)
print(t)

# --------------------------------------------------------------
# Slide 20 · self é o próprio objeto
# --------------------------------------------------------------
class Teste:
    def mostrar_id(self):
        return id(self)

t = Teste()
print(t.mostrar_id() == id(t))

# --------------------------------------------------------------
# Slide 22 · Os três tipos juntos
# --------------------------------------------------------------
class IntervaloTempo:
    def __init__(self, minutos):
        self.minutos = minutos
    def em_horas(self):
        return self.minutos / 60
    @classmethod
    def de_horas(cls, horas, minutos):
        return cls(horas * 60 + minutos)
    @classmethod
    def de_texto(cls, texto):
        h, m = texto.replace("m", "").split("h")
        return cls.de_horas(int(h), int(m))
    @staticmethod
    def minutos_validos(valor):
        return isinstance(valor, (int, float)) and valor >= 0
    def __repr__(self):
        return f"IntervaloTempo({self.minutos} min)"

# --------------------------------------------------------------
# Slide 23 · Construtores alternativos
# --------------------------------------------------------------
a = IntervaloTempo(150)
b = IntervaloTempo.de_horas(2, 30)
c = IntervaloTempo.de_texto("2h 30m")
print(a, b, c)
print(a.em_horas())
print(IntervaloTempo.minutos_validos(-5))
print(IntervaloTempo.minutos_validos(120))
