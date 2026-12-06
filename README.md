![](https://angular.io/assets/images/logos/angular/logo-nav@2x.png)

# Meus Estudos do Framework Angular


## Instalação do Angular CLI

    npm install -g @angular/cli


## Criando um projeto com Angular CLI

    ng new my-app


## Rodando a aplicação


    npm start

ou

    ng serve


## Tela inicial

![](img/Captura%20de%20tela%20de%202021-02-19%2020-14-01.png)


## Adicionando Material ao Projeto

    ng add @angular/material


## Criando um componente Angular

    ng g c components/meuComponente
## Executar as duas versões do exercício

Use Node.js 24. Tanto na raiz como em `frontend/`, rode `npm ci`, `npm start`
para o servidor local, `npm run build` para gerar o bundle e
`npm test -- --watch=false` para os testes unitários com Vitest.
Os exemplos de E2E do Protractor ficaram como referência histórica;
o executor descontinuado não é mais instalado.
