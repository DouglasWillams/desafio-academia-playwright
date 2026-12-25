// Generated from: features\front-api.feature
import { test } from "../../support/bdd.js";

test.describe('Massa de teste criada pela API', () => {

  test('Usuário criado pela API entra pela tela', { tag: ['@front-api'] }, async ({ Given, When, Then, And, ctx, page, request }) => { 
    await Given('que cadastrei um novo usuário pela API', null, { ctx, request }); 
    await And('que acesso a plataforma', null, { page }); 
    await When('faço login com o usuário criado', null, { ctx, page }); 
    await Then('vejo a saudação com o meu nome', null, { ctx, page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\front-api.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":8,"tags":["@front-api"],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Dado que cadastrei um novo usuário pela API","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"E que acesso a plataforma","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"Quando faço login com o usuário criado","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":12,"keywordType":"Outcome","textWithKeyword":"Então vejo a saudação com o meu nome","stepMatchArguments":[]}]},
]; // bdd-data-end