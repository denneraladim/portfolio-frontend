export async function load(url, context, nextLoad) {
  if (url.endsWith('.scss')) {
    return {
      format: 'module',
      shortCircuit: true,
      source: 'export default new Proxy({}, { get: (_, nome) => String(nome) });',
    };
  }
  if (/\.(jpe?g|png|gif|svg|webp)$/.test(url)) {
    return { format: 'module', shortCircuit: true, source: `export default ${JSON.stringify(url)};` };
  }
  const resultado = await nextLoad(url, context);
  if (url.includes('/src/') && resultado.source) {
    resultado.source = String(resultado.source).replaceAll('import.meta.env', 'globalThis.__VITE_ENV__');
  }
  return resultado;
}
