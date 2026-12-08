// Monta um nível a partir do texto-fonte (que NÃO vai para o repositório).
//
//   node ferramentas/selar.mjs fonte.json|fonte.mjs       -> niveis/inicio.json (nível aberto)
//   node ferramentas/selar.mjs fonte.json --chave CHAVE   -> niveis/<id>.bin (nível cifrado)
//
// A CHAVE é a resposta do enigma do nível ANTERIOR. O nome do arquivo sai da
// própria chave, então o repositório não guarda lista de níveis.
import { readFile, writeFile } from 'node:fs/promises';
import { webcrypto as crypto } from 'node:crypto';
import path from 'node:path';

const SAL = 'trilha-bcc/v1';
const ITERACOES = 250000;
const normalizarChave = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '')
  .toUpperCase().replace(/[^A-Z0-9]/g, '');
const embaralhar = (obj) => {
  const u = new TextEncoder().encode(JSON.stringify(obj));
  return Buffer.from(u.map((b) => b ^ 0x5a)).toString('base64');
};

function preparar(fonte) {
  const n = structuredClone(fonte);
  const ex = (e) => {
    const { respostas, gabarito, erros, ...resto } = e;
    return { ...resto, segredo: embaralhar({ respostas: respostas || [], gabarito, erros: erros || [] }) };
  };
  if (n.minimo) n.minimo = n.minimo.map(ex);
  if (n.extras) n.extras = n.extras.map(ex);
  if (n.caixinhas) n.caixinhas = embaralhar(n.caixinhas);
  return n;
}

async function derivar(chave) {
  const enc = new TextEncoder();
  const base = await crypto.subtle.importKey('raw', enc.encode(normalizarChave(chave)), 'PBKDF2', false, ['deriveBits']);
  const bits = new Uint8Array(await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(SAL), iterations: ITERACOES }, base, 384));
  const k = await crypto.subtle.importKey('raw', bits.slice(0, 32), 'AES-GCM', false, ['encrypt']);
  return { k, id: Buffer.from(bits.slice(32)).toString('hex') };
}

const [, , arquivo, ...resto] = process.argv;
if (!arquivo) { console.error('uso: node ferramentas/selar.mjs fonte.json [--chave CHAVE]'); process.exit(1); }
const i = resto.indexOf('--chave');
const chave = i >= 0 ? resto[i + 1] : null;
const raiz = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const fonte = arquivo.endsWith('.mjs')
  ? (await import(path.resolve(arquivo))).default
  : JSON.parse(await readFile(arquivo, 'utf8'));
const nivel = preparar(fonte);

if (!chave) {
  await writeFile(path.join(raiz, 'niveis', 'inicio.json'), JSON.stringify(nivel));
  console.log('ok: niveis/inicio.json');
} else {
  const { k, id } = await derivar(chave);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const cifra = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, k, new TextEncoder().encode(JSON.stringify(nivel))));
  await writeFile(path.join(raiz, 'niveis', `${id}.bin`), Buffer.concat([iv, cifra]));
  console.log(`ok: niveis/${id}.bin`);
}
