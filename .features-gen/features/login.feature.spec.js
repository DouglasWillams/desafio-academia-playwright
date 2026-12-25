// Generated from: features\login.feature
import { test } from "../../support/bdd.js";

test.describe('Login na plataforma Testa aí QA', () => {

  test.beforeEach('Contexto', async ({ Given, page }, testInfo) => { if (testInfo.error) return;
    await Given('que acesso a plataforma', null, { page }); 
  });
  
  test('Login com sucesso', { tag: ['@login'] }, async ({ When, Then, page }) => { 
    await When('faço login com o meu usuário do arquivo .env', null, { page }); 
    await Then('vejo a página inicial da plataforma', null, { page }); 
  });

  test.describe('Login inválido: <situacao>', () => {

    test('Login inválido: senha errada', { tag: ['@login'] }, async ({ When, Then, page }) => { 
      await When('faço login com o e-mail "academia.aluno@teste.com" e a senha "Errada123"', null, { page }); 
      await Then('vejo a mensagem "Usuário ou senha inválidos."', null, { page }); 
    });

    test('Login inválido: e-mail vazio', { tag: ['@login'] }, async ({ When, Then, page }) => { 
      await When('faço login com o e-mail "" e a senha "Senha123"', null, { page }); 
      await Then('vejo a mensagem "E-mail é obrigatório."', null, { page }); 
    });

    test('Login inválido: senha vazia', { tag: ['@login'] }, async ({ When, Then, page }) => { 
      await When('faço login com o e-mail "academia.aluno@teste.com" e a senha ""', null, { page }); 
      await Then('vejo a mensagem "Senha é obrigatório."', null, { page }); 
    });

  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\login.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":10,"pickleLine":11,"tags":["@login"],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Dado que acesso a plataforma","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"Quando faço login com o meu usuário do arquivo .env","stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":13,"keywordType":"Outcome","textWithKeyword":"Então vejo a página inicial da plataforma","stepMatchArguments":[]}]},
  {"pwTestLine":17,"pickleLine":21,"tags":["@login"],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Dado que acesso a plataforma","isBg":true,"stepMatchArguments":[]},{"pwStepLine":18,"gherkinStepLine":16,"keywordType":"Action","textWithKeyword":"Quando faço login com o e-mail \"academia.aluno@teste.com\" e a senha \"Errada123\"","stepMatchArguments":[{"group":{"start":24,"value":"\"academia.aluno@teste.com\"","children":[{"start":25,"value":"academia.aluno@teste.com","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":61,"value":"\"Errada123\"","children":[{"start":62,"value":"Errada123","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":19,"gherkinStepLine":17,"keywordType":"Outcome","textWithKeyword":"Então vejo a mensagem \"Usuário ou senha inválidos.\"","stepMatchArguments":[{"group":{"start":16,"value":"\"Usuário ou senha inválidos.\"","children":[{"start":17,"value":"Usuário ou senha inválidos.","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":22,"pickleLine":22,"tags":["@login"],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Dado que acesso a plataforma","isBg":true,"stepMatchArguments":[]},{"pwStepLine":23,"gherkinStepLine":16,"keywordType":"Action","textWithKeyword":"Quando faço login com o e-mail \"\" e a senha \"Senha123\"","stepMatchArguments":[{"group":{"start":24,"value":"\"\"","children":[{"start":25,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":37,"value":"\"Senha123\"","children":[{"start":38,"value":"Senha123","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":24,"gherkinStepLine":17,"keywordType":"Outcome","textWithKeyword":"Então vejo a mensagem \"E-mail é obrigatório.\"","stepMatchArguments":[{"group":{"start":16,"value":"\"E-mail é obrigatório.\"","children":[{"start":17,"value":"E-mail é obrigatório.","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":27,"pickleLine":23,"tags":["@login"],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Context","textWithKeyword":"Dado que acesso a plataforma","isBg":true,"stepMatchArguments":[]},{"pwStepLine":28,"gherkinStepLine":16,"keywordType":"Action","textWithKeyword":"Quando faço login com o e-mail \"academia.aluno@teste.com\" e a senha \"\"","stepMatchArguments":[{"group":{"start":24,"value":"\"academia.aluno@teste.com\"","children":[{"start":25,"value":"academia.aluno@teste.com","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":61,"value":"\"\"","children":[{"start":62,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":29,"gherkinStepLine":17,"keywordType":"Outcome","textWithKeyword":"Então vejo a mensagem \"Senha é obrigatório.\"","stepMatchArguments":[{"group":{"start":16,"value":"\"Senha é obrigatório.\"","children":[{"start":17,"value":"Senha é obrigatório.","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end