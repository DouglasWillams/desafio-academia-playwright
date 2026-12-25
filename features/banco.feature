# language: pt
@desafio
Funcionalidade: Depósito .
  Como qa quero testar a Funcionalidade 
  do deposito pela tela, e conferir a mensagem de sucesso.

Contexto:
    Dado faça login com o usuário.env, acesso o módulo Banco qa com o usuário cadastrado.

    Cenário: Depósito pela Tela
    Quando na area Adicionar saldo
    E digito o valor de 100 reais na área valor depósito
    E clico em Adicionar saldo
    Então vejo a confirmação Saldo adicionado com sucesso.