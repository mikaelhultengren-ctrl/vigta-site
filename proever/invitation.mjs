/* N797: siden til den inviterede, vigta.app/i/<nøgle>. Alle svar er efterlignede. Alt andet end den lokale server og den
   efterlignede adresse afvises og gør prøven rød, så intet kan nå drift. Kun én del: node invitation.mjs <ord fra navnet> */
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { chromium } from 'playwright-core';
import jsqr from 'jsqr';
import { PNG } from 'pngjs';
import { ROD, startServer } from './server.mjs';

const NOEGLE = '0123456789abcdef'.repeat(4);
const OPSLAG = 'https://api.vigta.app/rest/v1/rpc/ff_invite_preview';
const LOUISE = [{ liste: 'Sommerhuset', afsender: 'Louise', rolle: 'editor' }];
const UA = {
  iphone: 'Mozilla/5.0 (iPhone; CPU iPhone OS 26_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.1 Mobile/15E148 Safari/604.1',
  android: 'Mozilla/5.0 (Linux; Android 16; SM-A266B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36',
  computer: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36',
};
const RAMME = { iphone: { width: 390, height: 844 }, android: { width: 390, height: 844 }, computer: { width: 1280, height: 900 } };

const server = await startServer();
const browser = await chromium.launch({ channel: 'chrome', headless: true });

/** Åbner siden med et efterlignet svar. `svar`: en liste (200), { status, data }, 'net' (ingen forbindelse) eller 'tavs'. */
async function aabn(svar, { enhed = 'iphone', sti = `/i/${NOEGLE}`, sprog = 'da-DK', bredde, kopi, udenCsp } = {}) {
  const ctx = await browser.newContext({ userAgent: UA[enhed], viewport: { ...RAMME[enhed], ...(bredde && { width: bredde }) }, locale: sprog, bypassCSP: !!udenCsp, permissions: ['clipboard-read', 'clipboard-write'] });
  const s = { svar, opslag: [], kald: [], fremmede: [], fejl: [] };
  await ctx.route('**/*', async (rute) => {
    const r = rute.request();
    s.kald.push({ url: r.url(), type: r.resourceType(), henviser: (await r.allHeaders()).referer });
    if (r.url().startsWith(server.adresse)) {
      if (kopi && r.url().endsWith('/invitation/opsaetning.js')) {
        const fil = await readFile(join(ROD, 'invitation/opsaetning.js'), 'utf8');
        return rute.fulfill({ contentType: 'text/javascript', body: fil.replace('kopiLink: false', 'kopiLink: true') });
      }
      return rute.continue();
    }
    if (r.url() !== OPSLAG) { s.fremmede.push(r.url()); return rute.abort(); }
    const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' };
    if (r.method() === 'OPTIONS') return rute.fulfill({ status: 204, headers: cors });
    s.opslag.push({ metode: r.method(), krop: r.postDataJSON(), hoveder: r.headers() });
    if (s.svar === 'net') return rute.abort('internetdisconnected');
    if (s.svar === 'tavs') return;
    const { status = 200, data } = Array.isArray(s.svar) ? { data: s.svar } : s.svar;
    return rute.fulfill({ status, headers: cors, contentType: 'application/json', body: JSON.stringify(data) });
  });
  const side = await ctx.newPage();
  side.on('pageerror', (e) => s.fejl.push(String(e)));
  await side.goto(server.adresse + sti);
  return Object.assign(s, { side, ctx, klar: () => side.locator('#invitation h1').waitFor({ timeout: 4000 }) });
}
const tekst = (s) => s.side.locator('#invitation').innerText();
const h1 = (s) => s.side.locator('#invitation h1').innerText();
const har = async (s, ...ord) => { const t = await tekst(s); for (const o of ord) assert.ok(t.includes(o), `mangler "${o}" i:\n${t}`); };
const harIkke = async (s, ...ord) => { const t = await tekst(s); for (const o of ord) assert.ok(!t.includes(o), `må ikke vise "${o}"`); };

