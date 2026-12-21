## Como usar esta calculadora

1. Escolha o separador que corresponde à sua tabela. «Linear» serve para a maioria das consultas. A secção seguinte trata dos outros casos.
2. Encontre as duas linhas que ficam de cada lado do valor de que precisa. Escreva a primeira linha em x₁ e y₁ e a segunda em x₂ e y₂.
3. Introduza o seu x em «x (alvo)». O resultado e os passos atualizam-se enquanto escreve, por isso não há nenhum botão para carregar.
4. Repare na etiqueta ao lado do resultado. «Interpolado» significa que o alvo está entre as duas linhas. «Extrapolado» significa que fica fora delas, e então deve confiar menos no número.

Eis um exemplo para experimentar. A curva de uma bomba indica uma altura manométrica de 42,0 m com um caudal de 15 L/s e de 36,5 m com 20 L/s, e precisa da altura a 18 L/s. Introduza x₁ = 15, y₁ = 42, x₂ = 20, y₂ = 36.5 e um alvo de 18. Na calculadora, as casas decimais escrevem-se com ponto. O declive é (36,5 − 42,0) / (20 − 15) = −1,1 m por L/s, e 3 L/s depois da primeira linha dá 42,0 − 3,3 = 38,7 m. O declive é negativo porque a altura desce quando o caudal sobe. A fórmula trata disso sozinha, desde que cada y fique com o seu próprio x.

## Que separador serve para a sua tabela

Veja como os números mudam de uma linha para a seguinte e procure a linha correspondente nesta tabela.

| Como é a sua tabela | O que usar | Caso típico |
| --- | --- | --- |
| Uma entrada, e y muda em passos semelhantes | Separador «Linear» | Massa volúmica de líquidos, curvas de bombas, folhas de calibração |
| Uma entrada, e x segue 1, 10, 100, 1000 | Separador «Logarítmica» | Resposta em frequência, intensidade sonora |
| Uma entrada, e y multiplica-se enquanto x sobe de forma regular | Separador «Linear» sobre ln(y), depois converter de volta | Pressão de vapor, juros compostos |
| Duas entradas, com linhas e colunas | Separador «Dupla (bilinear)» | Vapor sobreaquecido, tabelas de condutas e de vento |
| Conhece y e quer x | Separador «Linear» com x e y trocados | Altura na vareta a partir do volume, a taxa que anula o VAL |

É a terceira linha que mais engana. Para a reconhecer, compare diferenças com razões. A pressão de saturação da água é 2,34 kPa a 20 °C, 4,25 kPa a 30 °C e 7,38 kPa a 40 °C. As diferenças são 1,91 e 3,14, muito afastadas. As razões são 1,82 e 1,74, próximas. Quando são as razões o par mais estável, y comporta-se como uma exponencial, e uma reta sobre ln(y) acompanha-a melhor do que uma reta sobre y.

## Quanto pode o resultado falhar?

O erro de interpolação depende sobretudo da distância entre as suas duas linhas. Para o quantificar, estimei a pressão de saturação da água a 25 °C a partir de quatro pares de linhas, cada um mais largo do que o anterior. O valor verdadeiro segundo a [equação IAPWS-IF97](https://www.iapws.org/relguide/IF97-Rev.html) é 3,170 kPa.

| Linhas usadas | Reta simples | Erro | Reta sobre ln(y) | Erro |
| --- | --- | --- | --- | --- |
| 20 °C e 30 °C | 3,293 kPa | +3,9% | 3,152 kPa | −0,6% |
| 15 °C e 35 °C | 3,667 kPa | +15,7% | 3,099 kPa | −2,2% |
| 10 °C e 40 °C | 4,306 kPa | +35,9% | 3,012 kPa | −5,0% |
| 5 °C e 45 °C | 5,233 kPa | +65,1% | 2,893 kPa | −8,7% |

Duplicar o intervalo de 10 para 20 graus torna o erro da reta simples quatro vezes maior. Passar primeiro aos logaritmos divide o erro por seis ou mais em todas as linhas. Mesmo assim, não salva um intervalo demasiado largo: uma reta simples entre 20 °C e 30 °C ganha à versão logarítmica entre 5 °C e 45 °C. Use as linhas mais próximas que a sua tabela tiver e só depois pense no método.

Para reproduzir o primeiro resultado logarítmico, introduza no separador «Linear» x₁ = 20, y₁ = 0.8498 (ou seja, ln 2,3392), x₂ = 30, y₂ = 1.4461 (ln 4,2467) e x = 25. Obtém 1.14795, e e elevado a esse número dá 3,152. O guia sobre o [erro da interpolação linear](/linear-interpolation-error/) (em inglês) mostra como limitar o erro quando não conhece o valor verdadeiro.

## Confirme o resultado antes de o usar

Estas verificações levam menos de um minuto e apanham a maioria dos erros de digitação.

- Está entre os dois valores de y? Um resultado interpolado está sempre. Se o seu ficar fora, escreveu mal um dado ou o alvo não está entre as duas linhas.
- Está na fração certa do caminho? No exemplo da bomba, 18 fica a 60% do caminho de 15 para 20, por isso o resultado deve ficar a 60% do caminho de 42,0 para 36,5, e 38,7 fica. Se trocar as duas alturas por engano, obtém 39,8, que passa na primeira verificação e falha nesta.
- As unidades coincidem? Os dois valores de x precisam da mesma unidade, e os dois valores de y também. Uma tabela que muda de kPa para MPa a meio dá-lhe um resultado limpo e errado.
- Arredondou cedo demais? Mantenha todos os algarismos do declive e arredonde uma única vez, no fim. Não dê ao resultado mais algarismos significativos do que a tabela tem, porque a interpolação não acrescenta uma precisão que a tabela nunca teve.

## Onde vai encontrar a interpolação

Em termodinâmica usa-a nas [tabelas de vapor](/steam-table-interpolation-calculator/), porque nenhuma tabela impressa inclui todas as temperaturas e pressões. Numa cadeira de estatística dá-lhe a [mediana e os quartis de dados agrupados](/blog/linear-interpolation-median-quartiles/), quando os valores originais já não existem e só restam as frequências de cada classe. Em finanças serve para [estimar a TIR a partir de dois VAL](/blog/irr-linear-interpolation-formula/) sem folha de cálculo. Estes guias estão em inglês.

Se tem centenas de consultas, escrevê-las uma a uma não é trabalho para esta página. Os guias de [interpolação no Excel](/interpolation-in-excel/) e de [interpolação linear em Python](/linear-interpolation-python/) (em inglês) trazem fórmulas e código que pode copiar e aplicar a uma coluna inteira.

## O que esta calculadora não faz

Trabalha com dois pontos conhecidos de cada vez, ou quatro no separador «Dupla (bilinear)». Não traça uma curva suave através de uma lista mais longa de pontos. Para isso é preciso um spline ou um polinómio, úteis quando a forma da curva entre os pontos importa, como na trajetória de uma câmara ou no perfil de uma lente.

Também não elimina o ruído. Se as suas leituras se dispersam em torno de uma tendência, uma reta que passe por duas delas carrega o erro de ambas. Ajuste uma reta a todas as leituras por regressão e leia o seu valor nessa reta. A interpolação é a melhor escolha quando confia nos pontos conhecidos e só falta o intervalo entre eles.

O separador «Dupla (bilinear)» espera uma grelha retangular, com dois valores de x, dois valores de y e um dado em cada canto. Leituras feitas em posições dispersas, como amostras de solo espalhadas por um campo, precisam de um método pensado para dados dispersos.
