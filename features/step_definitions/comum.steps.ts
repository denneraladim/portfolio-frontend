import '../support/dom.ts';
import { After, Before, Given, Then, When } from '@cucumber/cucumber';
import assert from 'node:assert/strict';

const { createElement } = await import('react');
const { cleanup, fireEvent, render, screen } = await import('@testing-library/react');
const { default: App } = await import('../../src/App.tsx');

const projeto = {
  id: 1,
  titulo: 'Projeto de teste',
  descricao: 'Descrição do projeto de teste',
  url: 'https://exemplo.com',
  url_github: 'https://github.com/exemplo/projeto',
};

let apiNoAr = true;
let abertos: string[] = [];

Before(() => {
  apiNoAr = true;
  abertos = [];
  globalThis.fetch = async () =>
    apiNoAr ? new Response(JSON.stringify([projeto])) : new Response('', { status: 500 });
  window.open = (endereco) => {
    abertos.push(String(endereco));
    return null;
  };
});

After(() => cleanup());

Given('que a API está fora do ar', () => {
  apiNoAr = false;
});

When('abro a página {string}', (caminho: string) => {
  window.history.pushState({}, '', caminho);
  render(createElement(App));
});

When('preencho {string} com {string}', (rotulo: string, valor: string) => {
  fireEvent.change(screen.getByLabelText(rotulo), { target: { value: valor } });
});

When('clico em {string}', (nome: string) => {
  fireEvent.click(screen.getByRole('button', { name: nome }));
});

Then('vejo o texto {string}', async (texto: string) => {
  await screen.findByText(texto);
});

Then('o WhatsApp abre com a mensagem de {string}', async (nome: string) => {
  await screen.findByRole('button', { name: 'Enviar via WhatsApp' });
  await new Promise((resolver) => setTimeout(resolver, 0));
  assert.equal(abertos.length, 1);
  const endereco = new URL(abertos[0]!);
  assert.equal(endereco.origin, 'https://wa.me');
  assert.match(endereco.searchParams.get('text') ?? '', new RegExp(`Meu nome é ${nome}`));
});

Then('o WhatsApp não é aberto', () => {
  assert.deepEqual(abertos, []);
});
