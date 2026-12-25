// Generated from: features\cadastro.feature
import { test } from "../../support/bdd.js";

test.describe('Cadastro de usuário', () => {

  test.beforeEach('Contexto', async ({ Given, And, page }, testInfo) => { if (testInfo.error) return;
    await Given('que acesso a plataforma', null, { page }); 
    await And('abro o formulário de cadastro', null, { page }); 
  });
  
  test('Cadastro com sucesso', { tag: ['@cadastro'] }, async ({ When, Then, And, ctx, page }) => { 
    await When('preencho o cadastro com dados válidos', null, { ctx, page }); 
    await And('envio o cadastro', null, { page }); 
    await Then('vejo a confirmação do cadastro com o meu nome', null, { ctx, page }); 
    await And('fecho a confirmação do cadastro', null, { page }); 
    await And('vejo a saudação com o meu nome', null, { ctx, page }); 
  });

  test('Cadastro sem aceitar os termos', { tag: ['@cadastro'] }, async ({ When, Then, And, ctx, page }) => { 
    await When('preencho o cadastro sem aceitar os termos', null, { ctx, page }); 
    await And('envio o cadastro', null, { page }); 
    await Then('vejo a mensagem "Você precisa aceitar os termos para cadastrar."', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\cadastro.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":11,"pickleLine":12,"tags":["@cadastro"],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Dado que acesso a plataforma","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"E abro o formulário de cadastro","isBg":true,"stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"Quando preencho o cadastro com dados válidos","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":14,"keywordType":"Action","textWithKeyword":"E envio o cadastro","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":15,"keywordType":"Outcome","textWithKeyword":"Então vejo a confirmação do cadastro com o meu nome","stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":16,"keywordType":"Outcome","textWithKeyword":"E fecho a confirmação do cadastro","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":17,"keywordType":"Outcome","textWithKeyword":"E vejo a saudação com o meu nome","stepMatchArguments":[]}]},
  {"pwTestLine":19,"pickleLine":19,"tags":["@cadastro"],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Dado que acesso a plataforma","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"E abro o formulário de cadastro","isBg":true,"stepMatchArguments":[]},{"pwStepLine":20,"gherkinStepLine":20,"keywordType":"Action","textWithKeyword":"Quando preencho o cadastro sem aceitar os termos","stepMatchArguments":[]},{"pwStepLine":21,"gherkinStepLine":21,"keywordType":"Action","textWithKeyword":"E envio o cadastro","stepMatchArguments":[]},{"pwStepLine":22,"gherkinStepLine":22,"keywordType":"Outcome","textWithKeyword":"Então vejo a mensagem \"Você precisa aceitar os termos para cadastrar.\"","stepMatchArguments":[{"group":{"start":16,"value":"\"Você precisa aceitar os termos para cadastrar.\"","children":[{"start":17,"value":"Você precisa aceitar os termos para cadastrar.","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end