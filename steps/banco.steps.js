
import { expect } from '@playwright/test';
import { Given, When, Then } from '../support/bdd.js';
import { UsuariosApi } from '../api/UsuariosApi.js';
import { ContaApi } from '../api/ContaApi.js';


Given('que fiz login pela API com o usuário do .env', async ({ request, ctx }) => {
  const usuariosApi = new UsuariosApi(request);

  const resposta = await usuariosApi.login(
    process.env.USUARIO_EMAIL,
    process.env.USUARIO_SENHA
  );

  expect(resposta.status()).toBe(200);

  const corpo = await resposta.json();
  ctx.token = corpo.accessToken;

  expect(ctx.token).toBeTruthy();
});

When('deposito {int} reais pela API com a descrição {string}', async ({ request, ctx }, valor, descricao) => {
  const contaApi = new ContaApi(request);

  ctx.resposta = await contaApi.depositar(ctx.token, valor, descricao);
  ctx.corpo = await ctx.resposta.json();
});

// CENÁRIO 1 - DEPÓSITO PELA TELA

Given('faça login com o usuário.env, acesso o módulo Banco qa com o usuário cadastrado.', async ({ page }) => {
  await page.goto('/');

  await page.getByLabel('E-mail').fill(process.env.USUARIO_EMAIL);
  await page.getByLabel('Senha').fill(process.env.USUARIO_SENHA);

  await page.getByRole('button', { name: 'Entrar' }).click();
  await page.getByTestId('module-btn-banking').click();
});

When('na area Adicionar saldo', async ({ page }) => {
  await expect(
    page.getByRole('heading', { name: 'Adicionar saldo' })
  ).toBeVisible();
});

When('digito o valor de {int} reais na área valor depósito', async ({ page }, valor) => {
  await page.getByTestId('deposit-amount').fill(String(valor));
});

When('clico em Adicionar saldo', async ({ page }) => {
  await page.getByTestId('deposit-submit').click();
});

Then('vejo a confirmação Saldo adicionado com sucesso.', async ({ page }) => {
  await expect(
    page.getByTestId('banking-feedback')
  ).toContainText('Saldo adicionado com sucesso');
});

// VALIDAÇÕES DA API

Then('a API responde com status {int}', async ({ ctx }, status) => {
  expect(ctx.resposta.status()).toBe(status);
});

Then('a resposta da API contém a mensagem {string}', async ({ ctx }, mensagem) => {
  expect(ctx.corpo.message).toBe(mensagem);
});
