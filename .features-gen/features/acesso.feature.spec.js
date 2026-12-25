// Generated from: features\acesso.feature
import { test } from "../../support/bdd.js";

test.describe('Acesso à plataforma Testa aí QA', () => {

  test('Abrir a tela de login', { tag: ['@acesso'] }, async ({ Given, Then, And, page }) => { 
    await Given('que acesso a plataforma', null, { page }); 
    await Then('vejo o título "Testa aí QA - Plataforma de Teste"', null, { page }); 
    await And('vejo o botão "Entrar"', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\acesso.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":8,"tags":["@acesso"],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Dado que acesso a plataforma","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Então vejo o título \"Testa aí QA - Plataforma de Teste\"","stepMatchArguments":[{"group":{"start":14,"value":"\"Testa aí QA - Plataforma de Teste\"","children":[{"start":15,"value":"Testa aí QA - Plataforma de Teste","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":9,"gherkinStepLine":11,"keywordType":"Outcome","textWithKeyword":"E vejo o botão \"Entrar\"","stepMatchArguments":[{"group":{"start":13,"value":"\"Entrar\"","children":[{"start":14,"value":"Entrar","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end