import { JSDOM } from 'jsdom';
import * as React from 'react';

export const dom = new JSDOM('<!doctype html><html><body></body></html>', { url: 'http://localhost/' });

const globais = globalThis as unknown as Record<string, unknown>;
const doNavegador = [
  'window', 'document', 'navigator', 'history', 'location', 'Node', 'Element', 'HTMLElement',
  'HTMLInputElement', 'HTMLTextAreaElement', 'Event', 'CustomEvent', 'MutationObserver',
  'getComputedStyle',
];
for (const nome of doNavegador) {
  Object.defineProperty(globalThis, nome, {
    value: (dom.window as unknown as Record<string, unknown>)[nome],
    configurable: true,
    writable: true,
  });
}

globais.React = React;
globais.__VITE_ENV__ = { VITE_NUMERO_WHATSAPP: '5500000000000' };