const proever = [];
const proeve = (navn, goer) => proever.push({ navn, goer });

// De seks tilstande
proeve('tilstand 1: iPhone, rollen redigere', async () => {
  const s = await aabn(LOUISE); await s.klar();
  assert.equal(await h1(s), 'Du er inviteret til listen Sommerhuset');
  await har(s, 'Fra Louise', 'Du kan tilføje, rette og klare opgaver.', '1. Hent Vigta', 'App Store', '2. Tryk på linket igen', 'Koster det noget?', 'Vigta udgives af Exekio');
  await harIkke(s, 'Google Play', 'Scan koden');
  return s;
});
proeve('tilstand 2: Android, rollen kan se', async () => {
  const s = await aabn([{ ...LOUISE[0], rolle: 'viewer' }], { enhed: 'android' }); await s.klar();
  await har(s, 'Du kan se opgaverne, men ikke ændre dem.', 'Google Play');
  await harIkke(s, 'App Store', 'Du kan tilføje');
  assert.equal(await s.side.locator('a:has-text("Google Play")').getAttribute('href'), 'https://play.google.com/store/apps/details?id=dk.exekio.vigta');
  return s;
});
proeve('tilstand 3: begge navne mangler', async () => {
  const s = await aabn([{ liste: 'en delt liste', afsender: null, rolle: 'editor' }]); await s.klar();
  assert.equal(await h1(s), 'Du er inviteret til en delt liste');
  await harIkke(s, 'Fra ');
  return s;
});
proeve('tilstand 3: kun fornavnet mangler', async () => {
  const s = await aabn([{ ...LOUISE[0], afsender: '' }]); await s.klar();
  assert.equal(await h1(s), 'Du er inviteret til listen Sommerhuset');
  await harIkke(s, 'Fra ');
  return s;
});
proeve('tilstand 3: kun listenavnet mangler', async () => {
  const s = await aabn([{ ...LOUISE[0], liste: null }]); await s.klar();
  assert.equal(await h1(s), 'Du er inviteret til en delt liste');
  await har(s, 'Fra Louise');
  return s;
});
proeve('tilstand 4: computer med begge butikker og QR-kode, der kan læses', async () => {
  const s = await aabn(LOUISE, { enhed: 'computer' }); await s.klar();
  await har(s, 'App Store', 'Google Play', 'Åbn på din telefon', 'Scan koden, og hent Vigta. Scan igen, og sig ja.');
  await harIkke(s, 'Tryk på linket igen');
  const b = PNG.sync.read(await s.side.locator('#invitation .qr').screenshot());
  assert.equal(jsqr(new Uint8ClampedArray(b.data), b.width, b.height)?.data, `https://vigta.app/i/${NOEGLE}`);
  return s;
});
proeve('tilstand 5: ugyldig, brugt, udløbet eller trukket tilbage', async () => {
  const s = await aabn([]); await s.klar();
  assert.equal(await h1(s), 'Invitationen virker ikke længere');
  await har(s, 'Linket er brugt, udløbet eller trukket tilbage. Bed om et nyt.', 'Har du sagt ja, ligger listen i Vigta.');
  assert.equal(await s.side.locator('a:has-text("Se, hvad Vigta er")').getAttribute('href'), '/da/');
  return s;
});
proeve('tilstand 5: en nøgle, der ikke kan være en nøgle, slås ikke op', async () => {
  for (const sti of ['/i/', '/i/abc', `/i/${NOEGLE}0`]) {
    const s = await aabn(LOUISE, { sti }); await s.klar();
    assert.equal(await h1(s), 'Invitationen virker ikke længere');
    assert.equal(s.opslag.length, 0);
    await s.ctx.close();
  }
});
proeve('tilstand 6: grænsen på 10 opslag, og prøv igen virker', async () => {
  const s = await aabn({ status: 500, data: { code: '54000', message: 'FF: for mange forsøg - vent et øjeblik, og prøv igen' } }); await s.klar();
  assert.equal(await h1(s), 'Vi kan ikke hente invitationen lige nu');
  await har(s, 'Vent et minut, og prøv igen.');
  assert.equal(s.opslag.length, 1, 'siden må ikke selv prøve igen');
  s.svar = LOUISE;
  await s.side.getByRole('button', { name: 'Prøv igen' }).click();
  await s.side.locator('h1:has-text("Sommerhuset")').waitFor({ timeout: 4000 });
  assert.equal(s.opslag.length, 2);
  return s;
});
proeve('tilstand 6: ingen forbindelse, uventet svar og fejl fra serveren', async () => {
  for (const svar of ['net', { status: 503, data: {} }, { status: 200, data: { a: 1 } }, { status: 429, data: {} }]) {
    const s = await aabn(svar); await s.klar();
    assert.equal(await h1(s), 'Vi kan ikke hente invitationen lige nu');
    await s.ctx.close();
  }
});
proeve('tilstand 6: serveren svarer aldrig', async () => {
  const s = await aabn('tavs');
  await s.side.locator('#invitation h1').waitFor({ timeout: 13000 });
  assert.equal(await h1(s), 'Vi kan ikke hente invitationen lige nu');
  return s;
});

