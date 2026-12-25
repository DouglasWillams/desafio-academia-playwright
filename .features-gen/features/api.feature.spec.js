// Generated from: features\api.feature
import { test } from "../../support/bdd.js";

test.describe('API da plataforma Testa aí QA', () => {

  test('Cadastrar um usuário pela API', { tag: ['@api'] }, async ({ When, Then, And, ctx, request }) => { 
    await When('cadastro um novo usuário pela API', null, { ctx, request }); 
    await Then('a API responde com o status 201', null, { ctx }); 
    await And('a resposta traz a mensagem "Usuário cadastrado com sucesso. Agora faça login."', null, { ctx }); 
  });

  test('Não cadastrar o mesmo e-mail duas vezes', { tag: ['@api'] }, async ({ Given, When, Then, And, ctx, request }) => { 
    await Given('que cadastrei um novo usuário pela API', null, { ctx, request }); 
    await When('cadastro o mesmo usuário novamente pela API', null, { ctx, request }); 
    await Then('a API responde com o status 409', null, { ctx }); 
    await And('a resposta traz a mensagem "Já existe um usuário cadastrado com este e-mail."', null, { ctx }); 
  });

  test('Login pela API devolve um token', { tag: ['@api'] }, async ({ Given, When, Then, And, ctx, request }) => { 
    await Given('que cadastrei um novo usuário pela API', null, { ctx, request }); 
    await When('faço login pela API', null, { ctx, request }); 
    await Then('a API responde com o status 200', null, { ctx }); 
    await And('a resposta traz um token de acesso', null, { ctx }); 
  });

  test('Consultar a conta com token', { tag: ['@api'] }, async ({ Given, When, Then, And, ctx, request }) => { 
    await Given('que cadastrei um novo usuário pela API', null, { ctx, request }); 
    await And('faço login pela API', null, { ctx, request }); 
    await When('consulto a minha conta pela API', null, { ctx, request }); 
    await Then('a API responde com o status 200', null, { ctx }); 
    await And('o saldo da conta é 5000', null, { ctx }); 
  });

  test('Consultar a conta sem token', { tag: ['@api'] }, async ({ When, Then, And, ctx, request }) => { 
    await When('consulto a conta pela API sem token', null, { ctx, request }); 
    await Then('a API responde com o status 401', null, { ctx }); 
    await And('a resposta traz a mensagem "Token ausente, inválido ou expirado."', null, { ctx }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\api.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":8,"tags":["@api"],"steps":[{"pwStepLine":7,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"Quando cadastro um novo usuário pela API","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Então a API responde com o status 201","stepMatchArguments":[{"group":{"start":28,"value":"201"},"parameterTypeName":"int"}]},{"pwStepLine":9,"gherkinStepLine":11,"keywordType":"Outcome","textWithKeyword":"E a resposta traz a mensagem \"Usuário cadastrado com sucesso. Agora faça login.\"","stepMatchArguments":[{"group":{"start":27,"value":"\"Usuário cadastrado com sucesso. Agora faça login.\"","children":[{"start":28,"value":"Usuário cadastrado com sucesso. Agora faça login.","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":12,"pickleLine":13,"tags":["@api"],"steps":[{"pwStepLine":13,"gherkinStepLine":14,"keywordType":"Context","textWithKeyword":"Dado que cadastrei um novo usuário pela API","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":15,"keywordType":"Action","textWithKeyword":"Quando cadastro o mesmo usuário novamente pela API","stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":16,"keywordType":"Outcome","textWithKeyword":"Então a API responde com o status 409","stepMatchArguments":[{"group":{"start":28,"value":"409"},"parameterTypeName":"int"}]},{"pwStepLine":16,"gherkinStepLine":17,"keywordType":"Outcome","textWithKeyword":"E a resposta traz a mensagem \"Já existe um usuário cadastrado com este e-mail.\"","stepMatchArguments":[{"group":{"start":27,"value":"\"Já existe um usuário cadastrado com este e-mail.\"","children":[{"start":28,"value":"Já existe um usuário cadastrado com este e-mail.","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":19,"pickleLine":19,"tags":["@api"],"steps":[{"pwStepLine":20,"gherkinStepLine":20,"keywordType":"Context","textWithKeyword":"Dado que cadastrei um novo usuário pela API","stepMatchArguments":[]},{"pwStepLine":21,"gherkinStepLine":21,"keywordType":"Action","textWithKeyword":"Quando faço login pela API","stepMatchArguments":[]},{"pwStepLine":22,"gherkinStepLine":22,"keywordType":"Outcome","textWithKeyword":"Então a API responde com o status 200","stepMatchArguments":[{"group":{"start":28,"value":"200"},"parameterTypeName":"int"}]},{"pwStepLine":23,"gherkinStepLine":23,"keywordType":"Outcome","textWithKeyword":"E a resposta traz um token de acesso","stepMatchArguments":[]}]},
  {"pwTestLine":26,"pickleLine":25,"tags":["@api"],"steps":[{"pwStepLine":27,"gherkinStepLine":26,"keywordType":"Context","textWithKeyword":"Dado que cadastrei um novo usuário pela API","stepMatchArguments":[]},{"pwStepLine":28,"gherkinStepLine":27,"keywordType":"Context","textWithKeyword":"E faço login pela API","stepMatchArguments":[]},{"pwStepLine":29,"gherkinStepLine":28,"keywordType":"Action","textWithKeyword":"Quando consulto a minha conta pela API","stepMatchArguments":[]},{"pwStepLine":30,"gherkinStepLine":29,"keywordType":"Outcome","textWithKeyword":"Então a API responde com o status 200","stepMatchArguments":[{"group":{"start":28,"value":"200"},"parameterTypeName":"int"}]},{"pwStepLine":31,"gherkinStepLine":30,"keywordType":"Outcome","textWithKeyword":"E o saldo da conta é 5000","stepMatchArguments":[{"group":{"start":19,"value":"5000"},"parameterTypeName":"int"}]}]},
  {"pwTestLine":34,"pickleLine":32,"tags":["@api"],"steps":[{"pwStepLine":35,"gherkinStepLine":33,"keywordType":"Action","textWithKeyword":"Quando consulto a conta pela API sem token","stepMatchArguments":[]},{"pwStepLine":36,"gherkinStepLine":34,"keywordType":"Outcome","textWithKeyword":"Então a API responde com o status 401","stepMatchArguments":[{"group":{"start":28,"value":"401"},"parameterTypeName":"int"}]},{"pwStepLine":37,"gherkinStepLine":35,"keywordType":"Outcome","textWithKeyword":"E a resposta traz a mensagem \"Token ausente, inválido ou expirado.\"","stepMatchArguments":[{"group":{"start":27,"value":"\"Token ausente, inválido ou expirado.\"","children":[{"start":28,"value":"Token ausente, inválido ou expirado.","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end