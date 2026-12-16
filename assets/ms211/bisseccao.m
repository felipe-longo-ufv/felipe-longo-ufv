clear; clc; close all;
%INTERVALO INICIAL
a=1; b=2;
%PONTO MÉDIO
x=(b+a)/2;
%PRECISÃO
E=1e-5;

f=@(x) x-2*sin(x);

cont=0;
while abs(b-a)>E
%while abs(f(x))>E
  if f(a)*f(x)<0
      b=x;
  elseif f(b)*f(x)<0
      a=x;
  end
  x=(a+b)/2;
  cont=cont+1;
end
%RAIZ APROXIMADA
raizBIS=x
fraiz=f(raizBIS)
contagemBIS=cont