// Krav 1: ét opslag, intet andet
proeve('krav 1: præcis ét opslag med nøglen i kroppen, og ingen andre kald', async () => {
  const s = await aabn(LOUISE); await s.klar(); await s.side.waitForTimeout(500);
  assert.equal(s.opslag.length, 1);
  assert.equal(s.opslag[0].metode, 'POST');
  assert.deepEqual(s.opslag[0].krop, { noegle: NOEGLE });
  assert.match(s.opslag[0].hoveder.apikey ?? '', /^sb_publishable_/);
  return s;
});
proeve('krav 1: kun de tre felter vises, også når serveren sender mere', async () => {
  const s = await aabn([{ ...LOUISE[0], email: 'louise@eksempel.dk', efternavn: 'Holm' }]); await s.klar();
  assert.ok(!(await s.side.content()).match(/louise@|Holm/));
  return s;
});
proeve('krav 1: siden kender hverken accept eller login', async () => {
  for (const f of ['invitation.js', 'start.js', 'opsaetning.js']) {
    const k = await readFile(join(ROD, 'invitation', f), 'utf8');
    assert.ok(!/ff_accept|ff_invite_revoke|auth\/v1|localStorage|sessionStorage|document\.cookie/.test(k), f);
  }
});
proeve('krav 1: navne sættes ind som tekst, aldrig som HTML', async () => {
  const ondt = '<img src=x onerror="window.ramt=1"><b>x</b>';
  for (const enhed of ['iphone', 'computer']) {
    const s = await aabn([{ liste: ondt, afsender: ondt, rolle: 'editor' }], { enhed }); await s.klar(); await s.side.waitForTimeout(200);
    assert.equal(await h1(s), `Du er inviteret til listen ${ondt}`);
    assert.equal(await s.side.evaluate(() => window.ramt), undefined);
    assert.equal(await s.side.locator('#invitation h1 *, #invitation .fra b, #invitation img[src="x"]').count(), 0);
    await s.ctx.close();
  }
});

