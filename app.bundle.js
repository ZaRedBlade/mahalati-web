/* محلّي — نسخة الويب v1.0 — ملف واحد (هيكل + core + db + app + الشاشات) */

/* محلّي — بناء هيكل الصفحة قبل تشغيل التطبيق */
(function () {
  'use strict';
  var SHELL = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <symbol id="i-home" viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/></symbol>
  <symbol id="i-receipt" viewBox="0 0 24 24"><path d="M5 3h14v18l-2.5-1.8L14 21l-2-1.6L10 21l-2.5-1.8L5 21z"/><path d="M8.5 8h7M8.5 12h7M8.5 16h4"/></symbol>
  <symbol id="i-box" viewBox="0 0 24 24"><path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/></symbol>
  <symbol id="i-chart" viewBox="0 0 24 24"><path d="M4 19V10M10 19V4M16 19v-6M2 19h20"/></symbol>
  <symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></symbol>
  <symbol id="i-bolt" viewBox="0 0 24 24"><path d="M13 2 4 14h6l-1 8 9-12h-6z"/></symbol>
  <symbol id="i-users" viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/></symbol>
  <symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></symbol>
  <symbol id="i-return" viewBox="0 0 24 24"><path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12H8"/></symbol>
  <symbol id="i-wallet" viewBox="0 0 24 24"><path d="M20 8H5a2 2 0 0 1 0-4h12"/><path d="M3 6v12a2 2 0 0 0 2 2h15a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2"/><path d="M17 13h.01"/></symbol>
  <symbol id="i-calc" viewBox="0 0 24 24"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h8"/></symbol>
  <symbol id="i-wrench" viewBox="0 0 24 24"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></symbol>
  <symbol id="i-transfer" viewBox="0 0 24 24"><path d="M4 8h14l-3-3M20 16H6l3 3"/></symbol>
  <symbol id="i-save" viewBox="0 0 24 24"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/></symbol>
  <symbol id="i-settings" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></symbol>
  <symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></symbol>
  <symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>
  <symbol id="i-print" viewBox="0 0 24 24"><path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v7H6z"/></symbol>
  <symbol id="i-share" viewBox="0 0 24 24"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M16 6l-4-4-4 4M12 2v13"/></symbol>
</defs></svg>
<header class="appbar">
  <div class="wrap appbar-in">
    <button class="brand" data-act="go" data-to="home" title="الرئيسية" aria-label="الرئيسية">
      <div id="brand-mark" class="brand-mark">م</div>
      <div class="brand-txt">
        <div id="brand-name" class="brand-name">Ahmed Fayez</div>
        <div id="brand-sub" class="brand-sub">محاسبة المحل</div>
      </div>
    </button>
    <div class="appbar-spacer"></div>
    <button class="icon-btn" data-act="go" data-to="home" title="الرئيسية" aria-label="الرئيسية"><svg class="ico"><use href="#i-home"/></svg></button>
    <button class="icon-btn" data-act="go" data-to="reports" title="التقارير" aria-label="التقارير"><svg class="ico"><use href="#i-chart"/></svg></button>
    <button class="icon-btn" data-act="go" data-to="settings" title="الإعدادات" aria-label="الإعدادات"><svg class="ico"><use href="#i-settings"/></svg></button>
  </div>
</header>

<main id="view" class="wrap"><div class="empty">جاري التحميل…</div></main>

<nav class="tabbar">
  <button class="tab" data-act="go" data-to="home"><svg class="ico"><use href="#i-home"/></svg><span>الرئيسية</span></button>
  <button class="tab" data-act="go" data-to="sell"><svg class="ico"><use href="#i-receipt"/></svg><span>فاتورة</span></button>
  <button class="tab" data-act="go" data-to="inventory"><svg class="ico"><use href="#i-box"/></svg><span>المخزن</span></button>
  <button class="tab" data-act="go" data-to="reports"><svg class="ico"><use href="#i-chart"/></svg><span>التقارير</span></button>
  <button class="tab" data-act="go" data-to="more"><svg class="ico"><use href="#i-menu"/></svg><span>المزيد</span></button>
</nav>

<div id="modal-root"></div>
<div id="toast" class="toast"></div>
<div id="print-area"></div>`;
  document.body.innerHTML = SHELL;
})();


/* ===== verify.js ===== */
(function (global) {
// MHL2 license verification — verification side only.
// No private key, no signing. Public key is embedded below.
// Works in the browser and in Node (no dependencies).

// ------------------------------------------------------------------ SHA-512
const K512 = [
  0x428a2f98, 0xd728ae22, 0x71374491, 0x23ef65cd, 0xb5c0fbcf, 0xec4d3b2f, 0xe9b5dba5, 0x8189dbbc,
  0x3956c25b, 0xf348b538, 0x59f111f1, 0xb605d019, 0x923f82a4, 0xaf194f9b, 0xab1c5ed5, 0xda6d8118,
  0xd807aa98, 0xa3030242, 0x12835b01, 0x45706fbe, 0x243185be, 0x4ee4b28c, 0x550c7dc3, 0xd5ffb4e2,
  0x72be5d74, 0xf27b896f, 0x80deb1fe, 0x3b1696b1, 0x9bdc06a7, 0x25c71235, 0xc19bf174, 0xcf692694,
  0xe49b69c1, 0x9ef14ad2, 0xefbe4786, 0x384f25e3, 0x0fc19dc6, 0x8b8cd5b5, 0x240ca1cc, 0x77ac9c65,
  0x2de92c6f, 0x592b0275, 0x4a7484aa, 0x6ea6e483, 0x5cb0a9dc, 0xbd41fbd4, 0x76f988da, 0x831153b5,
  0x983e5152, 0xee66dfab, 0xa831c66d, 0x2db43210, 0xb00327c8, 0x98fb213f, 0xbf597fc7, 0xbeef0ee4,
  0xc6e00bf3, 0x3da88fc2, 0xd5a79147, 0x930aa725, 0x06ca6351, 0xe003826f, 0x14292967, 0x0a0e6e70,
  0x27b70a85, 0x46d22ffc, 0x2e1b2138, 0x5c26c926, 0x4d2c6dfc, 0x5ac42aed, 0x53380d13, 0x9d95b3df,
  0x650a7354, 0x8baf63de, 0x766a0abb, 0x3c77b2a8, 0x81c2c92e, 0x47edaee6, 0x92722c85, 0x1482353b,
  0xa2bfe8a1, 0x4cf10364, 0xa81a664b, 0xbc423001, 0xc24b8b70, 0xd0f89791, 0xc76c51a3, 0x0654be30,
  0xd192e819, 0xd6ef5218, 0xd6990624, 0x5565a910, 0xf40e3585, 0x5771202a, 0x106aa070, 0x32bbd1b8,
  0x19a4c116, 0xb8d2d0c8, 0x1e376c08, 0x5141ab53, 0x2748774c, 0xdf8eeb99, 0x34b0bcb5, 0xe19b48a8,
  0x391c0cb3, 0xc5c95a63, 0x4ed8aa4a, 0xe3418acb, 0x5b9cca4f, 0x7763e373, 0x682e6ff3, 0xd6b2b8a3,
  0x748f82ee, 0x5defb2fc, 0x78a5636f, 0x43172f60, 0x84c87814, 0xa1f0ab72, 0x8cc70208, 0x1a6439ec,
  0x90befffa, 0x23631e28, 0xa4506ceb, 0xde82bde9, 0xbef9a3f7, 0xb2c67915, 0xc67178f2, 0xe372532b,
  0xca273ece, 0xea26619c, 0xd186b8c7, 0x21c0c207, 0xeada7dd6, 0xcde0eb1e, 0xf57d4f7f, 0xee6ed178,
  0x06f067aa, 0x72176fba, 0x0a637dc5, 0xa2c898a6, 0x113f9804, 0xbef90dae, 0x1b710b35, 0x131c471b,
  0x28db77f5, 0x23047d84, 0x32caab7b, 0x40c72493, 0x3c9ebe0a, 0x15c9bebc, 0x431d67c4, 0x9c100d4c,
  0x4cc5d4be, 0xcb3e42b6, 0x597f299c, 0xfc657e2a, 0x5fcb6fab, 0x3ad6faec, 0x6c44198c, 0x4a475817
];

const MASK64 = (1n << 64n) - 1n;

function rotr64(x, n) {
  return ((x >> n) | (x << (64n - n))) & MASK64;
}

function sha512Bytes(bytes) {
  const H = [
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19
  ].map(v => (BigInt(v) << 32n));
  H[0] |= 0xf3bcc908n; H[1] |= 0x84caa73bn; H[2] |= 0xfe94f82bn; H[3] |= 0x5f1d36f1n;
  H[4] |= 0xade682d1n; H[5] |= 0x2b3e6c1fn; H[6] |= 0xfb41bd6bn; H[7] |= 0x137e2179n;

  const ml = bytes.length * 8;
  const withPad = new Uint8Array((((bytes.length + 16) >> 7) + 1) << 7);
  withPad.set(bytes);
  withPad[bytes.length] = 0x80;
  // 128-bit big-endian length; high 64 bits are zero for our sizes
  const dv = new DataView(withPad.buffer);
  dv.setUint32(withPad.length - 4, ml >>> 0, false);
  dv.setUint32(withPad.length - 8, Math.floor(ml / 0x100000000), false);

  const w = new Array(80).fill(0n);
  for (let off = 0; off < withPad.length; off += 128) {
    for (let i = 0; i < 16; i++) {
      let v = 0n;
      for (let j = 0; j < 8; j++) v = (v << 8n) | BigInt(withPad[off + i * 8 + j]);
      w[i] = v;
    }
    for (let i = 16; i < 80; i++) {
      const s0 = rotr64(w[i - 15], 1n) ^ rotr64(w[i - 15], 8n) ^ (w[i - 15] >> 7n);
      const s1 = rotr64(w[i - 2], 19n) ^ rotr64(w[i - 2], 61n) ^ (w[i - 2] >> 6n);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) & MASK64;
    }
    let [a, b, c, d, e, f, g, h] = H;
    for (let i = 0; i < 80; i++) {
      const S1 = rotr64(e, 14n) ^ rotr64(e, 18n) ^ rotr64(e, 41n);
      const ch = (e & f) ^ ((~e & MASK64) & g);
      const t1 = (h + S1 + ch + BigInt(K512[i * 2]) * 0x100000000n + BigInt(K512[i * 2 + 1]) + w[i]) & MASK64;
      const S0 = rotr64(a, 28n) ^ rotr64(a, 34n) ^ rotr64(a, 39n);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + maj) & MASK64;
      h = g; g = f; f = e; e = (d + t1) & MASK64;
      d = c; c = b; b = a; a = (t1 + t2) & MASK64;
    }
    H[0] = (H[0] + a) & MASK64; H[1] = (H[1] + b) & MASK64;
    H[2] = (H[2] + c) & MASK64; H[3] = (H[3] + d) & MASK64;
    H[4] = (H[4] + e) & MASK64; H[5] = (H[5] + f) & MASK64;
    H[6] = (H[6] + g) & MASK64; H[7] = (H[7] + h) & MASK64;
  }
  const out = new Uint8Array(64);
  for (let i = 0; i < 8; i++) {
    let v = H[i];
    for (let j = 7; j >= 0; j--) { out[i * 8 + j] = Number(v & 0xffn); v >>= 8n; }
  }
  return out;
}

// ------------------------------------------------------------------ Ed25519 verify
const Q = (1n << 255n) - 19n;
const L = (1n << 252n) + 27742317777372353535851937790883648493n;
const D = ((-121665n * modPow(121666n, Q - 2n, Q)) % Q + Q) % Q;
const I = modPow(2n, (Q - 1n) / 4n, Q);

function mod(a, m) { const r = a % m; return r >= 0n ? r : r + m; }

function modPow(b, e, m) {
  let r = 1n;
  b = mod(b, m);
  while (e > 0n) {
    if (e & 1n) r = (r * b) % m;
    b = (b * b) % m;
    e >>= 1n;
  }
  return r;
}

function inv(a) { return modPow(a, Q - 2n, Q); }

function xrecover(y) {
  const xx = mod((y * y - 1n) * inv(D * y * y + 1n), Q);
  let x = modPow(xx, (Q + 3n) / 8n, Q);
  if (mod(x * x - xx, Q) !== 0n) x = mod(x * I, Q);
  if (x & 1n) x = Q - x;
  return x;
}

const BY = mod(4n * inv(5n), Q);
const BX = xrecover(BY);
const B = [BX, BY, 1n, mod(BX * BY, Q)];

function add(P, R) {
  const [X1, Y1, Z1, T1] = P, [X2, Y2, Z2, T2] = R;
  const A = mod((Y1 - X1) * (Y2 - X2), Q);
  const Bv = mod((Y1 + X1) * (Y2 + X2), Q);
  const C = mod(T1 * 2n * D * T2, Q);
  const Dd = mod(Z1 * 2n * Z2, Q);
  const E = Bv - A, F = Dd - C, G = Dd + C, H = Bv + A;
  return [mod(E * F, Q), mod(G * H, Q), mod(F * G, Q), mod(E * H, Q)];
}

function mul(P, e) {
  let R = [0n, 1n, 1n, 0n];
  while (e > 0n) {
    if (e & 1n) R = add(R, P);
    P = add(P, P);
    e >>= 1n;
  }
  return R;
}

function enc(P) {
  const zi = inv(P[2]);
  const x = mod(P[0] * zi, Q);
  const y = mod(P[1] * zi, Q);
  let v = y;
  if (x & 1n) v |= (1n << 255n);
  const out = new Uint8Array(32);
  let t = v;
  for (let i = 0; i < 32; i++) { out[i] = Number(t & 0xffn); t >>= 8n; }
  return out;
}

function dec(s) {
  let y = 0n;
  for (let i = 31; i >= 0; i--) y = (y << 8n) | BigInt(s[i]);
  y &= ((1n << 255n) - 1n);
  let x = xrecover(y);
  if (Number(x & 1n) !== (s[31] >> 7)) x = Q - x;
  if (mod(-x * x + y * y - 1n - D * x * x * y * y, Q) !== 0n) throw new Error('bad point');
  return [x, y, 1n, mod(x * y, Q)];
}

function leInt(bytes) {
  let v = 0n;
  for (let i = bytes.length - 1; i >= 0; i--) v = (v << 8n) | BigInt(bytes[i]);
  return v;
}

function hint(...parts) {
  const total = parts.reduce((n, p) => n + p.length, 0);
  const buf = new Uint8Array(total);
  let o = 0;
  for (const p of parts) { buf.set(p, o); o += p.length; }
  return mod(leInt(sha512Bytes(buf)), L);
}

function ed25519Verify(sig, msg, pk) {
  if (sig.length !== 64 || pk.length !== 32) return false;
  let R, A;
  try { R = dec(sig.slice(0, 32)); A = dec(pk); } catch (e) { return false; }
  const S = leInt(sig.slice(32));
  if (S >= L) return false;
  const h = hint(sig.slice(0, 32), pk, msg);
  const left = enc(mul(B, S));
  const right = enc(add(R, mul(A, h)));
  for (let i = 0; i < 32; i++) if (left[i] !== right[i]) return false;
  return true;
}

// ------------------------------------------------------------------ key format
const PUBLIC_KEY_HEX = 'b9e4e02ba97445bc3fbd6ee7dbf3acc82caf1c39e0c718bbac8247b785fe6553';

const EDITIONS = { full: 'نسخة كاملة', shop: 'نسخة محل واحد', trial: 'نسخة تجريبية' };
const PRODUCTS = {
  mahalati: 'محلّي',
  ahmedfayez: 'أحمد فايز',
  cafe: 'قهوتي',
  cyber: 'سايبر'
};

function b64uDecode(s) {
  s = s.replace(/-/g, '+').replace(/_/g, '/');
  while (s.length % 4) s += '=';
  if (typeof atob === 'function') {
    const bin = atob(s);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  return new Uint8Array(Buffer.from(s, 'base64'));
}

function hexToBytes(hex) {
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) out[i] = parseInt(hex.substr(i * 2, 2), 16);
  return out;
}

function utf8(s) {
  if (typeof TextEncoder !== 'undefined') return new TextEncoder().encode(s);
  return new Uint8Array(Buffer.from(s, 'utf8'));
}

function localToday() {
  const d = new Date();
  const p = n => String(n).padStart(2, '0');
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
}

/**
 * checkKey(key, {machineCode, today, products})
 *   key         : نص المفتاح اللي العميل لصقه
 *   machineCode : كود الجهاز اللي التطبيق عرضه (MHL-XXXX-XXXX-XXXX-XXXX)
 *   today       : تاريخ اليوم "YYYY-MM-DD" (افتراضيًا تاريخ الجهاز المحلي)
 *   products    : مصفوفة المنتجات المقبولة، مثال ['mahalati'] — لو مش موجودة بيقبل الكل
 * returns { ok, code, reason, edition, expiry, product, machine }
 */
function checkKey(key, opts = {}) {
  const raw = (key || '').replace(/\s+/g, '');
  if (!raw) return { ok: false, code: 'missing', reason: 'البرنامج لسه متفعلش' };
  const parts = raw.split('.');
  if (parts.length !== 3 || (parts[0] !== 'MHL1' && parts[0] !== 'MHL2')) {
    return { ok: false, code: 'format', reason: 'مفتاح التفعيل شكله غلط — اتأكد إنك ناسخه كامل' };
  }
  let payload, sig;
  try {
    payload = b64uDecode(parts[1]);
    sig = b64uDecode(parts[2]);
  } catch (e) {
    return { ok: false, code: 'format', reason: 'مفتاح التفعيل فيه حروف غلط' };
  }
  if (!ed25519Verify(sig, payload, hexToBytes(PUBLIC_KEY_HEX))) {
    return { ok: false, code: 'signature', reason: 'مفتاح التفعيل مش صحيح — اتأكد إنك ناسخه كامل' };
  }
  const text = (typeof TextDecoder !== 'undefined')
    ? new TextDecoder('utf-8').decode(payload)
    : Buffer.from(payload).toString('utf8');
  const f = text.split('|');
  let product = null, mc, edition, expiry;
  if (parts[0] === 'MHL1') {
    if (f.length !== 4 || f[0] !== 'MHL1') return { ok: false, code: 'format', reason: 'محتوى المفتاح مش مفهوم' };
    [, mc, edition, expiry] = f;
    product = 'mahalati';
  } else {
    if (f.length !== 5 || f[0] !== 'MHL2') return { ok: false, code: 'format', reason: 'محتوى المفتاح مش مفهوم' };
    [, product, mc, edition, expiry] = f;
  }
  const allowed = opts.products || (opts.product ? [opts.product] : null);
  if (allowed && allowed.indexOf(product) === -1) {
    return { ok: false, code: 'product', reason: 'المفتاح ده بتاع برنامج تاني', product, edition, expiry, machine: mc };
  }
  if (opts.machineCode && mc !== opts.machineCode.trim().toUpperCase()) {
    return { ok: false, code: 'machine', reason: 'المفتاح ده بتاع جهاز تاني، مش الجهاز ده', product, edition, expiry, machine: mc };
  }
  if (expiry !== 'never') {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(expiry)) {
      return { ok: false, code: 'format', reason: 'تاريخ انتهاء الترخيص غلط', product, edition, expiry, machine: mc };
    }
    const today = opts.today || localToday();
    if (today > expiry) {
      return { ok: false, code: 'expired', reason: 'الترخيص انتهى بتاريخ ' + expiry, product, edition, expiry, machine: mc };
    }
  }
  return { ok: true, code: 'ok', reason: '', product, edition, expiry, machine: mc, editionLabel: EDITIONS[edition] || '' };
}

global.MHLVerify = { checkKey: checkKey, ed25519Verify: ed25519Verify, PUBLIC_KEY_HEX: PUBLIC_KEY_HEX };
})(window);

/* ===== activate.js ===== */
/* التفعيل — تحقّق فقط. المفتاح العام بس، مفيش أي مفتاح خاص هنا (الريبو عام). */
(function (global) {
  'use strict';

  var DEV = 'mhl.web.device';
  var SEEN = 'mhl.web.seen';
  var LIC = 'mhl.web.key';
  var LAST = 'mhl.web.checked';
  var PRODUCTS = ['mahalati', 'ahmedfayez'];
  var RECHECK_MS = 30 * 60 * 1000;

  /* ---------- تخزين آمن ---------- */
  function lsGet(k) { try { return global.localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { global.localStorage.setItem(k, v); } catch (e) { } }

  function uuid() {
    if (global.crypto && global.crypto.randomUUID) return global.crypto.randomUUID();
    var b = new Uint8Array(16);
    if (global.crypto && global.crypto.getRandomValues) global.crypto.getRandomValues(b);
    else for (var i = 0; i < 16; i++) b[i] = Math.floor(Math.random() * 256);
    b[6] = (b[6] & 15) | 64; b[8] = (b[8] & 63) | 128;
    var h = '';
    for (var j = 0; j < 16; j++) h += (b[j] + 0x100).toString(16).slice(1);
    return h.slice(0, 8) + '-' + h.slice(8, 12) + '-' + h.slice(12, 16) + '-' + h.slice(16, 20) + '-' + h.slice(20);
  }

  /* ---------- هوية الجهاز: متخزنة في 3 أماكن عشان الكود ما يتغيّرش ---------- */
  var COOKIE = 'mhl_device';
  var IDB_NAME = 'mahalati-id';
  var IDB_STORE = 'kv';

  function cookieGet(name) {
    try {
      var m = String(document.cookie || '').match(new RegExp('(?:^|;\\s*)' + (name || COOKIE) + '=([^;]+)'));
      return m ? decodeURIComponent(m[1]) : null;
    } catch (e) { return null; }
  }
  function cookieSet(v, name) {
    try {
      document.cookie = (name || COOKIE) + '=' + encodeURIComponent(v) + '; path=/; max-age=315360000; SameSite=Lax' +
        (location.protocol === 'https:' ? '; Secure' : '');
    } catch (e) { }
  }

  function idbOpen() {
    return new Promise(function (res) {
      try {
        if (!global.indexedDB) return res(null);
        var rq = global.indexedDB.open(IDB_NAME, 1);
        rq.onupgradeneeded = function () { try { rq.result.createObjectStore(IDB_STORE); } catch (e) { } };
        rq.onsuccess = function () { res(rq.result); };
        rq.onerror = function () { res(null); };
        setTimeout(function () { res(null); }, 1500);
      } catch (e) { res(null); }
    });
  }
  function idbGet(key) {
    return idbOpen().then(function (db) {
      if (!db) return null;
      return new Promise(function (res) {
        try {
          var tx = db.transaction(IDB_STORE, 'readonly');
          var rq = tx.objectStore(IDB_STORE).get(key);
          rq.onsuccess = function () { res(rq.result || null); };
          rq.onerror = function () { res(null); };
        } catch (e) { res(null); }
      });
    });
  }
  function idbSet(key, val) {
    return idbOpen().then(function (db) {
      if (!db) return false;
      return new Promise(function (res) {
        try {
          var tx = db.transaction(IDB_STORE, 'readwrite');
          tx.objectStore(IDB_STORE).put(val, key);
          tx.oncomplete = function () { res(true); };
          tx.onerror = function () { res(false); };
        } catch (e) { res(false); }
      });
    });
  }

  /* هل المتصفح بيسمح بحفظ أي حاجة؟ (وضع خاص / كوكيز مقفولة) */
  function storageOk() {
    var ls = false, ck = false;
    try { global.localStorage.setItem('mhl.probe', '1'); ls = global.localStorage.getItem('mhl.probe') === '1'; } catch (e) { ls = false; }
    try { cookieSet('1', 'mhl_probe'); ck = cookieGet('mhl_probe') === '1'; } catch (e) { ck = false; }
    return ls || ck;
  }

  var devId = null;
  function deviceId() {
    if (devId) return Promise.resolve(devId);
    var ls = lsGet(DEV), ck = cookieGet();
    var pick = ls || ck;
    if (pick) {
      devId = pick;
      if (!ls) lsSet(DEV, pick);
      if (!ck) cookieSet(pick);
      idbSet('device', pick);
      return Promise.resolve(pick);
    }
    return idbGet('device').then(function (stored) {
      var v = stored || uuid();
      devId = v;
      lsSet(DEV, v); cookieSet(v); idbSet('device', v);
      return v;
    });
  }

  /* ---------- sha256 (بديل لو المتصفح مش فيه crypto.subtle) ---------- */
  var K256 = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ];

  function sha256Sync(bytes) {
    var H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    var ml = bytes.length * 8;
    var len = (((bytes.length + 9) + 63) >> 6) << 6;
    var buf = new Uint8Array(len);
    buf.set(bytes);
    buf[bytes.length] = 0x80;
    var dv = new DataView(buf.buffer);
    dv.setUint32(len - 4, ml >>> 0, false);
    dv.setUint32(len - 8, Math.floor(ml / 4294967296), false);
    var w = new Array(64);
    for (var off = 0; off < len; off += 64) {
      for (var i = 0; i < 16; i++) w[i] = dv.getUint32(off + i * 4, false);
      for (i = 16; i < 64; i++) {
        var s0 = (rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3)) >>> 0;
        var s1 = (rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10)) >>> 0;
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
      }
      var a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
      for (i = 0; i < 64; i++) {
        var S1 = (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) >>> 0;
        var ch = ((e & f) ^ (~e & g)) >>> 0;
        var t1 = (h + S1 + ch + K256[i] + w[i]) >>> 0;
        var S0 = (rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) >>> 0;
        var maj = ((a & b) ^ (a & c) ^ (b & c)) >>> 0;
        var t2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + t1) >>> 0;
        d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0; H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
      H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0; H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
    }
    var out = new Uint8Array(32);
    for (var k = 0; k < 8; k++) {
      out[k * 4] = (H[k] >>> 24) & 255; out[k * 4 + 1] = (H[k] >>> 16) & 255;
      out[k * 4 + 2] = (H[k] >>> 8) & 255; out[k * 4 + 3] = H[k] & 255;
    }
    return out;
  }
  function rotr(x, n) { return ((x >>> n) | (x << (32 - n))) >>> 0; }

  function sha256(text) {
    var bytes = new TextEncoder().encode(text);
    if (global.crypto && global.crypto.subtle && global.crypto.subtle.digest) {
      return global.crypto.subtle.digest('SHA-256', bytes).then(function (b) { return new Uint8Array(b); })
        .catch(function () { return sha256Sync(bytes); });
    }
    return Promise.resolve(sha256Sync(bytes));
  }

  /* ---------- تاريخ اليوم (بيمنع تمديد الترخيص بترجيع ساعة الجهاز) ---------- */
  function isoDay(d) {
    function p2(n) { return n < 10 ? '0' + n : '' + n; }
    return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate());
  }
  function dayNum(iso) {
    var q = String(iso).split('-');
    return Math.floor(Date.UTC(Number(q[0]), Number(q[1]) - 1, Number(q[2])) / 86400000);
  }
  function today() {
    var dev = isoDay(new Date());
    var seen = lsGet(SEEN);
    if (seen) {
      // لو الجهاز اتقدّم غلط بأكتر من 3 أيام، نتجاهل المحفوظ ونمشي على تاريخ الجهاز
      if (dayNum(seen) - dayNum(dev) > 3) { lsSet(SEEN, dev); return dev; }
      if (dev < seen) return seen;   // الساعة رجعت لورا شوية → بنحسب بآخر تاريخ اتشاف
    }
    if (seen !== dev) lsSet(SEEN, dev);
    return dev;
  }

  /* ---------- كود الجهاز ---------- */
  var B32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  function base32(bytes) {
    var bits = 0, val = 0, out = '';
    for (var i = 0; i < bytes.length; i++) {
      val = (val << 8) | bytes[i]; bits += 8;
      while (bits >= 5) { out += B32.charAt((val >>> (bits - 5)) & 31); bits -= 5; }
    }
    if (bits > 0) out += B32.charAt((val << (5 - bits)) & 31);
    return out;
  }

  function machineCodeFor(raw) {
    return sha256('mahalati-1|' + raw).then(function (h) {
      var s = base32(h.subarray(0, 10)).slice(0, 16);
      return 'MHL-' + s.slice(0, 4) + '-' + s.slice(4, 8) + '-' + s.slice(8, 12) + '-' + s.slice(12, 16);
    });
  }

  function deviceRaw() { return deviceId().then(function (id) { return 'web|' + id; }); }

  /* ---------- الحالة ---------- */
  var M = { code: '', ready: false, result: null };

  function verifyNow(key) {
    if (!global.MHLVerify || !global.MHLVerify.checkKey) {
      return { ok: false, code: 'internal', reason: 'مشكلة في التحقق — حدّث الصفحة' };
    }
    var r = global.MHLVerify.checkKey(key, { machineCode: M.code, products: PRODUCTS, today: today() });
    if (r && r.ok && r.expiry && r.expiry !== 'never') {
      var p = String(r.expiry).split('-');
      var d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
      if (!(d.getFullYear() === Number(p[0]) && d.getMonth() === Number(p[1]) - 1 && d.getDate() === Number(p[2]))) {
        return { ok: false, code: 'format', reason: 'تاريخ انتهاء الترخيص غلط' };
      }
    }
    return r;
  }

  function saved() { return lsGet(LIC) || ''; }

  function status() {
    var k = saved();
    var r = verifyNow(k);
    M.result = r;
    lsSet(LAST, String(Date.now()));
    return r;
  }

  function ok() { return !!(M.result && M.result.ok) || (M.ready && status().ok); }

  function save(key) {
    lsSet(LIC, String(key || '').trim());
    return status();
  }

  /* ---------- شاشة القفل ---------- */
  function lockHTML(msg, isErr) {
    var r = M.result || {};
    var h = '';
    h += '<div class="lic-wrap">';
    h += '<div class="lic-logo">AF</div>';
    h += '<h2 class="lic-title">Ahmed Fayez</h2>';
    h += '<div class="lic-sub">محاسبة المحل — تفعيل النسخة</div>';
    if (!storageOk()) {
      h += '<div class="card lic-card lic-warn"><b>المتصفح مش بيسمح بحفظ البيانات</b>' +
        '<div class="tiny">افتح اللينك في المتصفح العادي (سفاري أو كروم) مش في وضع التصفح الخاص ولا من جوه تطبيق تاني. ' +
        'في الوضع ده كود الجهاز هيتغيّر كل مرة والبيانات مش هتتحفظ.</div></div>';
    }
    h += '<div class="card lic-card">';
    h += '<div class="lic-label">كود الجهاز</div>';
    h += '<div class="lic-code mono" id="lic-code">' + M.code + '</div>';
    h += '<button class="btn ghost" data-act="lic-copy">نسخ الكود</button>';
    h += '<div class="tiny">ابعت الكود ده للمطوّر وهو يبعتلك مفتاح التفعيل. المفتاح مربوط بالكود ده، يعني بيشتغل على المتصفح ده بس.</div>';
    h += '</div>';
    h += '<div class="card lic-card">';
    h += '<div class="lic-label">عندك نسخة احتياطية؟</div>';
    h += '<div class="tiny">لو غيّرت الموبايل أو بياناتك اتمسحت، استرجع نسختك الأول وبعدين فعّل البرنامج.</div>';
    h += '<input type="file" id="lic-imp" class="file-hidden" accept="application/json,.json">';
    h += '<label for="lic-imp" class="btn ghost file-pick">اختار ملف النسخة</label>';
    h += '<div class="tiny" id="lic-imp-name">مفيش ملف مختار</div>';
    h += '<div id="lic-imp-msg" class="lic-msg"></div>';
    h += '</div>';
    h += '<div class="card lic-card">';
    h += '<div class="lic-label">مفتاح التفعيل</div>';
    h += '<textarea id="lic-key" class="lic-input" rows="3" dir="ltr" placeholder="MHL2.xxxxx.xxxxx" spellcheck="false">' + (saved() ? saved().replace(/[<>&"]/g, '') : '') + '</textarea>';
    h += '<button class="btn primary" data-act="lic-activate">تفعيل</button>';
    if (msg) h += '<div class="lic-msg' + (isErr ? ' err' : '') + '">' + msg + '</div>';
    if (r && r.code && r.code !== 'ok' && !msg) h += '<div class="lic-msg err">' + (r.reason || '') + '</div>';
    h += '</div>';
    h += '<div class="tiny lic-foot">البيانات بتاعتك محفوظة على الجهاز ومش بتتمسح لو المفتاح انتهى.</div>';
    h += '</div>';
    return h;
  }

  function showLock(msg, isErr) {
    var view = document.getElementById('view');
    if (view) view.innerHTML = lockHTML(msg, isErr);
    var bar = document.querySelector('.tabbar');
    if (bar) bar.style.display = 'none';
    document.body.classList.add('locked');
  }

  function unlock() {
    var bar = document.querySelector('.tabbar');
    if (bar) bar.style.display = '';
    document.body.classList.remove('locked');
  }

  /* ---------- استيراد نسخة قبل التفعيل ---------- */
  function importBackup(file) {
    function say(t, err) {
      var msg = document.getElementById('lic-imp-msg');
      if (msg) { msg.textContent = t; msg.className = 'lic-msg' + (err ? ' err' : ''); }
    }
    if (!file) return;
    if (!global.App || !global.App.__setState) { say('مش قادر أفتح الملف دلوقتي', true); return; }
    var rd = new FileReader();
    rd.onload = function () {
      var st;
      try { st = JSON.parse(String(rd.result)); } catch (e) { say('الملف مش نسخة صالحة', true); return; }
      if (!st || !st.settings || !st.products) { say('الملف مش نسخة صالحة', true); return; }
      var n = (st.sales || []).length, pr = (st.products || []).length;
      if (!global.confirm('استعادة النسخة؟ البيانات الحالية على الجهاز هتتبدل.')) { say('اتلغى الاستيراد', true); return; }
      global.App.__setState(st);
      global.App.refresh();
      say('اترجعت النسخة: ' + pr + ' صنف و' + n + ' فاتورة. فعّل البرنامج عشان تدخل.', false);
    };
    rd.onerror = function () { say('مش قادر أقرا الملف', true); };
    rd.readAsText(file);
  }

  document.addEventListener('change', function (ev) {
    var el = ev.target;
    if (!el || el.id !== 'lic-imp') return;
    var nm = document.getElementById('lic-imp-name');
    var f = el.files && el.files[0];
    if (nm && f) nm.textContent = f.name + ' · ' + Math.round(f.size / 1024) + ' ك.ب';
    importBackup(f);
  });

  /* ---------- إعادة الفحص ---------- */
  var timer = null;
  function watch(onLock) {
    if (timer) clearInterval(timer);
    timer = setInterval(function () {
      var r = status();
      if (!r.ok) { showLock(); if (onLock) onLock(r); }
    }, RECHECK_MS);
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') {
        var r = status();
        if (!r.ok) { showLock(); if (onLock) onLock(r); }
      }
    });
  }

  var api = {
    get code() { return M.code; },
    get result() { return M.result; },
    ready: function () {
      if (M.ready) return Promise.resolve(M.code);
      return deviceRaw().then(machineCodeFor).then(function (c) {
        M.code = c; M.ready = true; return c;
      });
    },
    status: status,
    ok: ok,
    save: save,
    showLock: showLock,
    unlock: unlock,
    watch: watch,
    lockHTML: lockHTML,
    importBackup: importBackup,
    _machineCodeFor: machineCodeFor,
    deviceId: deviceId,
    storageOk: storageOk,
    today: today,
    _sha256Sync: sha256Sync,
    _base32: base32
  };
  global.Lic = api;
})(window);

/* ===== core.js ===== */
/* محلّي — منطق الحساب (بدون واجهة، يتست من node) */
(function (global) {
  'use strict';

  function uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }
  function num(v) {
    if (typeof v === 'number') return isFinite(v) ? v : 0;
    var n = parseFloat(String(v == null ? '' : v).replace(/[^\d.\-]/g, ''));
    return isFinite(n) ? n : 0;
  }
  function r2(n) { return Math.round((num(n) + Number.EPSILON) * 100) / 100; }
  function fmt(n) {
    var v = r2(n);
    var neg = v < 0;
    v = Math.abs(v);
    var s = v.toFixed(2).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1');
    var parts = s.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (neg ? '-' : '') + parts.join('.');
  }
  /* عرض الأرقام المجمّعة بجنيه صحيح (الحساب نفسه بيفضل بكروت الفلوس) */
  function fmt0(n) {
    var v = Math.round(num(n));
    var neg = v < 0;
    var s2 = String(Math.abs(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (neg ? '-' : '') + s2;
  }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function dayISO(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }
  function monthISO(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1);
  }
  function fmtDate(ts) {
    var d = new Date(ts);
    return pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear();
  }
  function fmtTime(ts) {
    var d = new Date(ts);
    return pad(d.getHours()) + ':' + pad(d.getMinutes());
  }
  function fmtDT(ts) { return fmtDate(ts) + ' — ' + fmtTime(ts); }
  /* تاريخ كامل + الساعة بالعربي: 11/12/2026 — 2:05 م */
  function fmtTimeAr(ts) {
    var d = new Date(ts);
    var h = d.getHours();
    var suffix = h < 12 ? 'ص' : 'م';
    var h12 = h % 12; if (h12 === 0) h12 = 12;
    return h12 + ':' + pad(d.getMinutes()) + ' ' + suffix;
  }
  function fmtDTAr(ts) { return fmtDate(ts) + ' — ' + fmtTimeAr(ts); }

  function newState() {
    return {
      v: 1,
      settings: {
        shopName: 'Ahmed Fayez',
        phone: '',
        address: '',
        logo: null,
        currency: 'ج.م',
        footer: 'شكراً لتعاملكم معنا',
        lowStock: 3,
        seller: ''
      },
      products: [],
      customers: [],
      sales: [],
      returns: [],
      expenses: [],
      repairs: [],
      transfers: [],
      cash: [],
      counters: { sale: 1, repair: 1 }
    };
  }

  /* ---------- المخزن ---------- */
  function availableQty(p) {
    if (!p) return 0;
    if (p.kind === 'phone') return (p.imeis || []).filter(function (i) { return !i.sold; }).length;
    return num(p.qty);
  }
  function stockValue(state) {
    var t = 0;
    state.products.forEach(function (p) {
      if (p.kind === 'phone') {
        (p.imeis || []).forEach(function (i) { if (!i.sold) t += num(i.cost != null ? i.cost : p.cost); });
      } else {
        t += num(p.qty) * num(p.cost);
      }
    });
    return r2(t);
  }
  function lowStockLimit(state, p) {
    var own = num(p && p.lowStock);
    if (own > 0) return own;
    return num(state.settings.lowStock) || 3;
  }
  function lowStock(state) {
    return state.products.filter(function (p) { return availableQty(p) <= lowStockLimit(state, p); });
  }
  function addProduct(state, data) {
    var p = {
      id: uid(),
      name: String(data.name || '').trim(),
      kind: data.kind === 'phone' ? 'phone' : 'accessory',
      category: data.category || (data.kind === 'phone' ? 'موبايلات' : 'أخرى'),
      price: r2(data.price),
      cost: r2(data.cost),
      qty: data.kind === 'phone' ? 0 : Math.max(0, Math.round(num(data.qty))),
      lowStock: num(data.lowStock) || num(state.settings.lowStock) || 3,
      imeis: [],
      createdAt: Date.now()
    };
    state.products.push(p);
    return p;
  }
  function addPhoneUnits(state, pid, units) {
    var p = state.products.find(function (x) { return x.id === pid; });
    if (!p) return [];
    var added = [];
    (units || []).forEach(function (u) {
      var imei = String(u.imei || '').trim();
      if (!imei) return;
      if (p.imeis.some(function (i) { return i.imei === imei; })) return;
      var unit = {
        imei: imei,
        cost: r2(u.cost != null && u.cost !== '' ? u.cost : p.cost),
        seller: u.seller || '',
        source: u.source || 'مورد',
        note: u.note || '',
        box: !!u.box,
        date: u.date || dayISO(),
        sold: false,
        saleId: null
      };
      p.imeis.push(unit);
      added.push(unit);
    });
    return added;
  }
  function addAccessoryStock(state, pid, qty, cost) {
    var p = state.products.find(function (x) { return x.id === pid; });
    if (!p) return null;
    p.qty = num(p.qty) + Math.round(num(qty));
    if (cost !== '' && cost != null) p.cost = r2(cost);
    return p;
  }

  /* ---------- البيع ---------- */
  function lineTotal(l) { return r2(num(l.price) * num(l.qty)); }
  function saleTotals(lines, discount) {
    var sub = 0, cost = 0;
    (lines || []).forEach(function (l) {
      sub += lineTotal(l);
      cost += num(l.cost) * num(l.qty);
    });
    sub = r2(sub); cost = r2(cost);
    var disc = r2(discount);
    if (disc < 0) disc = 0;
    if (disc > sub) disc = sub;
    var total = r2(sub - disc);
    return { subtotal: sub, discount: disc, total: total, cost: cost, profit: r2(total - cost) };
  }

  function makeSale(state, opts) {
    opts = opts || {};
    var lines = (opts.lines || []).filter(function (l) { return num(l.qty) > 0; });
    if (!lines.length) throw new Error('الفاتورة فاضية');
    var t = saleTotals(lines, opts.discount);
    if (r2(opts.discount) > t.subtotal) throw new Error('الخصم أكبر من إجمالي الفاتورة');
    var payment = opts.payment === 'visa' ? 'visa' : (opts.payment === 'credit' ? 'credit' : 'cash');
    if (payment === 'credit' && !opts.customerId) throw new Error('الآجل لازم عميل');
    var paid = payment === 'credit' ? r2(opts.paid) : t.total;
    if (paid > t.total) paid = t.total;
    var cust = opts.customerId ? state.customers.find(function (c) { return c.id === opts.customerId; }) : null;
    var no = state.counters.sale++;
    var sale = {
      id: uid(),
      no: no,
      ts: opts.ts || Date.now(),
      lines: lines.map(function (l) {
        return {
          pid: l.pid || null,
          name: l.name,
          qty: num(l.qty),
          price: r2(l.price),
          cost: r2(l.cost),
          imei: l.imei || ''
        };
      }),
      subtotal: t.subtotal,
      discount: t.discount,
      total: t.total,
      cost: t.cost,
      profit: t.profit,
      payment: payment,
      paid: paid,
      due: r2(t.total - paid),
      customerId: cust ? cust.id : null,
      customerName: cust ? cust.name : (opts.customerName || ''),
      seller: opts.seller || state.settings.seller || ''
    };

    // خصم المخزن
    sale.lines.forEach(function (l) {
      var p = state.products.find(function (x) { return x.id === l.pid; });
      if (!p) return;
      if (p.kind === 'phone') {
        var unit = (p.imeis || []).find(function (i) { return i.imei === l.imei && !i.sold; });
        if (unit) { unit.sold = true; unit.saleId = sale.id; }
        else {
          var free = (p.imeis || []).find(function (i) { return !i.sold; });
          if (free) { free.sold = true; free.saleId = sale.id; }
        }
      } else {
        p.qty = Math.max(0, num(p.qty) - num(l.qty));
      }
    });

    if (cust && sale.due > 0) cust.balance = r2(num(cust.balance) + sale.due);
    if (paid > 0) {
      state.cash.push({
        id: uid(), ts: sale.ts, box: 'main', type: 'in', amount: paid,
        label: 'فاتورة #' + no, ref: sale.id
      });
    }
    state.sales.push(sale);
    return sale;
  }

  /* ---------- المرتجعات ---------- */
  function returnedQty(state, saleId, lineIndex) {
    return (state.returns || []).reduce(function (a, r) {
      if (r.saleId !== saleId || num(r.lineIndex) !== num(lineIndex)) return a;
      return a + num(r.qty);
    }, 0);
  }
  function returnsForSale(state, saleId) {
    return (state.returns || []).filter(function (r) { return r.saleId === saleId; })
      .reduce(function (a, r) { return a + num(r.amount); }, 0);
  }
  /* الباقي الحقيقي على الفاتورة: الإجمالي ناقص المدفوع وناقص المرتجعات */
  function saleNetDue(state, sale) {
    if (!sale) return 0;
    var net = num(sale.total) - num(sale.paid) - returnsForSale(state, sale.id) - num(sale.collected);
    return r2(net > 0 ? net : 0);
  }
  /* توزيع أي تحصيل على أقدم فاتورة (FIFO) عشان الفاتورة وشاشة العميل يتفقوا */
  function applyCollection(state, cust, amount) {
    var left = r2(amount);
    if (!cust || left <= 0) return 0;
    var open = state.sales.filter(function (s) { return s.customerId === cust.id && saleNetDue(state, s) > 0; })
      .sort(function (a, b) { return a.ts - b.ts; });
    var used = 0;
    open.forEach(function (s) {
      if (left <= 0) return;
      var net = saleNetDue(state, s);
      var use = Math.min(left, net);
      s.collected = r2(num(s.collected) + use);
      left = r2(left - use);
      used = r2(used + use);
    });
    return used;
  }
  /* لو الفواتير بتبيّن باقي أكبر من رصيد العميل (تحصيلات قديمة)، نوزّع الفرق على الأقدم */
  function reconcileDebts(state) {
    (state.customers || []).forEach(function (c) {
      var open = state.sales.filter(function (s) { return s.customerId === c.id; });
      var sum = open.reduce(function (a, s) { return a + saleNetDue(state, s); }, 0);
      var excess = r2(sum - num(c.balance));
      if (excess > 0) applyCollection(state, c, excess);
    });
    return state;
  }

  function makeReturn(state, opts) {
    var sale = state.sales.find(function (s) { return s.id === opts.saleId; });
    if (!sale) throw new Error('الفاتورة مش موجودة');
    var idx = num(opts.lineIndex);
    var line = sale.lines[idx];
    if (!line) throw new Error('السطر مش موجود');
    var already = returnedQty(state, sale.id, idx);
    var left = r2(num(line.qty) - already);
    if (left <= 0) throw new Error('السطر ده اترجع بالكامل');
    var qty = Math.max(1, Math.round(num(opts.qty) || 1));
    if (qty > left) qty = left;
    var amount = r2(num(opts.amount) || num(line.price) * qty);
    var lineLeft = r2(num(line.price) * left);
    if (amount > lineLeft) amount = lineLeft;
    var mode = opts.mode === 'debt' ? 'debt' : 'cash';
    var ret = {
      id: uid(), ts: opts.ts || Date.now(), saleId: sale.id, saleNo: sale.no,
      lineIndex: idx, name: line.name, imei: line.imei, qty: qty, amount: amount,
      cost: r2(num(line.cost) * qty), mode: mode
    };
    // رجوع للمخزن
    var p = state.products.find(function (x) { return x.id === line.pid; });
    if (p) {
      if (p.kind === 'phone') {
        var unit = (p.imeis || []).find(function (i) { return i.imei === line.imei; });
        if (unit) { unit.sold = false; unit.saleId = null; }
      } else {
        p.qty = num(p.qty) + qty;
      }
    }
    var cust = sale.customerId ? state.customers.find(function (c) { return c.id === sale.customerId; }) : null;
    /* الرد بيتخصم الأول من مديونية العميل، والباقي كاش — مهما كانت طريقة الرد،
       عشان مايتدفعش كاش أكتر من اللي اتدفع فعلاً في الفاتورة */
    var cashOut = amount;
    if (cust) {
      var bal = Math.max(0, num(cust.balance));
      var applied = Math.min(amount, bal);
      if (applied > 0) {
        cust.balance = r2(bal - applied);
        cashOut = r2(amount - applied);
        ret.debtReduced = applied;
      }
    }
    if (cashOut > 0) {
      state.cash.push({
        id: uid(), ts: ret.ts, box: 'main', type: 'out', amount: cashOut,
        label: 'مرتجع فاتورة #' + sale.no, ref: ret.id
      });
    }
    state.returns.push(ret);
    return ret;
  }

  /* ---------- العملاء والآجل ---------- */
  function addCustomer(state, data) {
    var c = { id: uid(), name: String(data.name || '').trim(), phone: data.phone || '', balance: r2(data.balance), createdAt: Date.now() };
    state.customers.push(c);
    return c;
  }
  function collectDebt(state, customerId, amount, box) {
    var c = state.customers.find(function (x) { return x.id === customerId; });
    if (!c) throw new Error('العميل مش موجود');
    var amt = r2(amount);
    if (amt <= 0) throw new Error('المبلغ لازم يكون أكبر من صفر');
    if (amt > num(c.balance)) amt = r2(num(c.balance));
    c.balance = r2(num(c.balance) - amt);
    reconcileDebts(state);
    state.cash.push({
      id: uid(), ts: Date.now(), box: box === 'repair' ? 'repair' : 'main', type: 'in',
      amount: amt, label: 'قبض من ' + c.name, ref: c.id
    });
    return c;
  }
  function totalDebts(state) {
    return r2(state.customers.reduce(function (s, c) { return s + num(c.balance); }, 0));
  }
  function debtorsCount(state) {
    return state.customers.filter(function (c) { return num(c.balance) > 0; }).length;
  }

  /* ---------- الخزنة ---------- */
  function addCashMove(state, data) {
    var m = {
      id: uid(), ts: data.ts || Date.now(),
      box: data.box === 'repair' ? 'repair' : 'main',
      type: data.type === 'out' ? 'out' : 'in',
      amount: r2(Math.abs(num(data.amount))),
      label: data.label || 'حركة يدوية',
      ref: data.ref || null
    };
    state.cash.push(m);
    return m;
  }
  function cashBalance(state, box, upto) {
    box = box === 'repair' ? 'repair' : 'main';
    var t = 0;
    state.cash.forEach(function (m) {
      if (m.box !== box) return;
      if (upto && m.ts >= upto) return;
      t += (m.type === 'out' ? -1 : 1) * num(m.amount);
    });
    return r2(t);
  }
  function cashDay(state, box, day) {
    box = box === 'repair' ? 'repair' : 'main';
    var start = new Date(day + 'T00:00:00').getTime();
    var end = start + 86400000;
    var opening = cashBalance(state, box, start);
    var inn = 0, out = 0, moves = [];
    state.cash.forEach(function (m) {
      if (m.box !== box || m.ts < start || m.ts >= end) return;
      moves.push(m);
      if (m.type === 'out') out += num(m.amount); else inn += num(m.amount);
    });
    return {
      opening: opening, in: r2(inn), out: r2(out),
      closing: r2(opening + inn - out), moves: moves
    };
  }

  /* ---------- المصاريف ---------- */
  function addExpense(state, data) {
    var e = {
      id: uid(), ts: data.ts || Date.now(), title: String(data.title || 'مصروف').trim(),
      category: data.category || 'عام', amount: r2(Math.abs(num(data.amount))),
      box: data.box === 'repair' ? 'repair' : 'main'
    };
    if (e.amount <= 0) throw new Error('اكتب مبلغ المصروف');
    state.expenses.push(e);
    state.cash.push({ id: uid(), ts: e.ts, box: e.box, type: 'out', amount: e.amount, label: 'مصروف: ' + e.title, ref: e.id });
    return e;
  }

  /* ---------- الصيانة ---------- */
  function addRepair(state, data) {
    var r = {
      id: uid(), no: state.counters.repair++, ts: Date.now(),
      customer: String(data.customer || '').trim() || 'عميل',
      phone: data.phone || '',
      device: data.device || '',
      fault: data.fault || '',
      work: data.work || '',
      price: r2(data.price),
      paid: 0,
      status: 'open',
      deliveredAt: null
    };
    state.repairs.push(r);
    return r;
  }
  function payRepair(state, id, amount) {
    var r = state.repairs.find(function (x) { return x.id === id; });
    if (!r) throw new Error('أمر الصيانة مش موجود');
    var amt = r2(amount);
    if (amt <= 0) throw new Error('المبلغ لازم يكون أكبر من صفر');
    var remaining = r2(num(r.price) - num(r.paid));
    if (remaining <= 0) throw new Error('أمر الصيانة متحصّل بالكامل');
    if (amt > remaining) amt = remaining;
    r.paid = r2(num(r.paid) + amt);
    state.cash.push({ id: uid(), ts: Date.now(), box: 'repair', type: 'in', amount: amt, label: 'صيانة #' + r.no, ref: r.id });
    return r;
  }
  function deliverRepair(state, id, work) {
    var r = state.repairs.find(function (x) { return x.id === id; });
    if (!r) throw new Error('أمر الصيانة مش موجود');
    if (work != null && work !== '') r.work = work;
    r.status = 'done';
    r.deliveredAt = Date.now();
    return r;
  }

  /* ---------- التحويلات والخدمات ---------- */
  function addTransfer(state, data) {
    var t = {
      id: uid(), ts: Date.now(),
      name: String(data.name || '').trim() || 'بدون اسم',
      phone: data.phone || '',
      kind: data.kind === 'payable' ? 'payable' : 'receivable',
      amount: r2(Math.abs(num(data.amount))),
      paid: 0,
      note: data.note || '',
      settledAt: null
    };
    if (t.amount <= 0) throw new Error('اكتب المبلغ');
    state.transfers.push(t);
    return t;
  }
  function settleTransfer(state, id, amount) {
    var t = state.transfers.find(function (x) { return x.id === id; });
    if (!t) throw new Error('التحويل مش موجود');
    var remaining = r2(num(t.amount) - num(t.paid));
    if (remaining <= 0) throw new Error('التحويل مسدد بالكامل');
    var amt = r2(Math.abs(num(amount)) || remaining);
    if (amt <= 0) throw new Error('المبلغ لازم يكون أكبر من صفر');
    if (amt > remaining) amt = remaining;
    t.paid = r2(num(t.paid) + amt);
    // فلوس عند الناس (receivable) بتتحصّل = دخل الخزنة، واللي علينا (payable) بنسدده = خارج من الخزنة
    var moneyIn = t.kind === 'receivable';
    state.cash.push({
      id: uid(), ts: Date.now(), box: 'main', type: moneyIn ? 'in' : 'out', amount: amt,
      label: (moneyIn ? 'قبض ' : 'سداد ') + t.name, ref: t.id
    });
    if (num(t.paid) >= num(t.amount)) t.settledAt = Date.now();
    return t;
  }

  /* ---------- التقارير ---------- */
  function inRange(ts, from, to) {
    if (from) {
      var f = new Date(from + 'T00:00:00').getTime();
      if (ts < f) return false;
    }
    if (to) {
      var e = new Date(to + 'T00:00:00').getTime() + 86400000;
      if (ts >= e) return false;
    }
    return true;
  }
  /* تحقق صارم من المبالغ: أرقام موجبة بس، بدون فواصل ولا حروف، وبحد أقصى معقول */
  var MAX_MONEY = 1000000;
  function moneyStrict(raw, opts) {
    opts = opts || {};
    var str = String(raw == null ? '' : raw).trim();
    if (!str) {
      if (opts.allowEmpty) return { ok: true, value: 0 };
      return { ok: false, reason: 'اكتب المبلغ' };
    }
    if (!/^[0-9]+(\.[0-9]{1,2})?$/.test(str)) return { ok: false, reason: 'اكتب رقم صحيح بدون فواصل أو حروف' };
    var v = Number(str);
    if (!isFinite(v) || v < 0) return { ok: false, reason: 'رقم غير صالح' };
    var max = opts.max || MAX_MONEY;
    if (v > max) return { ok: false, reason: 'الرقم أكبر من الحد الأقصى ' + fmt(max) };
    return { ok: true, value: r2(v) };
  }

  /* تعديل تاريخ عملية بعد الحفظ + ترحيل حركات الخزنة المرتبطة بيها */
  function editDate(state, kind, id, ts) {
    ts = Number(ts);
    if (!ts || isNaN(ts)) throw new Error('تاريخ غير صالح');
    var rec = null;
    if (kind === 'sale') rec = state.sales.find(function (x) { return x.id === id; });
    else if (kind === 'expense') rec = state.expenses.find(function (x) { return x.id === id; });
    else if (kind === 'repair') rec = state.repairs.find(function (x) { return x.id === id; });
    else if (kind === 'return') rec = (state.returns || []).find(function (x) { return x.id === id; });
    if (!rec) throw new Error('العملية مش موجودة');
    rec.ts = ts;
    (state.cash || []).forEach(function (m) { if (m.ref === id) m.ts = ts; });
    return rec;
  }

  function reports(state, from, to) {
    var sales = state.sales.filter(function (s) { return inRange(s.ts, from, to); });
    var returns = state.returns.filter(function (r) { return inRange(r.ts, from, to); });
    var expenses = state.expenses.filter(function (e) { return inRange(e.ts, from, to); });
    var repairs = state.repairs.filter(function (r) { return inRange(r.ts, from, to); });

    var salesTotal = 0, salesCost = 0, gross = 0, discount = 0;
    sales.forEach(function (s) {
      salesTotal += num(s.total); salesCost += num(s.cost); gross += num(s.profit); discount += num(s.discount);
    });
    var retTotal = 0, retCost = 0;
    returns.forEach(function (r) { retTotal += num(r.amount); retCost += num(r.cost); });
    var expTotal = expenses.reduce(function (a, e) { return a + num(e.amount); }, 0);
    var repairRevenue = repairs.reduce(function (a, r) { return a + num(r.paid); }, 0);
    var repairDue = repairs.filter(function (r) { return r.status !== 'done'; })
      .reduce(function (a, r) { return a + (num(r.price) - num(r.paid)); }, 0);
    var repairDoneDue = repairs.filter(function (r) { return r.status === 'done'; })
      .reduce(function (a, r) { return a + Math.max(0, num(r.price) - num(r.paid)); }, 0);

    var netSales = r2(salesTotal - retTotal);
    var netCost = r2(salesCost - retCost);
    var grossProfit = r2(netSales - netCost);
    var netProfit = r2(grossProfit + repairRevenue - expTotal);

    var best = {};
    function bestRow(name, pid) {
      var k = pid || ('n:' + name);
      if (!best[k]) best[k] = { name: name, qty: 0, revenue: 0, profit: 0 };
      return best[k];
    }
    sales.forEach(function (s) {
      // الخصم بيتوزع على السطور بنسبة قيمتها، عشان الإيراد يطابق إجمالي الفاتورة
      var factor = num(s.subtotal) > 0 ? (num(s.total) / num(s.subtotal)) : 1;
      s.lines.forEach(function (l) {
        var row = bestRow(l.name, l.pid);
        var rev = r2(lineTotal(l) * factor);
        row.qty += num(l.qty);
        row.revenue += rev;
        row.profit += r2(rev - num(l.cost) * num(l.qty));
      });
    });
    returns.forEach(function (r) {
      var sale = state.sales.find(function (x) { return x.id === r.saleId; });
      var line = sale && sale.lines[num(r.lineIndex)];
      var row = bestRow(r.name, line ? line.pid : null);
      row.qty -= num(r.qty);
      row.revenue -= num(r.amount);
      row.profit -= r2(num(r.amount) - num(r.cost));
    });
    var bestList = Object.keys(best).map(function (k) { return best[k]; })
      .sort(function (a, b) { return b.qty - a.qty; }).slice(0, 10);

    return {
      from: from, to: to,
      invoices: sales.length,
      salesTotal: r2(salesTotal),
      discount: r2(discount),
      returnsTotal: r2(retTotal),
      netSales: netSales,
      cost: netCost,
      grossProfit: grossProfit,
      repairRevenue: r2(repairRevenue),
      repairDue: r2(repairDue),
      repairDoneDue: r2(repairDoneDue),
      expenses: r2(expTotal),
      netProfit: netProfit,
      debts: totalDebts(state),
      payables: r2(state.transfers.filter(function (t) { return t.kind === 'payable'; })
        .reduce(function (a, t) { return a + (num(t.amount) - num(t.paid)); }, 0)),
      receivables: r2(state.transfers.filter(function (t) { return t.kind === 'receivable'; })
        .reduce(function (a, t) { return a + (num(t.amount) - num(t.paid)); }, 0)),
      best: bestList,
      sales: sales.slice().sort(function (a, b) { return b.ts - a.ts; })
    };
  }

  function dayStats(state, day) {
    var s = state.sales.filter(function (x) { return dayISO(new Date(x.ts)) === day; });
    var rets = (state.returns || []).filter(function (r) { return dayISO(new Date(r.ts)) === day; });
    var total = s.reduce(function (a, x) { return a + num(x.total); }, 0);
    var profit = s.reduce(function (a, x) { return a + num(x.profit); }, 0);
    var retAmount = rets.reduce(function (a, r) { return a + num(r.amount); }, 0);
    var retProfit = rets.reduce(function (a, r) { return a + (num(r.amount) - num(r.cost)); }, 0);
    var exp = state.expenses.filter(function (e) { return dayISO(new Date(e.ts)) === day; })
      .reduce(function (a, e) { return a + num(e.amount); }, 0);
    var netProfit = r2(profit - retProfit);
    return {
      count: s.length, total: r2(total - retAmount), gross: r2(total), returns: r2(retAmount),
      profit: netProfit, grossProfit: r2(profit), expenses: r2(exp), net: r2(netProfit - exp)
    };
  }
  function monthStats(state, ym) {
    var s = state.sales.filter(function (x) { return monthISO(new Date(x.ts)) === ym; });
    var rets = (state.returns || []).filter(function (r) { return monthISO(new Date(r.ts)) === ym; });
    var total = s.reduce(function (a, x) { return a + num(x.total); }, 0);
    var profit = s.reduce(function (a, x) { return a + num(x.profit); }, 0);
    var retAmount = rets.reduce(function (a, r) { return a + num(r.amount); }, 0);
    var retProfit = rets.reduce(function (a, r) { return a + (num(r.amount) - num(r.cost)); }, 0);
    return { count: s.length, total: r2(total - retAmount), profit: r2(profit - retProfit), returns: r2(retAmount) };
  }

  var Core = {
    uid: uid, num: num, r2: r2, fmt: fmt, dayISO: dayISO, monthISO: monthISO,
    fmt0: fmt0, fmtDate: fmtDate, fmtTime: fmtTime, fmtDT: fmtDT, fmtTimeAr: fmtTimeAr, fmtDTAr: fmtDTAr, newState: newState,
    availableQty: availableQty, stockValue: stockValue, lowStock: lowStock,
    addProduct: addProduct, addPhoneUnits: addPhoneUnits, addAccessoryStock: addAccessoryStock,
    lineTotal: lineTotal, saleTotals: saleTotals, makeSale: makeSale, makeReturn: makeReturn,
    addCustomer: addCustomer, collectDebt: collectDebt, totalDebts: totalDebts, debtorsCount: debtorsCount,
    addCashMove: addCashMove, cashBalance: cashBalance, cashDay: cashDay,
    addExpense: addExpense, addRepair: addRepair, payRepair: payRepair, deliverRepair: deliverRepair,
    addTransfer: addTransfer, settleTransfer: settleTransfer,
    returnedQty: returnedQty, returnsForSale: returnsForSale, saleNetDue: saleNetDue,
    lowStockLimit: lowStockLimit, applyCollection: applyCollection, reconcileDebts: reconcileDebts,
    reports: reports, editDate: editDate, moneyStrict: moneyStrict, MAX_MONEY: MAX_MONEY, dayStats: dayStats, monthStats: monthStats, inRange: inRange
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = Core;
  global.Core = Core;
})(typeof window !== 'undefined' ? window : globalThis);

/* ===== db.js ===== */
/* تخزين البيانات على الجهاز: IndexedDB مع بديل localStorage */
(function (global) {
  'use strict';
  var NAME = 'mahalati', STORE = 'kv', VERSION = 1;
  var dbp = null;

  function open() {
    if (dbp) return dbp;
    dbp = new Promise(function (res, rej) {
      if (!global.indexedDB) return rej(new Error('no-idb'));
      var rq = indexedDB.open(NAME, VERSION);
      rq.onupgradeneeded = function () {
        var db = rq.result;
        if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE);
      };
      rq.onsuccess = function () { res(rq.result); };
      rq.onerror = function () { rej(rq.error || new Error('idb-error')); };
      rq.onblocked = function () { rej(new Error('idb-blocked')); };
    });
    return dbp;
  }

  function tx(mode, fn) {
    return open().then(function (db) {
      return new Promise(function (res, rej) {
        var t = db.transaction(STORE, mode);
        var store = t.objectStore(STORE);
        var out = fn(store);
        t.oncomplete = function () { res(out && out.result !== undefined ? out.result : out); };
        t.onerror = function () { rej(t.error); };
        t.onabort = function () { rej(t.error); };
      });
    });
  }

  function idbGet(key) {
    return tx('readonly', function (s) { return s.get(key); });
  }
  function idbSet(key, val) {
    return tx('readwrite', function (s) { s.put(val, key); return { result: val }; });
  }

  function lsGet(key) {
    try { var raw = localStorage.getItem(NAME + ':' + key); return raw ? JSON.parse(raw) : undefined; }
    catch (e) { return undefined; }
  }
  function lsSet(key, val) {
    try { localStorage.setItem(NAME + ':' + key, JSON.stringify(val)); return val; }
    catch (e) { throw new Error('التخزين ممتلئ'); }
  }

  var DB = {
    mode: 'idb',
    load: function () {
      return idbGet('state').then(function (v) {
        if (v) return v;
        var ls = lsGet('state');
        return ls || null;
      }).catch(function () {
        DB.mode = 'local';
        return lsGet('state') || null;
      });
    },
    save: function (state) {
      if (DB.mode === 'local') return Promise.resolve(lsSet('state', state));
      return idbSet('state', state).catch(function () {
        DB.mode = 'local';
        return lsSet('state', state);
      });
    },
    saveSnapshot: function (name, json) {
      var list = [];
      return idbGet('snapshots').catch(function () { return null; }).then(function (v) {
        list = Array.isArray(v) ? v : [];
        list.unshift({ name: name, ts: Date.now(), size: json.length, json: json });
        list = list.slice(0, 5);
        return idbSet('snapshots', list).catch(function () { return null; });
      });
    },
    listSnapshots: function () {
      return idbGet('snapshots').catch(function () { return null; }).then(function (v) {
        return (Array.isArray(v) ? v : []).map(function (s) {
          return { name: s.name, ts: s.ts, size: s.size };
        });
      });
    },
    getSnapshot: function (ts) {
      return idbGet('snapshots').catch(function () { return null; }).then(function (v) {
        var list = Array.isArray(v) ? v : [];
        return list.find(function (s) { return s.ts === ts; }) || null;
      });
    },
    clear: function () {
      return idbSet('state', null).catch(function () { return null; });
    }
  };

  global.DB = DB;
})(typeof window !== 'undefined' ? window : globalThis);

/* ===== app.js ===== */
/* محلّي — الهيكل العام: الحالة، التنقل، الرئيسية، الفاتورة */
(function (global) {
  'use strict';
  var C = window.Core;
  var S = null;

  var ui = {
    cart: [], pay: 'cash', customerId: '', discount: '', paid: '',
    search: '', tab: 'all', reportPeriod: 'today', reportFrom: C.dayISO(), reportTo: C.dayISO(),
    cashBox: 'main', cashDay: C.dayISO(), expPeriod: 'month', invId: null, busy: false
  };

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function money(n) { return C.fmt(n) + ' ' + (S ? S.settings.currency : 'ج.م'); }
  function ico(n) { return '<svg class="ico" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; }
  function val(id) { var e = document.getElementById(id); return e ? e.value : ''; }
  function numv(id) { return C.num(val(id)); }
  function toast(msg, isErr) {
    var t = document.getElementById('toast');
    t.textContent = msg;
    t.className = 'toast show' + (isErr ? ' err' : '');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.className = 'toast'; }, 2600);
  }
  var saveTimer = null;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () { saveTimer = null; DB.save(S).catch(function () { toast('مشكلة في حفظ البيانات', true); }); }, 100);
  }
  /* حفظ فوري قبل ما التاب يتقفل أو المتصفح يروح للخلفية */
  function flushSave() {
    if (!S) return;
    if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
    try { DB.save(S).catch(function () { }); } catch (e) { }
  }
  global.addEventListener('pagehide', flushSave);
  global.addEventListener('beforeunload', flushSave);
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') flushSave();
  });
  function refresh() { save(); render(); }

  function modal(title, html, wide) {
    var root = document.getElementById('modal-root');
    root.innerHTML =
      '<div class="modal-bg" data-act="modal-bg"><div class="modal" role="dialog" aria-modal="true">' +
      '<div class="modal-h"><h3>' + esc(title) + '</h3><button class="modal-x" data-act="modal-close" aria-label="إغلاق">✕</button></div>' +
      html + '</div></div>';
    var first = root.querySelector('input,select,textarea');
    if (first && !('ontouchstart' in window)) setTimeout(function () { first.focus(); }, 60);
  }
  function closeModal() { document.getElementById('modal-root').innerHTML = ''; }

  function go(r) {
    if (location.hash === '#/' + r) { route(); return; }
    location.hash = '#/' + r;
  }

  /* ---------- invoice markup ---------- */
  function invHTML(sale) {
    var st = S.settings;
    var netDue = C.saleNetDue(S, sale);
    var rows = sale.lines.map(function (l, i) {
      return '<tr><td>' + (i + 1) + '</td><td>' + esc(l.name) +
        (l.imei ? '<div class="inv-imei">IMEI: ' + esc(l.imei) + '</div>' : '') +
        '</td><td>' + l.qty + '</td><td>' + C.fmt(l.price) + '</td><td>' + C.fmt(l.price * l.qty) + '</td></tr>';
    }).join('');
    var payTxt = sale.payment === 'credit' ? 'آجل' : (sale.payment === 'visa' ? 'فيزا' : 'كاش');
    var h = '';
    h += '<div class="inv">';
    if (st.logo) h += '<img src="' + st.logo + '" alt="" style="display:block;margin:0 auto 6px;max-height:56px;max-width:60%">';
    h += '<h4>' + esc(st.shopName) + '</h4>';
    if (st.phone || st.address) h += '<div class="inv-meta">' + esc(st.phone) + (st.address ? ' — ' + esc(st.address) : '') + '</div>';
    h += '<div class="inv-meta">فاتورة رقم <b>' + sale.no + '</b></div>';
    h += '<div class="inv-meta inv-date"><span dir="ltr">' + C.fmtDTAr(sale.ts) + '</span></div>';
    if (sale.customerName) h += '<div class="inv-meta">العميل: ' + esc(sale.customerName) + '</div>';
    if (sale.seller) h += '<div class="inv-meta">البائع: ' + esc(sale.seller) + '</div>';
    h += '<table><thead><tr><th>#</th><th>الصنف</th><th>كمية</th><th>سعر</th><th>إجمالي</th></tr></thead><tbody>' + rows + '</tbody></table>';
    h += '<div style="margin-top:8px">';
    if (sale.discount > 0) {
      h += '<div class="tot"><span>الإجمالي قبل الخصم</span><span>' + C.fmt(sale.subtotal) + '</span></div>';
      h += '<div class="tot"><span>الخصم</span><span>- ' + C.fmt(sale.discount) + '</span></div>';
    }
    h += '<div class="tot big"><span>الإجمالي</span><span>' + C.fmt(sale.total) + ' ' + esc(st.currency) + '</span></div>';
    h += '<div class="tot"><span>طريقة الدفع</span><span>' + payTxt + '</span></div>';
    if (sale.payment === 'credit') {
      h += '<div class="tot"><span>مدفوع</span><span>' + C.fmt(sale.paid) + '</span></div>';
      h += '<div class="tot"><span>الباقي</span><span>' + C.fmt(netDue) + '</span></div>';
    }
    h += '</div>';
    if (st.footer) h += '<div class="foot">' + esc(st.footer) + '</div>';
    h += '</div>';
    return h;
  }

  var PRINT_SIZES = {
    '80': { label: 'رول 80 مم', css: '@page{size:80mm auto;margin:4mm} #print-area .inv{width:72mm;font-size:10.5px}' },
    '58': { label: 'رول 58 مم', css: '@page{size:58mm auto;margin:3mm} #print-area .inv{width:52mm;font-size:9px}' },
    'a4': { label: 'ورق A4', css: '@page{size:A4;margin:12mm} #print-area .inv{width:100%;font-size:13px}' }
  };
  function preparePrint(sale, size) {
    size = PRINT_SIZES[size] ? size : '80';
    var area = document.getElementById('print-area');
    area.innerHTML = invHTML(sale);
    var tag = document.getElementById('print-size-style');
    if (!tag) { tag = document.createElement('style'); tag.id = 'print-size-style'; document.head.appendChild(tag); }
    tag.textContent = PRINT_SIZES[size].css;
    document.body.className = document.body.className.replace(/\bprint-\w+/g, '').trim() + ' print-' + size;
    return area;
  }
  function printInvoice(sale, size) {
    var area = preparePrint(sale, size);
    setTimeout(function () {
      window.print();
      setTimeout(function () { area.innerHTML = ''; }, 800);
    }, 60);
  }
  function askPrint(sale) {
    var h = '<div class="tiny" style="margin-bottom:10px">مقاس الطباعة</div><div class="row-btns" style="flex-direction:column">';
    ['80', '58', 'a4'].forEach(function (k) {
      h += '<button class="btn" data-act="do-print" data-id="' + sale.id + '" data-size="' + k + '">' + PRINT_SIZES[k].label + '</button>';
    });
    h += '</div>';
    modal('طباعة فاتورة #' + sale.no, h);
  }

  function drawInvoice(sale) {
    var st = S.settings;
    var lines = sale.lines;
    var W = 760, pad = 30;
    var rowH = 38;
    var H = 250 + lines.length * rowH + (sale.payment === 'credit' ? 60 : 0) + 130;
    var cv = document.createElement('canvas');
    var scale = 2;
    cv.width = W * scale; cv.height = H * scale;
    var x = cv.getContext('2d');
    x.scale(scale, scale);
    x.fillStyle = '#ffffff'; x.fillRect(0, 0, W, H);
    x.direction = 'rtl'; x.textAlign = 'right'; x.textBaseline = 'alphabetic';
    var F = '"Cairo","Tahoma","Arial",sans-serif';

    x.fillStyle = '#0B0B0F';
    x.fillRect(0, 0, W, 8);
    var y = 58;
    x.fillStyle = '#111';
    x.font = 'bold 30px ' + F;
    x.fillText(st.shopName, W - pad, y);
    y += 26;
    x.font = '17px ' + F; x.fillStyle = '#555';
    if (st.phone) { x.fillText(st.phone, W - pad, y); y += 22; }
    if (st.address) { x.fillText(st.address, W - pad, y); y += 22; }
    x.font = 'bold 18px ' + F; x.fillStyle = '#111';
    x.fillText('فاتورة رقم ' + sale.no, W - pad, y);
    x.font = '16px ' + F; x.fillStyle = '#555';
    var dtTxt = C.fmtDTAr(sale.ts);
    x.textAlign = 'left';
    var dtSize = 16;
    while (x.measureText(dtTxt).width > (W - pad * 2) * 0.52 && dtSize > 10) {
      dtSize -= 1; x.font = dtSize + 'px ' + F;
    }
    x.fillText(dtTxt, pad, y);
    x.textAlign = 'right';
    y += 26;
    if (sale.customerName) { x.fillText('العميل: ' + sale.customerName, W - pad, y); y += 22; }
    if (sale.seller) { x.fillText('البائع: ' + sale.seller, pad, y); y += 22; }

    y += 6;
    x.fillStyle = '#EFE7D2'; x.fillRect(pad, y - 20, W - pad * 2, 30);
    x.fillStyle = '#111'; x.font = 'bold 15px ' + F;
    x.fillText('الصنف', W - pad - 8, y);
    x.textAlign = 'center';
    x.fillText('كمية', 190, y); x.fillText('سعر', 130, y); x.fillText('إجمالي', 60, y);
    x.textAlign = 'right';
    y += 30;

    lines.forEach(function (l) {
      x.font = '15px ' + F; x.fillStyle = '#111';
      var name = l.name.length > 30 ? l.name.slice(0, 29) + '…' : l.name;
      x.fillText(name, W - pad - 8, y);
      if (l.imei) { x.font = '11px ' + F; x.fillStyle = '#777'; x.fillText('IMEI ' + l.imei, W - pad - 8, y + 14); }
      x.font = '15px ' + F; x.fillStyle = '#111'; x.textAlign = 'center';
      x.fillText(String(l.qty), 190, y);
      x.fillText(C.fmt(l.price), 130, y);
      x.fillText(C.fmt(l.price * l.qty), 60, y);
      x.textAlign = 'right';
      y += rowH;
      x.strokeStyle = '#eee'; x.beginPath(); x.moveTo(pad, y - 14); x.lineTo(W - pad, y - 14); x.stroke();
    });

    y += 6;
    function total(label, v, big) {
      x.font = (big ? 'bold 21px ' : '16px ') + F;
      x.fillStyle = big ? '#111' : '#555';
      x.textAlign = 'left'; x.fillText(v, pad + 4, y);
      x.textAlign = 'right'; x.fillText(label, W - pad - 4, y);
      y += big ? 32 : 24;
    }
    if (sale.discount > 0) { total('الإجمالي قبل الخصم', C.fmt(sale.subtotal)); total('الخصم', '- ' + C.fmt(sale.discount)); }
    total('الإجمالي', C.fmt(sale.total) + ' ' + st.currency, true);
    total('طريقة الدفع', sale.payment === 'credit' ? 'آجل' : (sale.payment === 'visa' ? 'فيزا' : 'كاش'));
    if (sale.payment === 'credit') { total('مدفوع', C.fmt(sale.paid)); total('الباقي', C.fmt(C.saleNetDue(S, sale))); }
    if (st.footer) {
      x.font = '14px ' + F; x.fillStyle = '#777'; x.textAlign = 'center';
      x.fillText(st.footer, W / 2, y + 14);
    }
    return cv;
  }

  function dataUrlToBlob(url) {
    var bin = atob(url.split(',')[1]);
    var arr = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return new Blob([arr], { type: 'image/png' });
  }
  function saveBlob(blob, name) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
  }
  /* صورة الفاتورة: على الموبايل بتفتح قائمة المشاركة (واتساب)، وعلى الكمبيوتر بتنزل.
     بنجهّز الصورة قبل ما ننادي المشاركة عشان سفاري على الآيفون يسمح بيها جوه لمسة الزرار. */
  function shareInvoiceImage(sale) {
    var blob, file, name = 'invoice-' + sale.no + '.png';
    try {
      blob = dataUrlToBlob(drawInvoice(sale).toDataURL('image/png'));
      file = new File([blob], name, { type: 'image/png' });
    } catch (e) { toast('تعذّر تجهيز صورة الفاتورة', true); return; }
    var canFile = !!(navigator.canShare && navigator.canShare({ files: [file] }));
    if (canFile && navigator.share) {
      var p;
      try {
        p = navigator.share({
          files: [file],
          title: 'فاتورة ' + sale.no,
          text: S.settings.shopName + ' — فاتورة رقم ' + sale.no + ' بمبلغ ' + C.fmt(sale.total) + ' ' + S.settings.currency
        });
      } catch (e) { p = null; }
      if (p && p.catch) {
        p.catch(function (err) {
          if (err && (err.name === 'AbortError' || err.name === 'NotAllowedError' && err.message && /cancel/i.test(err.message))) return;
          if (err && err.name === 'AbortError') return;
          saveBlob(blob, name);
          toast('مشاركة الصورة مش متاحة — اتحفظت على الجهاز، ابعتها من واتساب');
        });
      }
      return;
    }
    saveBlob(blob, name);
    toast('اتحفظت صورة الفاتورة على الجهاز — ابعتها من واتساب');
  }

  /* ---------- views / actions registry ---------- */
  var views = {};
  var actions = {};

  var TITLES = {
    home: 'الرئيسية', sell: 'فاتورة بيع', quick: 'بيع سريع', inventory: 'المخزن', product: 'صنف',
    customers: 'العملاء', credit: 'زبون آجل', returns: 'المرتجعات', cash: 'الخزنة', expenses: 'المصاريف',
    repairs: 'الصيانة', transfers: 'تحويلات وخدمات', reports: 'التقارير', backup: 'نسخة احتياطية',
    settings: 'الإعدادات', more: 'كل الأقسام', invoice: 'فاتورة'
  };

  var TABS = {
    home: 'home', sell: 'sell', quick: 'sell', inventory: 'inventory', product: 'inventory',
    reports: 'reports', invoice: 'reports',
    cash: 'more', expenses: 'more', repairs: 'more', transfers: 'more', customers: 'more',
    credit: 'more', settings: 'more', backup: 'more', returns: 'sell'
  };

  function route() {
    if (!S) return;
    if (global.Lic && !global.Lic.ok()) { global.Lic.showLock(); return; }
    var raw = location.hash.replace(/^#\/?/, '');
    var parts = raw.split('/').filter(Boolean);
    var name = parts[0] || 'home';
    var view = views[name] || views.home;
    var out;
    try {
      out = view(parts.slice(1));
    } catch (e) {
      out = '<div class="card"><b>مشكلة في الشاشة</b><div class="tiny">' + esc(e.message) + '</div></div>';
      console.error(e);
    }
    document.getElementById('view').innerHTML = out;
    document.title = (TITLES[name] || 'محلّي') + ' — ' + S.settings.shopName;
    var tabKey = TABS[name] || '';
    Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (t) {
      t.classList.toggle('on', t.getAttribute('data-to') === tabKey);
    });
    window.scrollTo(0, 0);
    if (typeof views._after === 'object' && views._after[name]) { try { views._after[name](parts.slice(1)); } catch (e) { } }
  }

  function paintBrand() {
    var st = S.settings;
    var brand = document.querySelector('.brand');
    if (!brand) return;
    var mark = st.logo
      ? '<img class="brand-logo" src="' + st.logo + '" alt="">'
      : '<div class="brand-mark">' + esc((st.shopName || 'A').trim().charAt(0)) + '</div>';
    brand.innerHTML = mark +
      '<div class="brand-txt"><div class="brand-name">' + esc(st.shopName || 'Ahmed Fayez') +
      '</div><div class="brand-sub">محاسبة المحل</div></div>';
  }

  function render() { if (!S) return; paintBrand(); route(); }

  /* ---------- home ---------- */
  views.home = function () {
    var today = C.dayISO();
    var d = C.dayStats(S, today);
    var repDay = C.reports(S, today, today); /* نفس حساب التقارير: مبيعات − مرتجعات + صيانة − مصاريف */
    var m = C.monthStats(S, C.monthISO());
    var low = C.lowStock(S);
    var debts = C.totalDebts(S);
    var openRep = S.repairs.filter(function (r) { return r.status === 'open'; }).length;
    var h = '';
    h += '<div class="hero">';
    h += '<div class="hero-label">مبيعات النهاردة — ' + C.fmtDate(Date.now()) + '</div>';
    h += '<div class="hero-value mono">' + C.fmt0(d.total) + ' <small>' + esc(S.settings.currency) + '</small></div>';
    h += '<div class="hero-row">';
    h += '<div class="hero-kpi">فواتير<b>' + d.count + '</b></div>';
    h += '<div class="hero-kpi">صافي ربح النهاردة<b>' + C.fmt0(repDay.netProfit) + '</b></div>';
    h += '<div class="hero-kpi">الشهر<b>' + C.fmt0(m.total) + '</b></div>';
    h += '<div class="hero-kpi">في الدرج<b>' + C.fmt0(C.cashBalance(S, 'main')) + '</b></div>';
    h += '</div></div>';

    if (low.length || debts > 0 || openRep) {
      h += '<div class="card tight">';
      h += '<div class="list">';
      if (debts > 0) h += '<button class="item" data-act="go" data-to="credit"><div class="item-main"><div class="item-t">مديونية العملاء</div><div class="item-s">' + C.debtorsCount(S) + ' عميل عليهم فلوس</div></div><div class="item-v">' + C.fmt(debts) + '</div></button>';
      if (low.length) h += '<button class="item" data-act="go" data-to="inventory"><div class="item-main"><div class="item-t">أصناف قربت تخلص</div><div class="item-s">راجع المخزن قبل ما تبيع</div></div><div class="item-v">' + low.length + '<small>صنف</small></div></button>';
      if (openRep) h += '<button class="item" data-act="go" data-to="repairs"><div class="item-main"><div class="item-t">أوامر صيانة مفتوحة</div><div class="item-s">أجهزة لسه عندك</div></div><div class="item-v">' + openRep + '<small>جهاز</small></div></button>';
      h += '</div></div>';
    }

    var lastB = S.settings.lastBackupAt || 0;
    var daysSince = lastB ? Math.floor((Date.now() - lastB) / 86400000) : -1;
    if (daysSince < 0 || daysSince >= 7) {
      h += '<div class="card tight"><button class="item" data-act="go" data-to="backup">' +
        '<div class="item-main"><div class="item-t">' + (daysSince < 0 ? 'خد نسخة احتياطية' : 'بقالك ' + daysSince + ' يوم من غير نسخة') + '</div>' +
        '<div class="item-s">البيانات على الجهاز — النسخة بتحميك لو الموبايل اتغير أو البيانات اتمسحت</div></div>' +
        '<div class="item-v">نسخة</div></button></div>';
    }
    h += '<div class="sect-title">الأقسام</div><div class="grid">';
    var tiles = [
      ['sell', 'receipt', 'فاتورة بيع'], ['quick', 'bolt', 'بيع سريع'], ['inventory', 'box', 'المخزن'],
      ['customers', 'users', 'العملاء'], ['credit', 'clock', 'زبون آجل'], ['returns', 'return', 'المرتجعات'],
      ['cash', 'wallet', 'الخزنة'], ['expenses', 'calc', 'المصاريف'], ['repairs', 'wrench', 'الصيانة'],
      ['transfers', 'transfer', 'تحويلات'], ['reports', 'chart', 'التقارير'], ['backup', 'save', 'نسخة احتياطية'],
      ['settings', 'settings', 'الإعدادات']
    ];
    tiles.forEach(function (t) {
      h += '<button class="tile" data-act="go" data-to="' + t[0] + '">' + ico(t[1]) + '<span>' + t[2] + '</span></button>';
    });
    h += '</div>';

    var recent = S.sales.slice(-4).reverse();
    if (recent.length) {
      h += '<div class="sect-title">آخر الفواتير</div><div class="list">';
      recent.forEach(function (s) {
        h += '<button class="item" data-act="open-invoice" data-id="' + s.id + '"><div class="item-main"><div class="item-t">فاتورة #' + s.no + ' — ' + esc(s.customerName || 'عميل نقدي') + '</div><div class="item-s">' + C.fmtDT(s.ts) + ' · ' + (s.payment === 'credit' ? 'آجل' : s.payment === 'visa' ? 'فيزا' : 'كاش') + '</div></div><div class="item-v">' + C.fmt(s.total) + '</div></button>';
      });
      h += '</div>';
    }
    h += '<div class="tiny" style="text-align:center;margin:18px 0 6px">البيانات محفوظة على الجهاز · شغال بدون نت</div>';
    return h;
  };

  views.more = function () {
    var groups = [
      ['البيع', [['sell', 'receipt', 'فاتورة بيع'], ['quick', 'bolt', 'بيع سريع'], ['returns', 'return', 'المرتجعات']]],
      ['المخزن والعملاء', [['inventory', 'box', 'المخزن'], ['customers', 'users', 'العملاء'], ['credit', 'clock', 'زبون آجل']]],
      ['الفلوس', [['cash', 'wallet', 'الخزنة'], ['expenses', 'calc', 'المصاريف'], ['repairs', 'wrench', 'الصيانة'], ['transfers', 'transfer', 'تحويلات']]],
      ['الإدارة', [['reports', 'chart', 'التقارير'], ['backup', 'save', 'نسخة احتياطية'], ['settings', 'settings', 'الإعدادات']]]
    ];
    var h = '';
    groups.forEach(function (g) {
      h += '<div class="sect-title">' + g[0] + '</div><div class="grid">';
      g[1].forEach(function (t) {
        h += '<button class="tile" data-act="go" data-to="' + t[0] + '">' + ico(t[1]) + '<span>' + t[2] + '</span></button>';
      });
      h += '</div>';
    });
    return h;
  };

  /* ---------- shared actions ---------- */
  actions.go = function (el) { go(el.getAttribute('data-to')); };
  actions['modal-close'] = function () { closeModal(); };
  actions['modal-bg'] = function (el, ev) { if (ev.target === el) closeModal(); };
  actions['print-inv'] = function (el) {
    var sale = S.sales.find(function (x) { return x.id === el.getAttribute('data-id'); });
    if (sale) askPrint(sale);
  };
  actions['do-print'] = function (el) {
    var sale = S.sales.find(function (x) { return x.id === el.getAttribute('data-id'); });
    closeModal();
    if (sale) printInvoice(sale, el.getAttribute('data-size'));
  };
  actions['lic-copy'] = function () {
    var code = global.Lic ? global.Lic.code : '';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(function () { toast('اتنسخ كود الجهاز'); }, function () { toast(code); });
    } else { toast(code); }
  };
  actions['lic-activate'] = function () {
    var el = document.getElementById('lic-key');
    var v = el ? el.value : '';
    var r = global.Lic.save(v);
    if (r.ok) {
      global.Lic.unlock();
      location.hash = '#/home';
      render();
      toast('تم التفعيل' + (r.editionLabel ? ' — ' + r.editionLabel : ''));
    } else {
      global.Lic.showLock(r.reason, true);
    }
  };
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function findRec(kind, id) {
    if (kind === 'sale') return S.sales.find(function (x) { return x.id === id; });
    if (kind === 'expense') return S.expenses.find(function (x) { return x.id === id; });
    if (kind === 'repair') return S.repairs.find(function (x) { return x.id === id; });
    return null;
  }
  actions['edit-date'] = function (el) {
    var kind = el.getAttribute('data-kind'), id = el.getAttribute('data-id');
    var rec = findRec(kind, id);
    if (!rec) { toast('العملية مش موجودة', true); return; }
    var d = new Date(rec.ts);
    var dISO = C.dayISO(d), tStr = pad2(d.getHours()) + ':' + pad2(d.getMinutes());
    modal('تعديل التاريخ',
      '<div class="field"><label>التاريخ</label><input type="date" id="ed-date" value="' + dISO + '"></div>' +
      '<div class="field"><label>الوقت</label><input type="time" id="ed-time" value="' + tStr + '"></div>' +
      '<div class="row-btns" style="margin-top:6px"><button class="btn primary" data-act="do-edit-date" data-kind="' + kind + '" data-id="' + id + '">حفظ</button>' +
      '<button class="btn dark" data-act="modal-close">إلغاء</button></div>' +
      '<div class="tiny" style="margin-top:8px">التعديل بيغيّر ترتيب العملية في الخزنة والتقارير.</div>');
  };
  actions['do-edit-date'] = function (el) {
    var kind = el.getAttribute('data-kind'), id = el.getAttribute('data-id');
    var dv = val('ed-date'), tv = val('ed-time') || '00:00';
    if (!dv) { toast('اختار التاريخ', true); return; }
    var parts = dv.split('-'), tp = tv.split(':');
    var ts = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]), Number(tp[0] || 0), Number(tp[1] || 0), 0, 0).getTime();
    if (!ts || isNaN(ts)) { toast('تاريخ غير صالح', true); return; }
    try { C.editDate(S, kind, id, ts); } catch (e) { toast(e.message || 'مش قادر أعدّل', true); return; }
    closeModal(); refresh(); toast('اتعدل التاريخ');
  };
  actions['open-invoice'] = function (el) { ui.invId = el.getAttribute('data-id'); go('invoice/' + ui.invId); };

  document.addEventListener('click', function (ev) {
    var el = ev.target.closest('[data-act]');
    if (!el) return;
    var act = el.getAttribute('data-act');
    var fn = actions[act];
    if (!fn) return;
    if (el.tagName === 'A' && el.getAttribute('href') && el.getAttribute('href').charAt(0) !== '#') return;
    ev.preventDefault();
    try { fn(el, ev); } catch (e) { console.error(e); toast(e.message || 'حصل خطأ', true); }
  });

  /* ---------- التفعيل ---------- */
  function startApp(st, noStore) {
    var L = global.Lic;
    function go2() {
      if (L && !L.ok()) { L.showLock(); return; }
      if (L) L.unlock();
      render();
      if (noStore) toast('الجهاز منع التخزين — البيانات مش هتتحفظ', true);
      else if (!st) setTimeout(function () { toast('أهلاً بيك — ابدأ من الإعدادات واكتب اسم المحل'); }, 700);
      if (L) L.watch(function () { toast('الترخيص انتهى — فعّل البرنامج تاني. بياناتك زي ما هي', true); });
    }
    if (!L) { go2(); return; }
    L.ready().then(function () {
      L.status();
      go2();
    }).catch(function () { go2(); });
  }

  /* ---------- boot ---------- */
  function boot() {
    DB.load().then(function (st) {
      if (st && st.settings) {
        S = st;
        S.products = S.products || []; S.customers = S.customers || []; S.sales = S.sales || [];
        S.returns = S.returns || []; S.expenses = S.expenses || []; S.repairs = S.repairs || [];
        S.transfers = S.transfers || []; S.cash = S.cash || [];
        S.counters = S.counters || { sale: 1, repair: 1 };
        if (C.reconcileDebts) C.reconcileDebts(S);
        var base = C.newState().settings;
        for (var k in base) if (S.settings[k] === undefined) S.settings[k] = base[k];
      } else {
        S = C.newState();
      }
      startApp(st);
    }).catch(function (e) {
      console.error(e);
      S = C.newState();
      startApp(null, true);
    });

    window.addEventListener('hashchange', route);

    if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
      navigator.serviceWorker.register('sw.js').catch(function () { });
    }
  }

  global.App = {
    C: C, ui: ui,
    get state() { return S; },
    __setState: function (st) { S = st; },
    esc: esc, money: money, ico: ico, val: val, numv: numv, toast: toast,
    modal: modal, closeModal: closeModal, go: go, render: render, route: route,
    refresh: refresh, save: save, views: views, actions: actions,
    invHTML: invHTML, printInvoice: printInvoice, askPrint: askPrint, drawInvoice: drawInvoice, preparePrint: preparePrint, shareInvoiceImage: shareInvoiceImage
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(window);

/* ===== app-sell.js ===== */
/* محلّي — البيع: فاتورة، بيع سريع، عرض فاتورة */
(function () {
  'use strict';
  var App = window.App, C = App.C, ui = App.ui;
  var esc = App.esc, val = App.val, toast = App.toast, money = App.money;

  function S() { return App.state; }

  function cartTotals() {
    var lines = ui.cart.map(function (l) { return { price: l.price, qty: l.qty, cost: l.cost }; });
    return C.saleTotals(lines, C.num(ui.discount));
  }

  function custOptions(selected) {
    var h = '<option value="">— اختر العميل —</option>';
    S().customers.slice().sort(function (a, b) { return a.name.localeCompare(b.name, 'ar'); }).forEach(function (c) {
      h += '<option value="' + c.id + '"' + (c.id === selected ? ' selected' : '') + '>' + esc(c.name) +
        (C.num(c.balance) > 0 ? ' (عليه ' + C.fmt(c.balance) + ')' : '') + '</option>';
    });
    return h;
  }

  /* ---------- sell ---------- */
  function prodList() {
    var q = (ui.search || '').trim().toLowerCase();
    var list = S().products.filter(function (p) {
      if (q && p.name.toLowerCase().indexOf(q) < 0 && String(p.category || '').toLowerCase().indexOf(q) < 0) return false;
      return C.availableQty(p) > 0;
    });
    if (!list.length) return '<div class="empty">مفيش أصناف متاحة' + (q ? ' بالبحث ده' : '') + '.<br>ضيف أصناف من المخزن.</div>';
    var h = '<div class="prod-grid">';
    list.slice(0, 60).forEach(function (p) {
      var qty = C.availableQty(p);
      h += '<button class="prod" data-act="add-prod" data-id="' + p.id + '">' +
        '<div class="prod-t">' + esc(p.name) + '</div>' +
        '<div class="prod-p">' + C.fmt(p.price) + '</div>' +
        '<div class="prod-q">' + (p.kind === 'phone' ? 'IMEI · ' + qty + ' متاح' : 'متاح ' + qty) + '</div>' +
        '</button>';
    });
    h += '</div>';
    return h;
  }

  function cartHTML() {
    if (!ui.cart.length) return '<div class="empty">السلة فاضية — اختار صنف من فوق</div>';
    var h = '<div class="list">';
    ui.cart.forEach(function (l, i) {
      h += '<div class="cart-line">';
      h += '<div class="item-main"><div class="item-t">' + esc(l.name) + '</div>' +
        '<div class="item-s">' + C.fmt(l.price) + (l.imei ? ' · IMEI ' + esc(l.imei) : '') + '</div></div>';
      if (l.kind === 'phone') {
        h += '<div class="item-v">' + C.fmt(l.price * l.qty) + '</div>';
      } else {
        h += '<div class="qty"><button data-act="qty" data-i="' + i + '" data-d="-1">−</button><span>' + l.qty + '</span><button data-act="qty" data-i="' + i + '" data-d="1">+</button></div>';
      }
      h += '<button class="icon-btn" data-act="edit-price" data-i="' + i + '" title="تعديل السعر">✎</button>';
      h += '<button class="icon-btn" data-act="rm-line" data-i="' + i + '" title="مسح">✕</button>';
      h += '</div>';
    });
    h += '</div>';
    return h;
  }

  function totalsHTML() {
    var t = cartTotals();
    var h = '<div class="total-bar">';
    h += '<div class="total-line"><span>الإجمالي قبل الخصم</span><span class="mono">' + C.fmt(t.subtotal) + '</span></div>';
    h += '<div class="two" style="margin:9px 0">';
    h += '<div class="field" style="margin:0"><label>خصم</label><input id="disc" data-input="disc" type="number" inputmode="decimal" min="0" max="' + t.subtotal + '" value="' + (ui.discount || '') + '" placeholder="0"></div>';
    h += '<div class="field" style="margin:0"><label>الإجمالي بعد الخصم</label><div class="total-pill mono" id="grand">' + C.fmt(t.total) + ' ' + esc(S().settings.currency) + '</div></div>';
    h += '</div>';
    h += '<div class="field" style="margin:0 0 9px"><label>طريقة الدفع</label><div class="seg">' +
      '<button data-act="set-pay" data-p="cash" class="' + (ui.pay === 'cash' ? 'on' : '') + '">كاش</button>' +
      '<button data-act="set-pay" data-p="visa" class="' + (ui.pay === 'visa' ? 'on' : '') + '">فيزا</button>' +
      '<button data-act="set-pay" data-p="credit" class="' + (ui.pay === 'credit' ? 'on' : '') + '">آجل</button>' +
      '</div></div>';
    if (ui.pay === 'credit') {
      h += '<div class="field" style="margin-bottom:9px"><label>العميل (لازم للآجل)</label><select id="cust" data-input="cust">' + custOptions(ui.customerId) + '</select></div>';
      h += '<div class="field" style="margin-bottom:9px"><label>مدفوع مقدماً (اختياري)</label><input id="paid" type="number" inputmode="decimal" min="0" value="' + (ui.paid || '') + '" placeholder="0"></div>';
    }
    h += '<button class="btn" data-act="save-sale"' + (ui.cart.length ? '' : ' disabled') + '>حفظ الفاتورة</button>';
    h += '</div>';
    return h;
  }

  function paintCart() {
    var c = document.getElementById('cart-box');
    if (c) c.innerHTML = cartHTML();
    var t = document.getElementById('total-box');
    if (t) t.innerHTML = totalsHTML();
  }

  App.views.sell = function () {
    var h = '';
    h += '<div class="search">' + App.ico('search') + '<input id="q" data-input="q" type="search" placeholder="دوّر على صنف…" value="' + esc(ui.search) + '"></div>';
    h += '<div class="card tight"><div class="card-h"><h3>السلة</h3><span class="badge">' + ui.cart.length + ' صنف</span></div><div id="cart-box">' + cartHTML() + '</div></div>';
    h += '<div id="total-box">' + totalsHTML() + '</div>';
    h += '<div class="sect-title">الأصناف المتاحة</div>';
    h += '<div id="prod-box">' + prodList() + '</div>';
    return h;
  };

  /* ---------- quick sale ---------- */
  App.views.quick = function () {
    var h = '<div class="card">';
    h += '<div class="card-h"><h3>بيع سريع</h3><span class="tiny">صنف مش مسجل في المخزن</span></div>';
    h += '<div class="field"><label>اسم الصنف</label><input id="q-name" placeholder="مثال: شاحن أوريجينال"></div>';
    h += '<div class="two">';
    h += '<div class="field"><label>السعر</label><input id="q-price" type="number" inputmode="decimal" placeholder="0"></div>';
    h += '<div class="field"><label>الكمية</label><input id="q-qty" type="number" inputmode="numeric" value="1"></div>';
    h += '</div>';
    h += '<div class="two">';
    h += '<div class="field"><label>التكلفة (للربح)</label><input id="q-cost" type="number" inputmode="decimal" placeholder="0"></div>';
    h += '<div class="field"><label>الدفع</label><select id="q-pay"><option value="cash">كاش</option><option value="visa">فيزا</option><option value="credit">آجل</option></select></div>';
    h += '</div>';
    h += '<div class="field"><label>العميل (للآجل)</label><select id="q-cust">' + custOptions('') + '</select></div>';
    h += '<div class="field"><label>مدفوع مقدماً (للآجل)</label><input id="q-paid" type="number" inputmode="decimal" placeholder="0"></div>';
    h += '<button class="btn" data-act="save-quick">حفظ الفاتورة</button>';
    h += '</div>';
    h += '<div class="card tight"><div class="tiny">البيع السريع بيدخل في التقارير والربح، بس مش بيخصم من المخزن لأنه مش متسجل فيه.</div></div>';
    return h;
  };

  /* ---------- invoice view ---------- */
  App.views.invoice = function (args) {
    var id = args && args[0];
    var sale = S().sales.find(function (s) { return s.id === id; });
    if (!sale) return '<div class="empty">الفاتورة مش موجودة</div>';
    var h = '';
    h += App.invHTML(sale);
    h += '<div class="row-btns">';
    h += '<button class="btn" data-act="print-inv" data-id="' + sale.id + '">طباعة</button>';
    h += '<button class="btn ghost" data-act="share-inv" data-id="' + sale.id + '">مشاركة صورة</button>';
    h += '</div>';
    h += '<div class="row-btns"><button class="btn dark" data-act="edit-date" data-kind="sale" data-id="' + sale.id + '">تعديل التاريخ</button></div>';
    h += '<div class="card"><div class="card-h"><h3>تفاصيل</h3></div>';
    h += '<div class="tiny">الربح من الفاتورة: <b style="color:#7de0b0">' + money(sale.profit) + '</b></div>';
    if (sale.payment === 'credit') h += '<div class="tiny" style="margin-top:4px">آجل — مدفوع ' + money(sale.paid) + ' · الباقي ' + money(C.saleNetDue(S(), sale)) + '</div>';
    if (sale.customerId) h += '<div class="row-btns"><button class="btn dark sm" data-act="go-customer" data-id="' + sale.customerId + '">حساب العميل</button></div>';
    h += '</div>';
    h += '<div class="row-btns"><button class="btn dark" data-act="go" data-to="reports">رجوع للتقارير</button></div>';
    return h;
  };

  /* ---------- inputs ---------- */
  var INPUTS = {
    q: function (el) {
      ui.search = el.value;
      var box = document.getElementById('prod-box');
      if (box) box.innerHTML = prodList();
    },
    disc: function (el) {
      ui.discount = el.value;
      var g = document.getElementById('grand');
      if (g) g.textContent = C.fmt(cartTotals().total) + ' ' + S().settings.currency;
    },
    cust: function (el) { ui.customerId = el.value; }
  };
  document.addEventListener('input', function (ev) {
    var el = ev.target.closest ? ev.target.closest('[data-input]') : null;
    if (!el) return;
    var fn = INPUTS[el.getAttribute('data-input')];
    if (fn) fn(el, ev);
  });
  document.addEventListener('change', function (ev) {
    var el = ev.target.closest ? ev.target.closest('[data-input]') : null;
    if (!el) return;
    var fn = INPUTS[el.getAttribute('data-input')];
    if (fn) fn(el, ev);
  });

  /* ---------- actions ---------- */
  App.actions['add-prod'] = function (el) {
    var p = S().products.find(function (x) { return x.id === el.getAttribute('data-id'); });
    if (!p) return;
    if (p.kind === 'phone') {
      var units = (p.imeis || []).filter(function (u) { return !u.sold; });
      if (!units.length) return toast('الجهاز ده خلص', true);
      if (units.length === 1) return pushPhone(p, units[0]);
      var h = '<div class="list">';
      units.forEach(function (u) {
        h += '<button class="item" data-act="pick-imei" data-id="' + p.id + '" data-imei="' + esc(u.imei) + '">' +
          '<div class="item-main"><div class="item-t mono">' + esc(u.imei) + '</div><div class="item-s">' +
          (u.seller ? 'من: ' + esc(u.seller) + ' · ' : '') + 'تكلفة ' + C.fmt(u.cost) + '</div></div>' +
          '<div class="item-v">' + C.fmt(p.price) + '</div></button>';
      });
      h += '</div>';
      App.modal('اختار الـIMEI', h);
      return;
    }
    var line = ui.cart.find(function (l) { return l.pid === p.id && l.kind !== 'phone'; });
    if (line) {
      if (line.qty + 1 > C.availableQty(p)) return toast('الكمية المتاحة ' + C.availableQty(p) + ' بس', true);
      line.qty++;
    } else {
      ui.cart.push({ pid: p.id, name: p.name, kind: 'accessory', price: p.price, cost: p.cost, qty: 1, imei: '' });
    }
    paintCart();
  };

  function pushPhone(p, unit) {
    if (ui.cart.some(function (l) { return l.imei === unit.imei; })) { App.closeModal(); return toast('الجهاز ده في السلة خلاص', true); }
    ui.cart.push({ pid: p.id, name: p.name, kind: 'phone', price: p.price, cost: unit.cost != null ? unit.cost : p.cost, qty: 1, imei: unit.imei });
    App.closeModal();
    paintCart();
    toast('اتضاف: ' + p.name);
  }

  App.actions['pick-imei'] = function (el) {
    var p = S().products.find(function (x) { return x.id === el.getAttribute('data-id'); });
    var imei = el.getAttribute('data-imei');
    var unit = (p.imeis || []).find(function (u) { return u.imei === imei; });
    if (p && unit) pushPhone(p, unit);
  };

  App.actions.qty = function (el) {
    var i = C.num(el.getAttribute('data-i')), d = C.num(el.getAttribute('data-d'));
    var l = ui.cart[i];
    if (!l) return;
    var p = S().products.find(function (x) { return x.id === l.pid; });
    var max = p ? C.availableQty(p) : 999;
    l.qty = Math.max(1, Math.min(max, l.qty + d));
    if (d > 0 && l.qty >= max) toast('وصلت لآخر كمية متاحة');
    paintCart();
  };

  App.actions['rm-line'] = function (el) {
    ui.cart.splice(C.num(el.getAttribute('data-i')), 1);
    paintCart();
  };

  App.actions['set-pay'] = function (el) {
    ui.pay = el.getAttribute('data-p');
    var t = document.getElementById('total-box');
    if (t) t.innerHTML = totalsHTML();
  };

  function afterSale(sale) {
    var h = '';
    h += '<div class="card tight" style="margin-top:0"><div class="tiny">اتحفظت الفاتورة رقم <b>' + sale.no + '</b> بمبلغ <b style="color:#F0D27A">' + money(sale.total) + '</b></div></div>';
    h += App.invHTML(sale);
    h += '<div class="row-btns">';
    h += '<button class="btn" data-act="print-inv" data-id="' + sale.id + '">طباعة</button>';
    h += '<button class="btn ghost" data-act="share-inv" data-id="' + sale.id + '">مشاركة صورة</button>';
    h += '</div>';
    h += '<div class="row-btns"><button class="btn dark" data-act="modal-close">تم</button></div>';
    App.modal('تم حفظ الفاتورة', h);
  }

  App.actions['save-sale'] = function () {
    var st = S();
    if (!ui.cart.length) return toast('الفاتورة فاضية', true);
    var pay = ui.pay;
    var customerId = pay === 'credit' ? (document.getElementById('cust') ? val('cust') : '') : '';
    if (pay === 'credit' && !customerId) return toast('الآجل لازم عميل — اختار عميل', true);
    var sub = C.saleTotals(ui.cart, 0).subtotal;
    if (C.num(ui.discount) > sub) return toast('الخصم أكبر من إجمالي الفاتورة', true);
    var sale;
    try {
      sale = C.makeSale(st, {
        lines: ui.cart.map(function (l) {
          return { pid: l.pid, name: l.name, qty: l.qty, price: l.price, cost: l.cost, imei: l.imei };
        }),
        discount: C.num(ui.discount),
        payment: pay,
        customerId: customerId,
        paid: document.getElementById('paid') ? C.num(val('paid')) : 0,
        seller: st.settings.seller
      });
    } catch (e) { return toast(e.message, true); }
    ui.cart = []; ui.discount = ''; ui.paid = ''; ui.pay = 'cash'; ui.customerId = ''; ui.search = '';
    App.refresh();
    afterSale(sale);
  };

  App.actions['save-quick'] = function () {
    var st = S();
    var name = (val('q-name') || '').trim();
    var price = C.num(val('q-price'));
    var qty = Math.max(1, Math.round(C.num(val('q-qty')) || 1));
    var cost = C.num(val('q-cost'));
    var pay = val('q-pay');
    var customerId = pay === 'credit' ? val('q-cust') : '';
    if (!name) return toast('اكتب اسم الصنف', true);
    var qpv = C.moneyStrict(val('q-price'));
    if (!qpv.ok) return toast('السعر: ' + qpv.reason, true);
    if (qpv.value <= 0) return toast('اكتب السعر', true);
    var qcv = C.moneyStrict(val('q-cost'), { allowEmpty: true });
    if (!qcv.ok) return toast('التكلفة: ' + qcv.reason, true);
    price = qpv.value; cost = qcv.value;
    if (pay === 'credit' && !customerId) return toast('الآجل لازم عميل', true);
    var sale;
    try {
      sale = C.makeSale(st, {
        lines: [{ pid: null, name: name, qty: qty, price: price, cost: cost, imei: '' }],
        discount: 0, payment: pay, customerId: customerId, paid: C.num(val('q-paid')),
        seller: st.settings.seller
      });
    } catch (e) { return toast(e.message, true); }
    App.refresh();
    afterSale(sale);
  };

  App.actions['edit-price'] = function (el) {
    var i = C.num(el.getAttribute('data-i'));
    var l = ui.cart[i];
    if (!l) return;
    var h = '<div class="tiny" style="margin-bottom:10px">' + App.esc(l.name) + ' — السعر الأصلي ' + C.fmt(l.price) + '</div>' +
      '<div class="field"><label>السعر الجديد</label><input id="ep-price" type="number" inputmode="decimal" min="0" value="' + l.price + '"></div>' +
      '<button class="btn" data-act="do-edit-price" data-i="' + i + '">حفظ السعر</button>';
    App.modal('تعديل سعر السطر', h);
  };
  App.actions['do-edit-price'] = function (el) {
    var i = C.num(el.getAttribute('data-i'));
    var l = ui.cart[i];
    if (!l) return;
    var chk = C.moneyStrict(App.val('ep-price'));
    if (!chk.ok) return App.toast('السعر: ' + chk.reason, true);
    l.price = chk.value;
    App.closeModal(); App.render();
  };
  App.actions['print-inv'] = function (el) {
    var sale = S().sales.find(function (s) { return s.id === el.getAttribute('data-id'); });
    if (sale) App.askPrint(sale);
  };
  App.actions['share-inv'] = function (el) {
    var sale = S().sales.find(function (s) { return s.id === el.getAttribute('data-id'); });
    if (sale) App.shareInvoiceImage(sale);
  };
  App.actions['go-customer'] = function (el) {
    App.closeModal();
    App.go('customers/' + el.getAttribute('data-id'));
  };
})();

/* ===== app-stock.js ===== */
/* محلّي — المخزن، العملاء، الآجل، المرتجعات */
(function () {
  'use strict';
  var App = window.App, C = App.C, ui = App.ui;
  var esc = App.esc, val = App.val, toast = App.toast, money = App.money;
  function S() { return App.state; }

  ui.stockTab = ui.stockTab || 'all';
  ui.stockSearch = ui.stockSearch || '';

  /* ---------- inventory ---------- */
  function filteredProducts() {
    var q = (ui.stockSearch || '').trim().toLowerCase();
    return S().products.filter(function (p) {
      if (ui.stockTab === 'phone' && p.kind !== 'phone') return false;
      if (ui.stockTab === 'acc' && p.kind === 'phone') return false;
      if (ui.stockTab === 'low' && C.availableQty(p) > (C.num(p.lowStock) || C.num(S().settings.lowStock) || 3)) return false;
      if (q && p.name.toLowerCase().indexOf(q) < 0 && String(p.category || '').toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
  }

  function prodRows() {
    var list = filteredProducts();
    if (!list.length) {
      if ((ui.stockSearch || '').trim()) return '<div class="empty">مفيش نتايج للبحث "' + esc(ui.stockSearch.trim()) + '".<br>جرّب كلمة تانية أو امسح البحث.</div>';
      return '<div class="empty">مفيش أصناف هنا.<br>اضغط "إضافة صنف" وابدأ.</div>';
    }
    var h = '<div class="list">';
    list.slice().sort(function (a, b) { return a.name.localeCompare(b.name, 'ar'); }).forEach(function (p) {
      var q = C.availableQty(p);
      var lim = C.num(p.lowStock) || C.num(S().settings.lowStock) || 3;
      var badge = q === 0 ? '<span class="badge red">خلص</span>' : (q <= lim ? '<span class="badge red">قرب يخلص</span>' : '');
      h += '<button class="item" data-act="open-product" data-id="' + p.id + '">' +
        '<div class="item-main"><div class="item-t">' + esc(p.name) + ' ' + badge + '</div>' +
        '<div class="item-s">' + (p.kind === 'phone' ? 'IMEI' : 'كمية') + ' ' + q + ' · بيع ' + C.fmt(p.price) + ' · تكلفة ' + C.fmt(p.cost) + '</div></div>' +
        '<div class="item-v">' + C.fmt(q * C.num(p.cost)) + '<small>قيمة</small></div></button>';
    });
    h += '</div>';
    return h;
  }

  App.views.inventory = function () {
    var low = C.lowStock(S());
    var h = '';
    h += '<div class="kpis">';
    h += '<div class="kpi gold"><span>قيمة المخزن</span><b class="mono">' + C.fmt(C.stockValue(S())) + '</b></div>';
    h += '<div class="kpi"><span>عدد الأصناف</span><b>' + S().products.length + '</b></div>';
    h += '<div class="kpi ' + (low.length ? 'red' : '') + '"><span>قربت تخلص</span><b>' + low.length + '</b></div>';
    h += '<div class="kpi"><span>إجمالي القطع</span><b>' + S().products.reduce(function (a, p) { return a + C.availableQty(p); }, 0) + '</b></div>';
    h += '</div>';
    h += '<div class="search">' + App.ico('search') + '<input id="stock-q" data-input="stock-q" type="search" placeholder="دوّر في المخزن…" value="' + esc(ui.stockSearch) + '"></div>';
    h += '<div class="chips">';
    [['all', 'الكل'], ['phone', 'موبايلات'], ['acc', 'إكسسوارات'], ['low', 'قربت تخلص']].forEach(function (t) {
      h += '<button class="chip ' + (ui.stockTab === t[0] ? 'on' : '') + '" data-act="stock-tab" data-t="' + t[0] + '">' + t[1] + '</button>';
    });
    h += '</div>';
    h += '<div class="row-btns"><button class="btn" data-act="new-product">' + App.ico('plus') + ' إضافة صنف / وارد جديد</button></div>';
    h += '<div id="stock-box">' + prodRows() + '</div>';
    return h;
  };

  /* ---------- product detail ---------- */
  App.views.product = function (args) {
    var p = S().products.find(function (x) { return x.id === (args && args[0]); });
    if (!p) return '<div class="empty">الصنف مش موجود</div>';
    var units = p.imeis || [];
    var avail = units.filter(function (u) { return !u.sold; });
    var h = '';
    h += '<div class="card">';
    h += '<div class="card-h"><h3>' + esc(p.name) + '</h3><span class="badge">' + (p.kind === 'phone' ? 'موبايل' : 'إكسسوار') + '</span></div>';
    h += '<div class="kpis">';
    h += '<div class="kpi gold"><span>المتاح</span><b>' + C.availableQty(p) + '</b></div>';
    h += '<div class="kpi"><span>سعر البيع</span><b>' + C.fmt(p.price) + '</b></div>';
    h += '<div class="kpi"><span>التكلفة</span><b>' + C.fmt(p.cost) + '</b></div>';
    h += '<div class="kpi green"><span>ربح القطعة</span><b>' + C.fmt(C.num(p.price) - C.num(p.cost)) + '</b></div>';
    h += '</div>';
    if (p.category) h += '<div class="tiny" style="margin-top:8px">القسم: ' + esc(p.category) + '</div>';
    h += '</div>';

    h += '<div class="card"><div class="card-h"><h3>تعديل البيانات</h3></div>';
    h += '<div class="field"><label>الاسم</label><input id="e-name" value="' + esc(p.name) + '"></div>';
    h += '<div class="two"><div class="field"><label>سعر البيع</label><input id="e-price" type="number" inputmode="decimal" value="' + p.price + '"></div>';
    h += '<div class="field"><label>التكلفة</label><input id="e-cost" type="number" inputmode="decimal" value="' + p.cost + '"></div></div>';
    h += '<div class="two"><div class="field"><label>القسم</label><input id="e-cat" value="' + esc(p.category || '') + '"></div>';
    h += '<div class="field"><label>حد التنبيه</label><input id="e-low" type="number" inputmode="numeric" value="' + (C.num(p.lowStock) || C.num(S().settings.lowStock) || 3) + '"></div></div>';
    h += '<button class="btn" data-act="save-product" data-id="' + p.id + '">حفظ التعديل</button>';
    h += '</div>';

    if (p.kind === 'phone') {
      h += '<div class="card"><div class="card-h"><h3>الأجهزة بالـIMEI</h3><span class="badge">' + avail.length + ' متاح</span></div>';
      h += '<div class="row-btns" style="margin-top:0;margin-bottom:8px"><button class="btn ghost sm" data-act="add-units" data-id="' + p.id + '">+ إضافة أجهزة (وارد)</button></div>';
      if (!units.length) h += '<div class="empty">مفيش أجهزة مسجلة</div>';
      else {
        h += '<div class="list">';
        units.slice().reverse().forEach(function (u) {
          h += '<div class="item" style="cursor:default"><div class="item-main">' +
            '<div class="item-t mono">' + esc(u.imei) + '</div>' +
            '<div class="item-s">' + (u.sold ? 'اتباع' : 'متاح') + ' · تكلفة ' + C.fmt(u.cost) + (u.seller ? ' · من ' + esc(u.seller) : '') + (u.box ? ' · بالكرتونة' : '') + '</div></div>' +
            '<div class="item-v">' + (u.sold ? '<span class="badge red">مبيع</span>' : '<span class="badge green">متاح</span>') + '</div></div>';
        });
        h += '</div>';
      }
      h += '</div>';
    } else {
      h += '<div class="card"><div class="card-h"><h3>وارد جديد</h3></div>';
      h += '<div class="two"><div class="field"><label>الكمية</label><input id="st-qty" type="number" inputmode="numeric" value="1"></div>';
      h += '<div class="field"><label>تكلفة الوحدة (اختياري)</label><input id="st-cost" type="number" inputmode="decimal" placeholder="' + p.cost + '"></div></div>';
      h += '<button class="btn" data-act="add-stock" data-id="' + p.id + '">إضافة للمخزن</button></div>';
    }

    h += '<div class="row-btns"><button class="btn danger" data-act="del-product" data-id="' + p.id + '">حذف الصنف</button></div>';
    return h;
  };

  function productFormHTML() {
    return '' +
      '<div class="field"><label>النوع</label><select id="n-kind"><option value="phone">موبايل (بالـIMEI)</option><option value="accessory">إكسسوار (بالكمية)</option></select></div>' +
      '<div class="field"><label>الاسم</label><input id="n-name" placeholder="مثال: Samsung A15"></div>' +
      '<div class="two"><div class="field"><label>سعر البيع</label><input id="n-price" type="number" inputmode="decimal" placeholder="0"></div>' +
      '<div class="field"><label>التكلفة</label><input id="n-cost" type="number" inputmode="decimal" placeholder="0"></div></div>' +
      '<div class="two"><div class="field"><label>القسم</label><input id="n-cat" placeholder="موبايلات / جرابات / شواحن"></div>' +
      '<div class="field"><label>حد التنبيه</label><input id="n-low" type="number" inputmode="numeric" value="' + (C.num(S().settings.lowStock) || 3) + '"></div></div>' +
      '<div class="field"><label>الكمية (لإكسسوار)</label><input id="n-qty" type="number" inputmode="numeric" value="0"></div>' +
      '<div class="field"><label>أجهزة بالـIMEI (سطر لكل جهاز: IMEI أو IMEI, التكلفة)</label><textarea id="n-imeis" placeholder="356789012345678\n356789012345679, 8100"></textarea></div>' +
      '<div class="two"><div class="field"><label>اسم البائع / المورد</label><input id="n-seller" placeholder="مورد أو عميل"></div>' +
      '<div class="field"><label>المصدر</label><select id="n-source"><option>مورد</option><option>عميل</option><option>محل تاني</option></select></div></div>' +
      '<button class="btn" data-act="create-product">حفظ الصنف</button>';
  }

  /* ---------- customers ---------- */
  App.views.customers = function (args) {
    if (args && args[0]) return customerDetail(args[0]);
    var list = S().customers.slice().sort(function (a, b) { return C.num(b.balance) - C.num(a.balance); });
    var h = '';
    h += '<div class="kpis">';
    h += '<div class="kpi gold"><span>إجمالي المديونية</span><b class="mono">' + C.fmt(C.totalDebts(S())) + '</b></div>';
    h += '<div class="kpi"><span>عدد العملاء</span><b>' + S().customers.length + '</b></div>';
    h += '</div>';
    h += '<div class="row-btns"><button class="btn" data-act="new-customer">+ عميل جديد</button></div>';
    if (!list.length) h += '<div class="empty">مفيش عملاء لسه</div>';
    else {
      h += '<div class="list">';
      list.forEach(function (c) {
        var bal = C.num(c.balance);
        h += '<button class="item" data-act="open-customer" data-id="' + c.id + '">' +
          '<div class="item-main"><div class="item-t">' + esc(c.name) + '</div><div class="item-s">' + esc(c.phone || 'بدون رقم') + '</div></div>' +
          '<div class="item-v" style="color:' + (bal > 0 ? '#ff9aa2' : '#7de0b0') + '">' + C.fmt(bal) + '<small>' + (bal > 0 ? 'عليه' : 'مسدد') + '</small></div></button>';
      });
      h += '</div>';
    }
    return h;
  };

  function customerDetail(id) {
    var c = S().customers.find(function (x) { return x.id === id; });
    if (!c) return '<div class="empty">العميل مش موجود</div>';
    var sales = S().sales.filter(function (s) { return s.customerId === c.id; }).slice().reverse();
    var h = '';
    h += '<div class="card"><div class="card-h"><h3>' + esc(c.name) + '</h3><span class="badge ' + (C.num(c.balance) > 0 ? 'red' : 'green') + '">' + (C.num(c.balance) > 0 ? 'عليه فلوس' : 'مسدد') + '</span></div>';
    h += '<div class="hero-value mono" style="font-size:28px">' + C.fmt(c.balance) + ' <small>' + esc(S().settings.currency) + '</small></div>';
    h += '<div class="tiny">' + esc(c.phone || 'بدون رقم') + '</div>';
    h += '<div class="row-btns">';
    if (C.num(c.balance) > 0) h += '<button class="btn" data-act="collect" data-id="' + c.id + '">قبض دفعة</button>';
    h += '<button class="btn dark" data-act="edit-customer" data-id="' + c.id + '">تعديل</button>';
    h += '<button class="btn danger" data-act="del-customer" data-id="' + c.id + '">حذف</button>';
    h += '</div></div>';
    h += '<div class="card"><div class="card-h"><h3>فواتيره</h3><span class="badge">' + sales.length + '</span></div>';
    if (!sales.length) h += '<div class="empty">مفيش فواتير</div>';
    else {
      h += '<div class="list">';
      sales.forEach(function (s) {
        h += '<button class="item" data-act="open-invoice" data-id="' + s.id + '"><div class="item-main">' +
          '<div class="item-t">فاتورة #' + s.no + '</div><div class="item-s">' + C.fmtDT(s.ts) + (C.saleNetDue(S(), s) > 0 ? ' · باقي ' + C.fmt(C.saleNetDue(S(), s)) : '') + '</div></div>' +
          '<div class="item-v">' + C.fmt(s.total) + '</div></button>';
      });
      h += '</div>';
    }
    h += '</div>';
    return h;
  }

  App.views.credit = function () {
    var debtors = S().customers.filter(function (c) { return C.num(c.balance) > 0; })
      .sort(function (a, b) { return C.num(b.balance) - C.num(a.balance); });
    var h = '';
    h += '<div class="hero"><div class="hero-label">اللي ليك عند العملاء</div>' +
      '<div class="hero-value mono">' + C.fmt(C.totalDebts(S())) + ' <small>' + esc(S().settings.currency) + '</small></div>' +
      '<div class="hero-row"><div class="hero-kpi">عدد العملاء<b>' + debtors.length + '</b></div></div></div>';
    if (!debtors.length) h += '<div class="empty">مفيش مديونيات — تمام</div>';
    else {
      h += '<div class="list">';
      debtors.forEach(function (c) {
        h += '<div class="item" style="cursor:default"><div class="item-main">' +
          '<div class="item-t">' + esc(c.name) + '</div><div class="item-s">' + esc(c.phone || '') + '</div></div>' +
          '<div class="item-v">' + C.fmt(c.balance) + '</div>' +
          '<button class="btn sm" data-act="collect" data-id="' + c.id + '">قبض</button></div>';
      });
      h += '</div>';
    }
    return h;
  };

  /* ---------- returns ---------- */
  App.views.returns = function () {
    var sales = S().sales.slice().reverse().slice(0, 40);
    var h = '';
    var retTotal = S().returns.reduce(function (a, r) { return a + C.num(r.amount); }, 0);
    h += '<div class="kpis"><div class="kpi gold"><span>إجمالي المرتجعات</span><b>' + C.fmt(retTotal) + '</b></div>' +
      '<div class="kpi"><span>عدد المرتجعات</span><b>' + S().returns.length + '</b></div></div>';
    h += '<div class="sect-title">اختار الفاتورة اللي عايز ترتجع منها</div>';
    if (!sales.length) h += '<div class="empty">مفيش فواتير</div>';
    else {
      h += '<div class="list">';
      sales.forEach(function (s) {
        h += '<button class="item" data-act="open-return" data-id="' + s.id + '"><div class="item-main">' +
          '<div class="item-t">فاتورة #' + s.no + ' — ' + esc(s.customerName || 'عميل نقدي') + '</div>' +
          '<div class="item-s">' + C.fmtDT(s.ts) + ' · ' + s.lines.length + ' صنف</div></div>' +
          '<div class="item-v">' + C.fmt(s.total) + '</div></button>';
      });
      h += '</div>';
    }
    if (S().returns.length) {
      h += '<div class="sect-title">آخر المرتجعات</div><div class="list">';
      S().returns.slice().reverse().slice(0, 10).forEach(function (r) {
        h += '<div class="item" style="cursor:default"><div class="item-main"><div class="item-t">' + esc(r.name) + '</div>' +
          '<div class="item-s">فاتورة #' + r.saleNo + ' · ' + C.fmtDT(r.ts) + ' · ' + (r.mode === 'debt' ? 'على الحساب' : 'كاش') + '</div></div>' +
          '<div class="item-v" style="color:#ff9aa2">-' + C.fmt(r.amount) + '</div></div>';
      });
      h += '</div>';
    }
    return h;
  };

  /* ---------- inputs ---------- */
  var INPUTS = {
    'stock-q': function (el) {
      ui.stockSearch = el.value;
      var box = document.getElementById('stock-box');
      if (box) box.innerHTML = prodRows();
    }
  };
  document.addEventListener('input', function (ev) {
    var el = ev.target.closest ? ev.target.closest('[data-input]') : null;
    if (!el) return;
    var fn = INPUTS[el.getAttribute('data-input')];
    if (fn) fn(el, ev);
  });

  /* ---------- actions ---------- */
  App.actions['stock-tab'] = function (el) {
    ui.stockTab = el.getAttribute('data-t');
    App.render();
  };
  App.actions['open-product'] = function (el) { App.go('product/' + el.getAttribute('data-id')); };
  App.actions['open-customer'] = function (el) { App.go('customers/' + el.getAttribute('data-id')); };
  App.actions['new-product'] = function () { App.modal('إضافة صنف', productFormHTML()); };

  App.actions['create-product'] = function () {
    var st = S();
    var kind = val('n-kind');
    var name = (val('n-name') || '').trim();
    if (!name) return toast('اكتب اسم الصنف', true);
    var pv = C.moneyStrict(val('n-price'), { allowEmpty: true });
    if (!pv.ok) return toast('سعر البيع: ' + pv.reason, true);
    var cv = C.moneyStrict(val('n-cost'), { allowEmpty: true });
    if (!cv.ok) return toast('التكلفة: ' + cv.reason, true);
    var p = C.addProduct(st, {
      name: name, kind: kind, price: pv.value, cost: cv.value,
      category: (val('n-cat') || '').trim() || (kind === 'phone' ? 'موبايلات' : 'إكسسوارات'),
      qty: C.num(val('n-qty')), lowStock: C.num(val('n-low'))
    });
    if (kind === 'phone') {
      var lines = (val('n-imeis') || '').split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
      var badLine = '';
      var units = lines.map(function (l) {
        var parts = l.split(/[,;\t]/).map(function (x) { return x.trim(); });
        if (parts.length > 2 || parts.some(function (x) { return !x; })) {
          badLine = 'السطر "' + l + '": اكتب IMEI,التكلفة بس — من غير فواصل جوه الأرقام';
          return null;
        }
        var cost = p.cost;
        if (parts[1]) {
          var chk = C.moneyStrict(parts[1]);
          if (!chk.ok) { badLine = 'السطر "' + l + '": ' + chk.reason; return null; }
          cost = chk.value;
        }
        return { imei: (parts[0] || '').trim(), cost: cost, seller: (val('n-seller') || '').trim(), source: val('n-source') };
      });
      if (badLine) return toast(badLine, true);
      C.addPhoneUnits(st, p.id, units);
    }
    App.closeModal();
    App.refresh();
    toast('اتضاف: ' + p.name);
    App.go('product/' + p.id);
  };

  App.actions['save-product'] = function (el) {
    var p = S().products.find(function (x) { return x.id === el.getAttribute('data-id'); });
    if (!p) return;
    var name = (val('e-name') || '').trim();
    if (!name) return toast('اكتب اسم الصنف', true);
    var epv = C.moneyStrict(val('e-price'), { allowEmpty: true });
    if (!epv.ok) return toast('سعر البيع: ' + epv.reason, true);
    var ecv = C.moneyStrict(val('e-cost'), { allowEmpty: true });
    if (!ecv.ok) return toast('التكلفة: ' + ecv.reason, true);
    p.name = name;
    p.price = epv.value;
    p.cost = ecv.value;
    p.category = (val('e-cat') || '').trim();
    p.lowStock = C.num(val('e-low'));
    App.refresh();
    toast('اتحفظ');
  };

  App.actions['add-stock'] = function (el) {
    var p = S().products.find(function (x) { return x.id === el.getAttribute('data-id'); });
    if (!p) return;
    var qty = C.num(val('st-qty'));
    if (qty <= 0) return toast('اكتب الكمية', true);
    C.addAccessoryStock(S(), p.id, qty, val('st-cost') === '' ? '' : C.num(val('st-cost')));
    App.refresh();
    toast('اتضاف ' + qty + ' للمخزن');
  };

  App.actions['add-units'] = function (el) {
    var p = S().products.find(function (x) { return x.id === el.getAttribute('data-id'); });
    if (!p) return;
    var h = '';
    h += '<div class="field"><label>أجهزة بالـIMEI (سطر لكل جهاز: IMEI أو IMEI, التكلفة)</label><textarea id="u-imeis" placeholder="356789012345678\n356789012345679, 8100"></textarea></div>';
    h += '<div class="two"><div class="field"><label>اسم البائع</label><input id="u-seller"></div>';
    h += '<div class="field"><label>المصدر</label><select id="u-source"><option>مورد</option><option>عميل</option><option>محل تاني</option></select></div></div>';
    h += '<div class="field"><label>ملاحظات الحالة</label><input id="u-note" placeholder="جديد / مستعمل بحالة…"></div>';
    h += '<label class="tiny" style="display:flex;gap:8px;align-items:center;margin-bottom:12px"><input type="checkbox" id="u-box" style="width:auto"> بالكرتونة</label>';
    h += '<button class="btn" data-act="do-add-units" data-id="' + p.id + '">إضافة</button>';
    App.modal('وارد أجهزة — ' + p.name, h);
  };

  App.actions['do-add-units'] = function (el) {
    var p = S().products.find(function (x) { return x.id === el.getAttribute('data-id'); });
    if (!p) return;
    var lines = (val('u-imeis') || '').split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
    if (!lines.length) return toast('اكتب IMEI واحد على الأقل', true);
    var bad = '';
    var units = lines.map(function (l) {
      var parts = l.split(/[,;\t]/).map(function (x) { return x.trim(); });
      if (parts.length > 2 || parts.some(function (x) { return !x; })) {
        bad = 'السطر "' + l + '": اكتب IMEI,التكلفة بس — من غير فواصل جوه الأرقام';
        return null;
      }
      var cost = p.cost;
      if (parts[1]) {
        var chk = C.moneyStrict(parts[1]);
        if (!chk.ok) { bad = 'السطر "' + l + '": ' + chk.reason; return null; }
        cost = chk.value;
      }
      return {
        imei: (parts[0] || '').trim(), cost: cost,
        seller: (val('u-seller') || '').trim(), source: val('u-source'),
        note: (val('u-note') || '').trim(), box: document.getElementById('u-box').checked
      };
    });
    if (bad) return toast(bad, true);
    var added = C.addPhoneUnits(S(), p.id, units);
    App.closeModal();
    App.refresh();
    toast('اتضاف ' + added.length + ' جهاز');
  };

  App.actions['del-product'] = function (el) {
    var id = el.getAttribute('data-id');
    var p = S().products.find(function (x) { return x.id === id; });
    if (!p) return;
    if (!confirm('تحذف "' + p.name + '" من المخزن؟')) return;
    S().products = S().products.filter(function (x) { return x.id !== id; });
    App.refresh();
    App.go('inventory');
    toast('اتحذف');
  };

  App.actions['new-customer'] = function () {
    var h = '<div class="field"><label>الاسم</label><input id="c-name"></div>' +
      '<div class="field"><label>الرقم</label><input id="c-phone" type="tel" inputmode="tel"></div>' +
      '<div class="field"><label>رصيد افتتاحي (عليه)</label><input id="c-bal" type="number" inputmode="decimal" placeholder="0"></div>' +
      '<button class="btn" data-act="create-customer">حفظ</button>';
    App.modal('عميل جديد', h);
  };
  App.actions['create-customer'] = function () {
    var name = (val('c-name') || '').trim();
    if (!name) return toast('اكتب اسم العميل', true);
    C.addCustomer(S(), { name: name, phone: (val('c-phone') || '').trim(), balance: C.num(val('c-bal')) });
    App.closeModal(); App.refresh(); toast('اتضاف العميل');
  };

  App.actions['collect'] = function (el) {
    var c = S().customers.find(function (x) { return x.id === el.getAttribute('data-id'); });
    if (!c) return;
    var h = '<div class="tiny" style="margin-bottom:10px">عليه: <b style="color:#ff9aa2">' + money(c.balance) + '</b></div>' +
      '<div class="field"><label>المبلغ المقبوض</label><input id="col-amt" type="number" inputmode="decimal" value="' + C.num(c.balance) + '"></div>' +
      '<button class="btn" data-act="do-collect" data-id="' + c.id + '">قبض وتحصيل</button>';
    App.modal('قبض من ' + c.name, h);
  };
  App.actions['do-collect'] = function (el) {
    try {
      var c = C.collectDebt(S(), el.getAttribute('data-id'), C.num(val('col-amt')));
      App.closeModal(); App.refresh(); toast('اتقبض — باقي ' + C.fmt(c.balance));
    } catch (e) { toast(e.message, true); }
  };

  App.actions['edit-customer'] = function (el) {
    var c = S().customers.find(function (x) { return x.id === el.getAttribute('data-id'); });
    if (!c) return;
    var h = '<div class="field"><label>الاسم</label><input id="ec-name" value="' + esc(c.name) + '"></div>' +
      '<div class="field"><label>الرقم</label><input id="ec-phone" type="tel" value="' + esc(c.phone || '') + '"></div>' +
      '<div class="field"><label>الرصيد (عليه)</label><input id="ec-bal" type="number" inputmode="decimal" value="' + C.num(c.balance) + '"></div>' +
      '<button class="btn" data-act="do-edit-customer" data-id="' + c.id + '">حفظ</button>';
    App.modal('تعديل عميل', h);
  };
  App.actions['do-edit-customer'] = function (el) {
    var c = S().customers.find(function (x) { return x.id === el.getAttribute('data-id'); });
    if (!c) return;
    c.name = (val('ec-name') || '').trim() || c.name;
    c.phone = (val('ec-phone') || '').trim();
    c.balance = C.r2(C.num(val('ec-bal')));
    App.closeModal(); App.refresh(); toast('اتحفظ');
  };
  App.actions['del-customer'] = function (el) {
    var id = el.getAttribute('data-id');
    var c = S().customers.find(function (x) { return x.id === id; });
    if (!c) return;
    var bal = C.num(c.balance);
    var q = bal > 0
      ? 'العميل "' + c.name + '" عليه ' + C.fmt(bal) + '.\nلو حذفته المديونية دي هتضيع ومش هتقدر ترجعها.\nمتأكد إنك عايز تحذفه؟'
      : 'تحذف العميل "' + c.name + '"؟';
    if (!confirm(q)) return;
    S().customers = S().customers.filter(function (x) { return x.id !== id; });
    App.refresh(); App.go('customers'); toast('اتحذف');
  };

  App.actions['open-return'] = function (el) {
    var s = S().sales.find(function (x) { return x.id === el.getAttribute('data-id'); });
    if (!s) return;
    var h = '<div class="tiny" style="margin-bottom:8px">فاتورة #' + s.no + ' · ' + C.fmtDT(s.ts) + '</div><div class="list">';
    s.lines.forEach(function (l, i) {
      h += '<div class="item" style="cursor:default"><div class="item-main"><div class="item-t">' + esc(l.name) + '</div>' +
        '<div class="item-s">' + l.qty + ' × ' + C.fmt(l.price) + (l.imei ? ' · ' + esc(l.imei) : '') + '</div></div>' +
        '<button class="btn sm" data-act="ask-return" data-id="' + s.id + '" data-i="' + i + '">ارتجع</button></div>';
    });
    h += '</div>';
    App.modal('مرتجع من فاتورة #' + s.no, h);
  };

  App.actions['ask-return'] = function (el) {
    var saleId = el.getAttribute('data-id'), i = C.num(el.getAttribute('data-i'));
    var s = S().sales.find(function (x) { return x.id === saleId; });
    var l = s && s.lines[i];
    if (!l) return;
    var h = '<div class="tiny" style="margin-bottom:10px">' + esc(l.name) + ' — ' + C.fmt(l.price) + ' × ' + l.qty + '</div>' +
      '<div class="field"><label>الكمية المرتجعة</label><input id="r-qty" type="number" inputmode="numeric" value="1"></div>' +
      '<div class="field"><label>طريقة الرد</label><select id="r-mode"><option value="cash">كاش من الدرج</option><option value="debt">على حساب العميل</option></select></div>' +
      '<div class="tiny" style="margin:-6px 0 10px">لو العميل عليه باقي، المبلغ بيتخصم من اللي عليه الأول والباقي كاش.</div>' +
      '<button class="btn" data-act="do-return" data-id="' + saleId + '" data-i="' + i + '">تأكيد المرتجع</button>';
    App.modal('مرتجع', h);
  };

  App.actions['do-return'] = function (el) {
    try {
      var r = C.makeReturn(S(), {
        saleId: el.getAttribute('data-id'), lineIndex: C.num(el.getAttribute('data-i')),
        qty: C.num(val('r-qty')), mode: val('r-mode')
      });
      App.closeModal(); App.refresh();
      toast('اتعمل مرتجع ' + C.fmt(r.amount) + ' ورجع للمخزن' +
        (r.debtReduced ? ' — ' + C.fmt(r.debtReduced) + ' خصم من مديونية العميل' : ''));
    } catch (e) { toast(e.message, true); }
  };
})();

/* ===== app-money.js ===== */
/* محلّي — الخزنة، المصاريف، الصيانة، التحويلات */
(function () {
  'use strict';
  var App = window.App, C = App.C, ui = App.ui;
  var esc = App.esc, val = App.val, toast = App.toast, money = App.money;
  function S() { return App.state; }

  ui.expPeriod = ui.expPeriod || 'month';
  ui.repTab = ui.repTab || 'open';
  ui.trTab = ui.trTab || 'receivable';

  function shiftDay(day, delta) {
    var d = new Date(day + 'T12:00:00');
    d.setDate(d.getDate() + delta);
    return C.dayISO(d);
  }

  /* ---------- cash ---------- */
  App.views.cash = function () {
    var box = ui.cashBox;
    var day = ui.cashDay;
    var d = C.cashDay(S(), box, day);
    var h = '';
    h += '<div class="kpis">';
    h += '<div class="kpi gold"><span>الخزنة الرئيسية</span><b class="mono">' + C.fmt(C.cashBalance(S(), 'main')) + '</b></div>';
    h += '<div class="kpi"><span>خزنة الصيانة</span><b class="mono">' + C.fmt(C.cashBalance(S(), 'repair')) + '</b></div>';
    h += '</div>';
    h += '<div class="chips" style="margin-top:10px">';
    h += '<button class="chip ' + (box === 'main' ? 'on' : '') + '" data-act="cash-box" data-b="main">الخزنة الرئيسية</button>';
    h += '<button class="chip ' + (box === 'repair' ? 'on' : '') + '" data-act="cash-box" data-b="repair">خزنة الصيانة</button>';
    h += '</div>';
    h += '<div class="card"><div class="card-h"><h3>' + (day === C.dayISO() ? 'النهاردة' : 'يوم ' + C.fmtDate(new Date(day + 'T12:00:00').getTime())) + '</h3>' +
      '<div style="display:flex;gap:6px"><button class="icon-btn" data-act="cash-day" data-d="-1">‹</button>' +
      '<button class="icon-btn" data-act="cash-day" data-d="1">›</button></div></div>';
    h += '<div class="kpis">';
    h += '<div class="kpi"><span>رصيد افتتاحي</span><b>' + C.fmt(d.opening) + '</b></div>';
    h += '<div class="kpi green"><span>داخل</span><b>' + C.fmt(d.in) + '</b></div>';
    h += '<div class="kpi red"><span>خارج</span><b>' + C.fmt(d.out) + '</b></div>';
    h += '<div class="kpi gold"><span>المفروض في الدرج</span><b>' + C.fmt(d.closing) + '</b></div>';
    h += '</div></div>';
    h += '<div class="row-btns"><button class="btn" data-act="cash-move">+ حركة يدوية (قبض / صرف)</button></div>';
    h += '<div class="sect-title">حركة اليوم</div>';
    if (!d.moves.length) h += '<div class="empty">مفيش حركة في اليوم ده</div>';
    else {
      h += '<div class="list">';
      d.moves.slice().sort(function (a, b) { return b.ts - a.ts; }).forEach(function (m) {
        var inn = m.type !== 'out';
        h += '<div class="item" style="cursor:default"><div class="item-main">' +
          '<div class="item-t">' + esc(m.label) + '</div>' +
          '<div class="item-s">' + C.fmtTime(m.ts) + (m.box === 'repair' ? ' · صيانة' : '') + '</div></div>' +
          '<div class="item-v" style="color:' + (inn ? '#7de0b0' : '#ff9aa2') + '"><span dir="ltr">' + (inn ? '+' : '-') + C.fmt(m.amount) + '</span></div></div>';
      });
      h += '</div>';
    }
    return h;
  };

  /* ---------- expenses ---------- */
  function periodRange(p) {
    var now = new Date();
    var to = C.dayISO(now);
    if (p === 'today') return [to, to];
    if (p === 'week') {
      var d = new Date(now); d.setDate(d.getDate() - 6); return [C.dayISO(d), to];
    }
    if (p === 'month') {
      var m = new Date(now.getFullYear(), now.getMonth(), 1); return [C.dayISO(m), to];
    }
    if (p === 'year') {
      var y = new Date(now.getFullYear(), 0, 1); return [C.dayISO(y), to];
    }
    return ['', ''];
  }

  App.views.expenses = function () {
    var r = periodRange(ui.expPeriod);
    var list = S().expenses.filter(function (e) { return C.inRange(e.ts, r[0], r[1]); })
      .sort(function (a, b) { return b.ts - a.ts; });
    var total = list.reduce(function (a, e) { return a + C.num(e.amount); }, 0);
    var h = '';
    h += '<div class="chips">';
    [['today', 'النهاردة'], ['week', 'الأسبوع'], ['month', 'الشهر'], ['year', 'السنة'], ['all', 'الكل']].forEach(function (t) {
      h += '<button class="chip ' + (ui.expPeriod === t[0] ? 'on' : '') + '" data-act="exp-period" data-p="' + t[0] + '">' + t[1] + '</button>';
    });
    h += '</div>';
    h += '<div class="kpis"><div class="kpi red"><span>إجمالي المصاريف</span><b class="mono">' + C.fmt(total) + '</b></div>' +
      '<div class="kpi"><span>عدد البنود</span><b>' + list.length + '</b></div></div>';
    h += '<div class="row-btns"><button class="btn" data-act="new-expense">+ مصروف جديد</button></div>';
    if (!list.length) h += '<div class="empty">مفيش مصاريف في الفترة دي</div>';
    else {
      h += '<div class="list">';
      list.forEach(function (e) {
        h += '<div class="item" style="cursor:default"><div class="item-main">' +
          '<div class="item-t">' + esc(e.title) + '</div>' +
          '<div class="item-s">' + esc(e.category || 'عام') + ' · ' + C.fmtDT(e.ts) + (e.box === 'repair' ? ' · صيانة' : '') + '</div></div>' +
          '<div class="item-v" style="color:#ff9aa2"><span dir="ltr">-' + C.fmt(e.amount) + '</span></div>' +
          '<button class="icon-btn" data-act="edit-date" data-kind="expense" data-id="' + e.id + '" title="تعديل التاريخ">✎</button>' +
          '<button class="icon-btn" data-act="del-expense" data-id="' + e.id + '">✕</button></div>';
      });
      h += '</div>';
    }
    return h;
  };

  /* ---------- repairs ---------- */
  App.views.repairs = function () {
    var list = S().repairs.filter(function (r) { return ui.repTab === 'open' ? r.status === 'open' : r.status === 'done'; })
      .sort(function (a, b) { return b.ts - a.ts; });
    var open = S().repairs.filter(function (r) { return r.status === 'open'; });
    var openDue = open.reduce(function (a, r) { return a + (C.num(r.price) - C.num(r.paid)); }, 0);
    var h = '';
    h += '<div class="kpis">';
    h += '<div class="kpi gold"><span>خزنة الصيانة</span><b class="mono">' + C.fmt(C.cashBalance(S(), 'repair')) + '</b></div>';
    h += '<div class="kpi"><span>أوامر مفتوحة</span><b>' + open.length + '</b></div>';
    h += '<div class="kpi red"><span>متأخر عند العملاء</span><b class="mono">' + C.fmt(openDue) + '</b></div>';
    h += '</div>';
    h += '<div class="chips" style="margin-top:10px">';
    h += '<button class="chip ' + (ui.repTab === 'open' ? 'on' : '') + '" data-act="rep-tab" data-t="open">قيد الإصلاح</button>';
    h += '<button class="chip ' + (ui.repTab === 'done' ? 'on' : '') + '" data-act="rep-tab" data-t="done">تم التسليم</button>';
    h += '</div>';
    h += '<div class="row-btns"><button class="btn" data-act="new-repair">+ أمر صيانة جديد</button></div>';
    if (!list.length) h += '<div class="empty">مفيش أوامر هنا</div>';
    else {
      h += '<div class="list">';
      list.forEach(function (r) {
        var due = C.num(r.price) - C.num(r.paid);
        h += '<div class="item" style="cursor:default"><div class="item-main">' +
          '<div class="item-t">#' + r.no + ' — ' + esc(r.customer) + ' · ' + esc(r.device || 'جهاز') + '</div>' +
          '<div class="item-s">' + esc(r.fault || '') + ' · ' + C.fmtDT(r.ts) + (due > 0 ? ' · باقي ' + C.fmt(due) : '') + '</div></div>' +
          '<div class="item-v">' + C.fmt(r.price) + '</div></div>';
        h += '<div class="row-btns" style="margin:-4px 0 4px">';
        h += '<button class="btn sm dark" data-act="edit-date" data-kind="repair" data-id="' + r.id + '">تعديل التاريخ</button>';
        if (r.status === 'open') {
          if (due > 0) h += '<button class="btn sm ghost" data-act="pay-repair" data-id="' + r.id + '">تحصيل</button>';
          h += '<button class="btn sm dark" data-act="deliver-repair" data-id="' + r.id + '">تسليم</button>';
        } else {
          h += '<div class="tiny">اتسلم ' + C.fmtDT(r.deliveredAt) + ' · مدفوع ' + C.fmt(r.paid) + '</div>';
        }
        h += '</div>';
      });
      h += '</div>';
    }
    return h;
  };

  /* ---------- transfers ---------- */
  App.views.transfers = function () {
    var recv = S().transfers.filter(function (t) { return t.kind === 'receivable'; });
    var pay = S().transfers.filter(function (t) { return t.kind === 'payable'; });
    var recvDue = recv.reduce(function (a, t) { return a + (C.num(t.amount) - C.num(t.paid)); }, 0);
    var payDue = pay.reduce(function (a, t) { return a + (C.num(t.amount) - C.num(t.paid)); }, 0);
    var list = (ui.trTab === 'receivable' ? recv : pay).sort(function (a, b) { return b.ts - a.ts; });
    var h = '';
    h += '<div class="kpis">';
    h += '<div class="kpi green"><span>مستحق لينا</span><b class="mono">' + C.fmt(recvDue) + '</b></div>';
    h += '<div class="kpi red"><span>علينا</span><b class="mono">' + C.fmt(payDue) + '</b></div>';
    h += '</div>';
    h += '<div class="chips" style="margin-top:10px">';
    h += '<button class="chip ' + (ui.trTab === 'receivable' ? 'on' : '') + '" data-act="tr-tab" data-t="receivable">فلوس عند الناس</button>';
    h += '<button class="chip ' + (ui.trTab === 'payable' ? 'on' : '') + '" data-act="tr-tab" data-t="payable">علينا ناس</button>';
    h += '</div>';
    h += '<div class="row-btns"><button class="btn" data-act="new-transfer">+ تحويل / خدمة جديدة</button></div>';
    if (!list.length) h += '<div class="empty">مفيش سجلات هنا</div>';
    else {
      h += '<div class="list">';
      list.forEach(function (t) {
        var due = C.num(t.amount) - C.num(t.paid);
        h += '<div class="item" style="cursor:default"><div class="item-main">' +
          '<div class="item-t">' + esc(t.name) + (due <= 0 ? ' <span class="badge green">خلص</span>' : '') + '</div>' +
          '<div class="item-s">' + esc(t.phone || '') + (t.note ? ' · ' + esc(t.note) : '') + ' · ' + C.fmtDT(t.ts) + '</div></div>' +
          '<div class="item-v">' + C.fmt(due > 0 ? due : t.amount) + '<small>' + (due > 0 ? 'باقي' : 'مسدد') + '</small></div></div>';
        if (due > 0) {
          h += '<div class="row-btns" style="margin:-4px 0 4px"><button class="btn sm ghost" data-act="settle-transfer" data-id="' + t.id + '">' +
            (t.kind === 'receivable' ? 'استلام' : 'سداد') + '</button></div>';
        }
      });
      h += '</div>';
    }
    return h;
  };

  /* ---------- actions ---------- */
  App.actions['cash-box'] = function (el) { ui.cashBox = el.getAttribute('data-b'); App.render(); };
  App.actions['cash-day'] = function (el) { ui.cashDay = shiftDay(ui.cashDay, C.num(el.getAttribute('data-d'))); App.render(); };
  App.actions['cash-move'] = function () {
    var h = '<div class="field"><label>النوع</label><select id="m-type"><option value="in">داخل (قبض)</option><option value="out">خارج (صرف)</option></select></div>' +
      '<div class="field"><label>المبلغ</label><input id="m-amt" type="number" inputmode="decimal"></div>' +
      '<div class="field"><label>البيان</label><input id="m-label" placeholder="مثال: إيداع من المالك"></div>' +
      '<button class="btn" data-act="do-cash-move">حفظ</button>';
    App.modal('حركة في ' + (ui.cashBox === 'main' ? 'الخزنة' : 'خزنة الصيانة'), h);
  };
  App.actions['do-cash-move'] = function () {
    var amt = C.num(val('m-amt'));
    if (amt <= 0) return toast('اكتب مبلغ', true);
    C.addCashMove(S(), { box: ui.cashBox, type: val('m-type'), amount: amt, label: (val('m-label') || 'حركة يدوية').trim() });
    App.closeModal(); App.refresh(); toast('اتحفظت الحركة');
  };

  App.actions['exp-period'] = function (el) { ui.expPeriod = el.getAttribute('data-p'); App.render(); };
  App.actions['new-expense'] = function () {
    var h = '<div class="field"><label>البيان</label><input id="x-title" placeholder="كهربا / إيجار / بضاعة…"></div>' +
      '<div class="two"><div class="field"><label>المبلغ</label><input id="x-amt" type="number" inputmode="decimal"></div>' +
      '<div class="field"><label>النوع</label><input id="x-cat" placeholder="فواتير / عام"></div></div>' +
      '<div class="field"><label>من خزنة</label><select id="x-box"><option value="main">الخزنة الرئيسية</option><option value="repair">خزنة الصيانة</option></select></div>' +
      '<button class="btn" data-act="do-expense">حفظ المصروف</button>';
    App.modal('مصروف جديد', h);
  };
  App.actions['do-expense'] = function () {
    try {
      C.addExpense(S(), { title: val('x-title'), amount: C.num(val('x-amt')), category: val('x-cat'), box: val('x-box') });
      App.closeModal(); App.refresh(); toast('اتسجل المصروف');
    } catch (e) { toast(e.message, true); }
  };
  App.actions['del-expense'] = function (el) {
    var id = el.getAttribute('data-id');
    var e = S().expenses.find(function (x) { return x.id === id; });
    if (!e || !confirm('تحذف مصروف "' + e.title + '"؟ (هيتشال من الخزنة كمان)')) return;
    S().expenses = S().expenses.filter(function (x) { return x.id !== id; });
    S().cash = S().cash.filter(function (m) { return m.ref !== id; });
    App.refresh(); toast('اتحذف');
  };

  App.actions['rep-tab'] = function (el) { ui.repTab = el.getAttribute('data-t'); App.render(); };
  App.actions['new-repair'] = function () {
    var h = '<div class="two"><div class="field"><label>اسم العميل</label><input id="rp-cust"></div>' +
      '<div class="field"><label>رقم الموبايل</label><input id="rp-phone" type="tel"></div></div>' +
      '<div class="field"><label>الجهاز</label><input id="rp-device" placeholder="iPhone 11 / Samsung A30"></div>' +
      '<div class="field"><label>العيب</label><input id="rp-fault" placeholder="شاشة مكسورة…"></div>' +
      '<div class="field"><label>السعر المتفق عليه</label><input id="rp-price" type="number" inputmode="decimal"></div>' +
      '<button class="btn" data-act="do-repair">حفظ أمر الصيانة</button>';
    App.modal('أمر صيانة جديد', h);
  };
  App.actions['do-repair'] = function () {
    if (!(val('rp-cust') || '').trim()) { toast('اكتب اسم العميل', true); return; }
    var r = C.addRepair(S(), {
      customer: val('rp-cust'), phone: val('rp-phone'), device: val('rp-device'),
      fault: val('rp-fault'), price: C.num(val('rp-price'))
    });
    App.closeModal(); App.refresh(); toast('أمر صيانة #' + r.no);
  };
  App.actions['pay-repair'] = function (el) {
    var r = S().repairs.find(function (x) { return x.id === el.getAttribute('data-id'); });
    if (!r) return;
    var rest = C.r2(C.num(r.price) - C.num(r.paid));
    var h = '<div class="tiny" style="margin-bottom:10px">الباقي: <b>' + money(rest) + '</b> (السعر ' + money(r.price) + ' — المدفوع ' + money(r.paid) + ')</div>' +
      '<div class="field"><label>المبلغ المحصّل</label><input id="pr-amt" type="number" inputmode="decimal" min="0" max="' + rest + '" value="' + rest + '"></div>' +
      '<button class="btn" data-act="do-pay-repair" data-id="' + r.id + '">تحصيل</button>';
    App.modal('تحصيل صيانة #' + r.no, h);
  };
  App.actions['do-pay-repair'] = function (el) {
    try {
      C.payRepair(S(), el.getAttribute('data-id'), C.num(val('pr-amt')));
      App.closeModal(); App.refresh(); toast('اتحصل');
    } catch (e) { toast(e.message, true); }
  };
  App.actions['deliver-repair'] = function (el) {
    var id = el.getAttribute('data-id');
    var r = S().repairs.find(function (x) { return x.id === id; });
    if (!r) return;
    var due = C.num(r.price) - C.num(r.paid);
    var msg = 'تسليم ' + r.customer + ' — ' + (r.device || 'الجهاز');
    if (due > 0) msg += '\nلسه عليه ' + C.fmt(due) + '. تأكد إنه دفع قبل التسليم؟';
    if (!confirm(msg)) return;
    C.deliverRepair(S(), id);
    App.refresh(); toast('اتسلم');
  };

  App.actions['tr-tab'] = function (el) { ui.trTab = el.getAttribute('data-t'); App.render(); };
  App.actions['new-transfer'] = function () {
    var h = '<div class="field"><label>النوع</label><select id="t-kind"><option value="receivable">فلوس عند الناس (لينا)</option><option value="payable">علينا ناس</option></select></div>' +
      '<div class="field"><label>الاسم</label><input id="t-name" placeholder="شركة / شخص"></div>' +
      '<div class="field"><label>الرقم (اختياري)</label><input id="t-phone" type="tel"></div>' +
      '<div class="field"><label>المبلغ</label><input id="t-amt" type="number" inputmode="decimal"></div>' +
      '<div class="field"><label>ملاحظة</label><input id="t-note" placeholder="فودافون كاش / تحويل بنكي"></div>' +
      '<button class="btn" data-act="do-transfer">حفظ</button>';
    App.modal('تحويل / خدمة', h);
  };
  App.actions['do-transfer'] = function () {
    try {
      C.addTransfer(S(), { name: val('t-name'), phone: val('t-phone'), kind: val('t-kind'), amount: C.num(val('t-amt')), note: val('t-note') });
      App.closeModal(); App.refresh(); toast('اتسجل');
    } catch (e) { toast(e.message, true); }
  };
  App.actions['settle-transfer'] = function (el) {
    var t = S().transfers.find(function (x) { return x.id === el.getAttribute('data-id'); });
    if (!t) return;
    var due = C.num(t.amount) - C.num(t.paid);
    var h = '<div class="tiny" style="margin-bottom:10px">الباقي: <b>' + money(due) + '</b></div>' +
      '<div class="field"><label>المبلغ</label><input id="st-amt" type="number" inputmode="decimal" value="' + due + '"></div>' +
      '<button class="btn" data-act="do-settle" data-id="' + t.id + '">' + (t.kind === 'receivable' ? 'استلم' : 'سدد') + '</button>';
    App.modal(t.kind === 'receivable' ? 'استلام من ' + t.name : 'سداد لـ ' + t.name, h);
  };
  App.actions['do-settle'] = function (el) {
    try {
      C.settleTransfer(S(), el.getAttribute('data-id'), C.num(val('st-amt')));
      App.closeModal(); App.refresh(); toast('اتسجل في الخزنة');
    } catch (e) { toast(e.message, true); }
  };
})();

/* ===== app-report.js ===== */
/* محلّي — التقارير، النسخ الاحتياطي، الإعدادات */
(function () {
  'use strict';
  var App = window.App, C = App.C, ui = App.ui;
  var esc = App.esc, val = App.val, toast = App.toast, money = App.money;
  function S() { return App.state; }

  ui.repPeriod = ui.repPeriod || 'today';

  function repRange() {
    var now = new Date(), to = C.dayISO(now), from = to;
    if (ui.repPeriod === 'today') from = to;
    else if (ui.repPeriod === 'week') { var d = new Date(now); d.setDate(d.getDate() - 6); from = C.dayISO(d); }
    else if (ui.repPeriod === 'month') from = C.dayISO(new Date(now.getFullYear(), now.getMonth(), 1));
    else if (ui.repPeriod === 'year') from = C.dayISO(new Date(now.getFullYear(), 0, 1));
    else if (ui.repPeriod === 'all') { from = ''; to = ''; }
    else { from = ui.reportFrom; to = ui.reportTo; }
    return [from, to];
  }

  /* ---------- reports ---------- */
  App.views.reports = function () {
    var r = repRange();
    var badRange = !!(r[0] && r[1] && r[0] > r[1]);
    var rep = C.reports(S(), r[0], r[1]);
    var h = '';
    h += '<div class="chips">';
    [['today', 'النهاردة'], ['week', 'الأسبوع'], ['month', 'الشهر'], ['year', 'السنة'], ['all', 'الكل'], ['custom', 'مخصص']].forEach(function (t) {
      h += '<button class="chip ' + (ui.repPeriod === t[0] ? 'on' : '') + '" data-act="rep-period" data-p="' + t[0] + '">' + t[1] + '</button>';
    });
    h += '</div>';
    if (ui.repPeriod === 'custom') {
      h += '<div class="card tight"><div class="two"><div class="field" style="margin:0"><label>من</label><input type="date" id="rep-from" data-input="rep-from" value="' + ui.reportFrom + '"></div>' +
        '<div class="field" style="margin:0"><label>إلى</label><input type="date" id="rep-to" data-input="rep-to" value="' + ui.reportTo + '"></div></div></div>';
    }
    if (badRange) h += '<div class="card tight"><div class="tiny" style="color:#ff9aa2">التاريخ «من» بعد التاريخ «إلى» — الأرقام تحت هتكون صفر. عدّل الفترة.</div></div>';
    h += '<div class="hero"><div class="hero-label">صافي الربح — ' + (r[0] ? C.fmtDate(new Date(r[0] + 'T12:00:00').getTime()) : 'البداية') + ' إلى ' + (r[1] ? C.fmtDate(new Date(r[1] + 'T12:00:00').getTime()) : 'النهاردة') + '</div>' +
      '<div class="hero-value mono">' + C.fmt0(rep.netProfit) + ' <small>' + esc(S().settings.currency) + '</small></div>' +
      '<div class="hero-row"><div class="hero-kpi">مبيعات<b>' + C.fmt0(rep.netSales) + '</b></div>' +
      '<div class="hero-kpi">فواتير<b>' + rep.invoices + '</b></div></div></div>';

    h += '<div class="kpis" style="margin-top:12px">';
    h += '<div class="kpi"><span>إجمالي المبيعات</span><b>' + C.fmt0(rep.salesTotal) + '</b></div>';
    h += '<div class="kpi red"><span>المرتجعات</span><b>' + C.fmt0(rep.returnsTotal) + '</b></div>';
    h += '<div class="kpi"><span>تكلفة البضاعة</span><b>' + C.fmt0(rep.cost) + '</b></div>';
    h += '<div class="kpi green"><span>الربح الإجمالي</span><b>' + C.fmt0(rep.grossProfit) + '</b></div>';
    h += '<div class="kpi"><span>إيراد الصيانة</span><b>' + C.fmt0(rep.repairRevenue) + '</b></div>';
    h += '<div class="kpi red"><span>المصاريف</span><b>' + C.fmt0(rep.expenses) + '</b></div>';
    h += '<div class="kpi gold"><span>الربح الصافي</span><b>' + C.fmt0(rep.netProfit) + '</b></div>';
    h += '<div class="kpi"><span>الخصومات</span><b>' + C.fmt0(rep.discount) + '</b></div>';
    h += '<div class="kpi red"><span>مديونية العملاء</span><b>' + C.fmt0(rep.debts) + '</b></div>';
    h += '<div class="kpi"><span>مستحق لينا</span><b>' + C.fmt0(rep.receivables) + '</b></div>';
    h += '<div class="kpi"><span>علينا</span><b>' + C.fmt0(rep.payables) + '</b></div>';
    h += '<div class="kpi"><span>صيانة متأخرة</span><b>' + C.fmt0(rep.repairDue) + '</b></div>';
    h += '<div class="kpi gold"><span>باقي على صيانة مسلّمة</span><b>' + C.fmt0(rep.repairDoneDue) + '</b></div>';
    h += '</div>';

    if (rep.best.length) {
      h += '<div class="card"><div class="card-h"><h3>الأكثر مبيعًا</h3></div><div class="list">';
      rep.best.forEach(function (b, i) {
        h += '<div class="item" style="cursor:default"><div class="item-main"><div class="item-t">' + (i + 1) + '. ' + esc(b.name) + '</div>' +
          '<div class="item-s">إيراد ' + C.fmt0(b.revenue) + ' · ربح ' + C.fmt0(b.profit) + '</div></div>' +
          '<div class="item-v">' + b.qty + '<small>قطعة</small></div></div>';
      });
      h += '</div></div>';
    }

    h += '<div class="card"><div class="card-h"><h3>الفواتير</h3><span class="badge">' + rep.sales.length + '</span></div>';
    if (!rep.sales.length) h += '<div class="empty">مفيش فواتير في الفترة دي</div>';
    else {
      h += '<div class="list">';
      rep.sales.slice(0, 100).forEach(function (s) {
        h += '<button class="item" data-act="open-invoice" data-id="' + s.id + '"><div class="item-main">' +
          '<div class="item-t">#' + s.no + ' — ' + esc(s.customerName || 'عميل نقدي') + '</div>' +
          '<div class="item-s">' + C.fmtDate(s.ts) + ' — ' + C.fmtTime(s.ts) + ' · ' + (s.payment === 'credit' ? 'آجل' : s.payment === 'visa' ? 'فيزا' : 'كاش') + '</div></div>' +
          '<div class="item-v">' + C.fmt(s.total) + '<small>ربح ' + C.fmt(s.profit) + '</small></div></button>';
      });
      h += '</div>';
    }
    h += '</div>';
    return h;
  };

  /* ---------- backup ---------- */
  function stateJSON() { return JSON.stringify(S()); }

  function fileName() {
    var d = new Date();
    return 'mahalati-backup-' + C.dayISO(d) + '-' + String(d.getHours()).padStart(2, '0') + String(d.getMinutes()).padStart(2, '0') + '.json';
  }

  function download(name, text, type) {
    var blob = new Blob([text], { type: type || 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
  }

  function shareFile(name, text, type, title) {
    var file = new File([new Blob([text], { type: type || 'application/json' })], name, { type: type || 'application/json' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      return navigator.share({ files: [file], title: title }).then(function () { return 'shared'; })
        .catch(function () { return 'cancelled'; });
    }
    download(name, text, type);
    return Promise.resolve('downloaded');
  }

  App.views.backup = function () {
    var counts = {
      products: S().products.length, sales: S().sales.length, customers: S().customers.length,
      expenses: S().expenses.length, repairs: S().repairs.length
    };
    var h = '';
    h += '<div class="card"><div class="card-h"><h3>نسخة احتياطية</h3><span class="badge">' + (DB.mode === 'idb' ? 'تخزين الجهاز' : 'تخزين محدود') + '</span></div>';
    h += '<div class="tiny">البيانات كلها على الجهاز. خد نسخة كل فترة واحفظها على واتساب أو درايف.</div>';
    h += '<div class="row-btns"><button class="btn" data-act="backup-save">تنزيل نسخة</button>' +
      '<button class="btn ghost" data-act="backup-share">مشاركة النسخة</button></div>';
    h += '<div class="row-btns"><button class="btn dark" data-act="backup-snap">حفظ نسخة داخل الجهاز</button></div>';
    h += '</div>';
    h += '<div class="card"><div class="card-h"><h3>استعادة</h3></div>';
    h += '<div class="tiny">اختار ملف النسخة — البيانات الحالية هتتبدل باللي في الملف.</div>';
    h += '<div class="field" style="margin-top:10px">' +
      '<input type="file" id="imp-file" class="file-hidden" data-input="import" accept="application/json,.json">' +
      '<label for="imp-file" class="btn ghost file-pick">اختار ملف النسخة</label>' +
      '<div class="tiny" id="imp-name">مفيش ملف مختار</div></div>';
    h += '<div id="snap-box">' + snapshotHTML() + '</div>';
    h += '</div>';
    h += '<div class="card"><div class="card-h"><h3>البيانات الحالية</h3></div>';
    h += '<div class="tiny">أصناف ' + counts.products + ' · فواتير ' + counts.sales + ' · عملاء ' + counts.customers +
      ' · مصاريف ' + counts.expenses + ' · صيانة ' + counts.repairs + '</div>';
    h += '<div class="row-btns"><button class="btn danger" data-act="wipe">مسح كل البيانات</button></div>';
    h += '</div>';
    return h;
  };

  function snapshotHTML() {
    var box = document.getElementById('snap-box');
    if (!box) return '';
    return box.innerHTML;
  }

  function paintSnapshots() {
    DB.listSnapshots().then(function (list) {
      var box = document.getElementById('snap-box');
      if (!box) return;
      if (!list.length) { box.innerHTML = '<div class="tiny" style="margin-top:10px">مفيش نسخ محفوظة جوه البرنامج</div>'; return; }
      var h = '<div class="sect-title">نسخ محفوظة</div><div class="list">';
      list.forEach(function (s) {
        h += '<div class="item" style="cursor:default"><div class="item-main"><div class="item-t">' + C.fmtDT(s.ts) + '</div>' +
          '<div class="item-s">' + Math.round(s.size / 1024) + ' كيلوبايت</div></div>' +
          '<button class="btn sm ghost" data-act="restore-snap" data-ts="' + s.ts + '">استعادة</button></div>';
      });
      h += '</div>';
      box.innerHTML = h;
    });
  }

  /* ---------- settings ---------- */
  App.views.settings = function () {
    var st = S().settings;
    var h = '';
    h += '<div class="card"><div class="card-h"><h3>بيانات المحل</h3></div>';
    h += '<div class="field"><label>اسم المحل</label><input id="s-name" value="' + esc(st.shopName) + '"></div>';
    h += '<div class="field"><label>رقم التليفون</label><input id="s-phone" type="tel" value="' + esc(st.phone) + '"></div>';
    h += '<div class="field"><label>العنوان</label><input id="s-address" value="' + esc(st.address) + '"></div>';
    h += '<div class="field"><label>لوجو المحل (صورة)</label><input type="file" id="logo-file" data-input="logo" accept="image/*">';
    if (st.logo) h += '<div style="margin-top:8px"><img src="' + st.logo + '" alt="" style="height:52px;border-radius:10px"><button class="btn sm danger" style="margin-top:8px" data-act="rm-logo">مسح اللوجو</button></div>';
    h += '</div>';
    h += '<div class="two"><div class="field"><label>العملة</label><input id="s-currency" value="' + esc(st.currency) + '"></div>' +
      '<div class="field"><label>حد التنبيه للمخزن</label><input id="s-low" type="number" inputmode="numeric" value="' + st.lowStock + '"></div></div>';
    h += '<div class="field"><label>اسم البائع (بيظهر في الفاتورة)</label><input id="s-seller" value="' + esc(st.seller) + '"></div>';
    h += '<div class="field"><label>عبارة أسفل الفاتورة</label><input id="s-footer" value="' + esc(st.footer) + '"></div>';
    h += '<button class="btn" data-act="save-settings">حفظ الإعدادات</button>';
    h += '</div>';
    var L = App.Lic;
    if (L && L.ready()) {
      var lr = L.result || {};
      h += '<div class="card"><div class="card-h"><h3>الترخيص</h3></div>';
      h += '<div class="tiny">كود الجهاز: <b class="mono">' + L.code + '</b></div>';
      h += '<div class="tiny">الحالة: ' + (lr.ok ? ('مفعّل' + (lr.editionLabel ? ' — ' + lr.editionLabel : '') + (lr.expiry && lr.expiry !== 'never' ? ' — بينتهي ' + lr.expiry : ' — دائم')) : (lr.reason || 'غير مفعّل')) + '</div>';
      h += '<button class="btn ghost" data-act="lic-change">تغيير المفتاح</button>';
      h += '</div>';
    }
    h += '<div class="card"><div class="card-h"><h3>عن البرنامج</h3></div>';
    h += '<div class="tiny">محلّي — نسخة الويب 1.0<br>شغال أوفلاين والبيانات على جهازك. ضيفه على الشاشة الرئيسية من سفاري أو كروم عشان يفتح زي التطبيق.</div>';
    h += '</div>';
    return h;
  };

  /* ---------- actions ---------- */
  App.actions['rep-period'] = function (el) {
    ui.repPeriod = el.getAttribute('data-p');
    App.render();
  };
  App.actions['backup-save'] = function () {
    download(fileName(), stateJSON());
    S().settings.lastBackupAt = Date.now();
    App.refresh();
    toast('اتنزلت النسخة');
  };
  App.actions['backup-share'] = function () {
    shareFile(fileName(), stateJSON(), 'application/json', 'نسخة محلّي').then(function (r) {
      if (r === 'shared' || r === 'downloaded') {
        S().settings.lastBackupAt = Date.now();
        App.refresh();
        if (r === 'downloaded') toast('اتنزلت النسخة');
      }
    });
  };
  App.actions['backup-snap'] = function () {
    DB.saveSnapshot(fileName(), stateJSON()).then(function () {
      toast('اتحفظت نسخة جوه الجهاز');
      paintSnapshots();
    }).catch(function () { toast('مش قادر أحفظ نسخة داخلية', true); });
  };
  App.actions['restore-snap'] = function (el) {
    var ts = C.num(el.getAttribute('data-ts'));
    if (!confirm('تستعيد النسخة دي؟ البيانات الحالية هتتبدل.')) return;
    DB.getSnapshot(ts).then(function (snap) {
      if (!snap) return toast('النسخة مش موجودة', true);
      try {
        var st = JSON.parse(snap.json);
        if (!st.settings) throw new Error('ملف غير صالح');
        replaceState(st);
        toast('اترجعت النسخة');
      } catch (e) { toast('الملف تالف', true); }
    });
  };

  function replaceState(st) {
    var base = C.newState();
    var merged = base;
    for (var k in st) merged[k] = st[k];
    var bs = base.settings;
    for (var s in bs) if (merged.settings[s] === undefined) merged.settings[s] = bs[s];
    window.App.replaceState(merged);
  }
  App.replaceState = function (st) {
    window.App.__setState(st);
    App.refresh();
  };

  App.actions.wipe = function () {
    if (!confirm('هتمسح كل البيانات نهائياً (أصناف، فواتير، عملاء). متأكد؟')) return;
    if (!confirm('آخر تأكيد: مفيش رجوع بعد المسح. نمسح؟')) return;
    App.__setState(C.newState());
    App.refresh();
    toast('اتمسحت البيانات');
  };

  App.actions['save-settings'] = function () {
    var st = S().settings;
    st.shopName = (val('s-name') || '').trim() || 'محلّي';
    st.phone = (val('s-phone') || '').trim();
    st.address = (val('s-address') || '').trim();
    st.currency = (val('s-currency') || '').trim() || 'ج.م';
    st.lowStock = C.num(val('s-low')) || 3;
    st.seller = (val('s-seller') || '').trim();
    st.footer = (val('s-footer') || '').trim();
    App.refresh();
    toast('اتحفظت الإعدادات');
  };
  App.actions['rm-logo'] = function () {
    S().settings.logo = null;
    App.refresh();
  };

  /* ---------- file inputs ---------- */
  function readFile(file, cb) {
    var fr = new FileReader();
    fr.onload = function () { cb(fr.result); };
    fr.onerror = function () { toast('مش قادر أقرا الملف', true); };
    if (file.type && file.type.indexOf('image') === 0) fr.readAsDataURL(file);
    else fr.readAsText(file);
  }

  function shrinkImage(dataUrl, cb) {
    var img = new Image();
    img.onload = function () {
      var max = 220;
      var sc = Math.min(1, max / Math.max(img.width, img.height));
      var cv = document.createElement('canvas');
      cv.width = Math.round(img.width * sc);
      cv.height = Math.round(img.height * sc);
      cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
      cb(cv.toDataURL('image/png'));
    };
    img.onerror = function () { cb(dataUrl); };
    img.src = dataUrl;
  }

  document.addEventListener('change', function (ev) {
    var el = ev.target;
    if (!el.getAttribute || !el.getAttribute('data-input')) return;
    var which = el.getAttribute('data-input');
    var f = el.files && el.files[0];
    if (!f) return;
    if (which === 'logo') {
      readFile(f, function (data) {
        shrinkImage(data, function (small) {
          S().settings.logo = small;
          App.refresh();
          toast('اتحفظ اللوجو');
        });
      });
    } else if (which === 'import') {
      var nm = document.getElementById('imp-name');
      if (nm) nm.textContent = f.name + ' · ' + Math.round(f.size / 1024) + ' ك.ب';
      readFile(f, function (text) {
        var st;
        try { st = JSON.parse(text); } catch (e) { return toast('الملف مش نسخة صالحة', true); }
        if (!st || !st.settings || !st.products) return toast('الملف مش نسخة صالحة', true);
        if (!confirm('استعادة النسخة؟ البيانات الحالية هتتبدل.')) return;
        replaceState(st);
        toast('اترجعت النسخة');
      });
    }
  });

  var INPUTS = {
    'rep-from': function (el) { ui.reportFrom = el.value; App.render(); },
    'rep-to': function (el) { ui.reportTo = el.value; App.render(); }
  };
  document.addEventListener('change', function (ev) {
    var el = ev.target.closest ? ev.target.closest('[data-input]') : null;
    if (!el) return;
    var fn = INPUTS[el.getAttribute('data-input')];
    if (fn) fn(el, ev);
  });

  var origViews = App.views.backup;
  App.views.backup = function () {
    var html = origViews.apply(this, arguments);
    setTimeout(paintSnapshots, 30);
    return html;
  };
})();

  /* الترخيص: فتح شاشة التفعيل من الإعدادات */
  App.actions['lic-change'] = function () {
    if (App.Lic) App.Lic.showLock();
  };
