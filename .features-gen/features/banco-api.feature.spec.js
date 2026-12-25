// Generated from: features\banco-api.feature
import { test } from "../../support/bdd.js";

test.describe('Depósito pela API', () => {

  test('Adicionar saldo pela API', { tag: ['@\'', '@desafio'] }, async ({ Given, When, Then, ctx, request }) => { 
    await Given('que fiz login pela API com o usuário do .env', null, { ctx, request }); 
    await When('deposito 100 reais pela API com a descrição "Adicionar Saldo"', null, { ctx, request }); 
    await Then('a API responde com o status 201', null, { ctx }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\banco-api.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":6,"tags":["@'","@desafio"],"steps":[{"pwStepLine":7,"gherkinStepLine":7,"keywordType":"Context","textWithKeyword":"Dado que fiz login pela API com o usuário do .env","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"Quando deposito 100 reais pela API com a descrição \"Adicionar Saldo\"","stepMatchArguments":[{"group":{"start":9,"value":"100"},"parameterTypeName":"int"},{"group":{"start":44,"value":"\"Adicionar Saldo\"","children":[{"start":45,"value":"Adicionar Saldo","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":9,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Então a API responde com o status 201","stepMatchArguments":[{"group":{"start":28,"value":"201"},"parameterTypeName":"int"}]}]},
]; // bdd-data-end