// Krav 2: nøglen slipper ikke ud
proeve('krav 2: nøglen står ikke i andre kald, og ingen får en henvisning', async () => {
  for (const enhed of ['iphone', 'android', 'computer']) {
    const s = await aabn(LOUISE, { enhed, kopi: true }); await s.klar(); await s.side.waitForTimeout(300);
    assert.deepEqual(s.fremmede, []);
    for (const k of s.kald) {
      // Fontene hentes af stilfilen, og dens egen adresse må gerne stå som henvisning. Sidens må ikke.
      assert.ok(!k.henviser || k.henviser === `${server.adresse}/invitation/invitation.css`, `henvisning ${k.henviser} sendt til ${k.url}`);
      if (k.type !== 'document') assert.ok(!k.url.includes(NOEGLE), k.url);
    }
    const links = await s.side.locator('a').evaluateAll((a) => a.map((e) => ({ href: e.getAttribute('href') ?? '', rel: e.rel })));
    for (const l of links) {
      assert.ok(!l.href.includes(NOEGLE), l.href);
      if (l.href.startsWith('http')) assert.match(l.rel, /noreferrer/);
    }
    await s.ctx.close();
  }
});
proeve('krav 2: no-referrer og noindex står i selve filen', async () => {
  const f = await readFile(join(ROD, '404.html'), 'utf8');
  assert.match(f, /<meta name="referrer" content="no-referrer">/);
  assert.match(f, /<meta name="robots" content="noindex/);
  assert.ok(f.indexOf('name="referrer"') < f.indexOf('<link'), 'skal stå før den første fil hentes');
});
proeve('krav 2: et klik videre til sitet sender ingen henvisning', async () => {
  const s = await aabn(LOUISE); await s.klar(); s.kald.length = 0;
  await s.side.getByRole('link', { name: 'Privatliv' }).click(); await s.side.waitForLoadState();
  assert.equal(new URL(s.side.url()).pathname, '/da/privatliv/');
  assert.equal(s.kald.find((k) => k.type === 'document').henviser, undefined);
  return s;
});

// Krav 3: kopiér linket er bygget, men slukket
proeve('krav 3: kopiér linket er slukket', async () => {
  for (const enhed of ['iphone', 'android', 'computer']) {
    const s = await aabn(LOUISE, { enhed }); await s.klar();
    await harIkke(s, 'Kopiér linket', 'Åbner invitationen ikke?');
    await s.ctx.close();
  }
});
proeve('krav 3: tændt virker knappen', async () => {
  const s = await aabn(LOUISE, { kopi: true }); await s.klar();
  await s.side.getByRole('button', { name: 'Kopiér linket' }).click();
  await s.side.getByRole('button', { name: 'Linket er kopieret' }).waitFor({ timeout: 2000 });
  assert.equal(await s.side.evaluate(() => navigator.clipboard.readText()), `https://vigta.app/i/${NOEGLE}`);
  return s;
});

// Krav 4: lange navne
const LISTE60 = ['Sommerhuset i Ebeltoft med hele familien og alle naboerne nu', 'Sommerhusforeningsbestyrelsesmedlemsopgavefordelingslisten26'];
const NAVN30 = ['Anne-Sofie-Margrethe-Elisabeth', 'Wolfeschlegelsteinhausenberger'];
proeve('krav 4: listenavn på 60 tegn og fornavn på 30', async () => {
  for (const liste of LISTE60) assert.equal(liste.length, 60);
  for (const navn of NAVN30) assert.equal(navn.length, 30);
  for (const [enhed, bredder] of [['iphone', [320, 390]], ['android', [360]], ['computer', [320, 700, 1280]]]) {
    for (const bredde of bredder) for (const i of [0, 1]) {
      const s = await aabn([{ liste: LISTE60[i], afsender: NAVN30[i], rolle: 'editor' }], { enhed, bredde, kopi: true }); await s.klar();
      await har(s, LISTE60[i], NAVN30[i]);
      const m = await s.side.evaluate(() => {
        const ud = [];
        for (const e of document.querySelectorAll('#invitation *')) {
          const r = e.getBoundingClientRect();
          if (r.width && (r.left < -0.5 || r.right > innerWidth + 0.5)) ud.push(e.tagName + ' ' + Math.round(r.right));
          if (getComputedStyle(e).overflow !== 'visible' && e.scrollWidth > e.clientWidth + 1 && e.tagName !== 'svg') ud.push('skåret ' + e.tagName);
        }
        return { ud, rul: document.documentElement.scrollWidth - innerWidth };
      });
      assert.deepEqual(m.ud, [], `${enhed} ${bredde}`);
      assert.ok(m.rul <= 0, `${enhed} ${bredde}: ruller ${m.rul} px til siden`);
      await s.ctx.close();
    }
  }
});

// Krav 5: sprogene
proeve('krav 5: ti sprog med de samme nøgler, og hvert sprog kan vises', async () => {
  for (const [sprog, kode] of [['da-DK', 'da'], ['en-GB', 'en'], ['de-DE', 'de'], ['sv-SE', 'sv'], ['nb-NO', 'nb'], ['nn-NO', 'nb'], ['fi-FI', 'fi'], ['fr-FR', 'fr'], ['es-ES', 'es'], ['it-IT', 'it'], ['ja-JP', 'ja'], ['pl-PL', 'en']]) {
    const s = await aabn(LOUISE, { sprog }); await s.klar();
    assert.equal(await s.side.getAttribute('html', 'lang'), kode);
    await har(s, 'Sommerhuset', 'Louise');
    assert.ok(!/undefined|\{/.test(await tekst(s)), kode);
    if (kode === 'da') {
      const forskel = await s.side.evaluate(() => {
        const t = window.VigtaInvitationTekster; const facit = Object.keys(t.da).sort().join();
        return Object.keys(t).filter((k) => Object.keys(t[k]).sort().join() !== facit).concat(Object.keys(t).length === 10 ? [] : ['antal']);
      });
      assert.deepEqual(forskel, []);
    }
    await s.ctx.close();
  }
});

// Resten af sitet
proeve('andre ukendte adresser viser den gamle side og slår intet op', async () => {
  for (const sti of ['/findes-ikke', '/s/123', '/invitationer/']) {
    const s = await aabn(LOUISE, { sti });
    assert.ok(await s.side.locator('h1:has-text("You are invited to Vigta")').isVisible(), sti);
    assert.equal(s.opslag.length, 0);
    await s.ctx.close();
  }
});
proeve('app-linkene er uændrede', async () => {
  const sum = async (f) => createHash('sha256').update(await readFile(join(ROD, '.well-known', f))).digest('hex');
  assert.equal(await sum('apple-app-site-association'), '7d14f4400a5375bfc4eb0440f6bdd8900ee13fa4f12eaaed7e1b2c43784da525');
  assert.equal(await sum('assetlinks.json'), '2bc9ba525ac9adf5afa69b788ccf304e2ecbd08ceb74310eeeecaae9e06782ee');
});
proeve('tilgængelighed: axe finder intet i WCAG 2.2 A og AA', async () => {
  const axe = await readFile(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');
  for (const [svar, enhed] of [[LOUISE, 'iphone'], [LOUISE, 'computer'], [[], 'iphone'], ['net', 'iphone']]) {
    const s = await aabn(svar, { enhed, kopi: true, udenCsp: true }); await s.klar();
    const fund = await s.side.evaluate(async (kode) => {
      (0, eval)(kode);
      const r = await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] });
      return r.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' ')}`);
    }, axe);
    assert.deepEqual(fund, []);
    await s.ctx.close();
  }
});

const kun = process.argv[2];
let roede = 0;
for (const { navn, goer } of proever.filter((p) => !kun || p.navn.includes(kun))) {
  try {
    const s = await goer();
    if (s?.side) { assert.deepEqual(s.fejl, []); assert.deepEqual(s.fremmede, []); await s.ctx.close(); }
    console.log(`grøn  ${navn}`);
  } catch (e) { roede++; console.log(`RØD   ${navn}\n      ${String(e.message).split('\n').slice(0, 12).join('\n      ')}`); }
}
await browser.close(); await server.luk();
console.log(roede ? `${roede} røde` : 'alle grønne');
process.exit(roede ? 1 : 0);
