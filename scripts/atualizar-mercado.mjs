// Atualiza os indicadores da landing page a partir das fontes oficiais:  npm run mercado
import { writeFile } from 'node:fs/promises';

const br = (d) => d.toLocaleDateString('pt-BR');
const baixar = async (url) => {
  const r = await fetch(url, { signal: AbortSignal.timeout(60000) });
  if (!r.ok) throw new Error(`${r.status} em ${url}`);
  return r.text();
};
const sgs = async (serie, query) => JSON.parse(await baixar(`https://api.bcb.gov.br/dados/serie/bcdata.sgs.${serie}/dados${query}`));
const ultimo = (serie, n = 1) => sgs(serie, `/ultimos/${n}?formato=json`);
const mes = (data) => {
  const [, m, a] = data.split('/');
  return `${['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'][m - 1]}/${a}`;
};

const hoje = new Date();
const selic = await sgs(432, `?formato=json&dataInicial=01/01/${hoje.getFullYear() - 1}&dataFinal=${br(hoje)}`);
const [pj] = await ultimo(20718);
const [euro] = await ultimo(21619); // euro, venda

const inicioFed = new Date(hoje - 20 * 864e5).toISOString().slice(0, 10);
const fed = (await baixar(`https://fred.stlouisfed.org/graph/fredgraph.csv?id=DFEDTARU&cosd=${inicioFed}`)).trim().split('\n').at(-1).split(',');
const bce = (await baixar('https://data-api.ecb.europa.eu/service/data/FM/D.U2.EUR.4F.KR.DFR.LEV?lastNObservations=1&format=csvdata')).trim().split('\n').map((l) => l.split(','));

const dados = {
  consultadoEm: br(hoje),
  selic: { valor: Number(selic.at(-1).valor) },
  empresas: { valor: Number(pj.valor), ref: mes(pj.data) },
  fed: { valor: Number(fed[1]) },
  bce: { valor: Number(bce[1][bce[0].indexOf('OBS_VALUE')]) },
  euro: { valor: Number(euro.valor), ref: euro.data },
};
await writeFile(new URL('../src/data/mercado.json', import.meta.url), `${JSON.stringify(dados)}\n`);
console.log('Indicadores atualizados:', dados);
