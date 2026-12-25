// Generated from: features\banco.feature
import { test } from "../../support/bdd.js";

test.describe('Depósito .', () => {

  test.beforeEach('Contexto', async ({ Given, page }, testInfo) => { if (testInfo.error) return;
    await Given('faça login com o usuário.env, acesso o módulo Banco qa com o usuário cadastrado.', null, { page }); 
  });
  
  test('Depósito pela Tela', { tag: ['@desafio'] }, async ({ When, Then, And, page }) => { 
    await When('na area Adicionar saldo', null, { page }); 
    await And('digito o valor de 100 reais na área valor depósito', null, { page }); 
    await And('clico em Adicionar saldo', null, { page }); 
    await Then('vejo a confirmação Saldo adicionado com sucesso.', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\banco.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":10,"pickleLine":10,"tags":["@desafio"],"steps":[{"pwStepLine":7,"gherkinStepLine":8,"keywordType":"Context","textWithKeyword":"Dado faça login com o usuário.env, acesso o módulo Banco qa com o usuário cadastrado.","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"Quando na area Adicionar saldo","stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"E digito o valor de 100 reais na área valor depósito","stepMatchArguments":[{"group":{"start":18,"value":"100"},"parameterTypeName":"int"}]},{"pwStepLine":13,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"E clico em Adicionar saldo","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"Então vejo a confirmação Saldo adicionado com sucesso.","stepMatchArguments":[]}]},
]; // bdd-data-end