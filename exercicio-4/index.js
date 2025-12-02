const touristsName = prompt("insira o nome do turista: ")
let questionAboutTheCity = prompt("o turista já visitou alguma cidade? (sim/não)").toLowerCase()

let numberOfVisitedCities = 0
let visitedCities = " "

while(questionAboutTheCity === "sim") {
  numberOfVisitedCities++
  const questionAboutTheNameOfTheCity = prompt("insira o nome da cidade visitada :")
  visitedCities += questionAboutTheNameOfTheCity + ", "
  questionAboutTheCity = prompt("o turista já visitou outra cidade? (sim/não)").toLowerCase()

}

alert(
  "nome do turista: " + touristsName + "\n" +
  "quantidades de cidades visitadas: " + numberOfVisitedCities + "\n" +
  "cidades visitadas pelo turista: " + visitedCities
)

/* dia - 3

bitcode -

Estruturas Condicionais: Switch -


permite criar blocos condicionais com if, porem com uma estrutura que avalia uma expressão e testa o resultado contra vários casos, executando os casos correspondentes.

switch (expressão) {

caso "a" : faça uma coisa
 // ...
caso "b" : faça outra coisa e pare
// ...
break
case "c" : faça mais outra coisa
// ...
default: por padrão faça algo sempre
// ...
}

curso em video- 

primeiros passos js 

antes de começar 

voce não vai aprender a programar so vendo, ira aprender praticando

como aprender?

assistir comm foco
praticar
anotações
leitura sobre javascript e códigos 
pense em projetos proprios

 bibliografia e referencias 

developer.mozilla.org
ecma-international.org

one bit code - 

estrutura de repetição : WHILE

estrutura de repetição serve para executar um mesmo bloco de código varias vezes

ENQUANTO/while(condição) {
// FAÇA algo varias vezes ...
}


curso em video- 

o básico do básico hahaha 

olá mundo !
 */
