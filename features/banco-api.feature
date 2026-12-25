@'
# language: pt
@desafio
Funcionalidade: Depósito pela API

Cenário: Adicionar saldo pela API
Dado que fiz login pela API com o usuário do .env
Quando deposito 100 reais pela API com a descrição "Adicionar Saldo"
Então a API responde com o status 201


