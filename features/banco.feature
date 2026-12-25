# language: pt
@desafio
Funcionalidade: Depósito pela tela.
  Como qa quero testar a Funcionalidade 
  da tela deposito, e conferir a mensagem de sucesso.

Contexto:
    Dado faça login com o usuário.env, acesso o módulo Banco qa com o usuário cadastrado.

    Cenário: Depósito
    Quando na area Adicionar saldo
    E digito o valor de 100 reais na área valor depósito
    E clico em Adicionar saldo
    Então vejo a confirmação Saldo adicionado com sucesso.