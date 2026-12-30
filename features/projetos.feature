# language: pt
Funcionalidade: Projetos
  Os projetos mostrados no site vêm da API.

  Cenário: Ver os projetos
    Quando abro a página "/projetos"
    Então vejo o texto "Descrição do projeto de teste"

  Cenário: API fora do ar mostra um aviso
    Dado que a API está fora do ar
    Quando abro a página "/projetos"
    Então vejo o texto "Não foi possível carregar os projetos."
