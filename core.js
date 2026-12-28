/* RPAS.OPS Core Pure Logic Module — Zero Dependencies
 * Shared by app.js and automated test runner (tests.html / Node).
 */
(function (root) {
  'use strict';

  // --- Security & Sanitization Helpers ---
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function sanitizeId(raw, prefix) {
    const cleaned = String(raw || '').replace(/[^a-zA-Z0-9_-]/g, '');
    return cleaned || `${prefix || 'id'}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
  }

  function csvSafe(cell) {
    let s = String(cell ?? '');
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return `"${s.replace(/"/g, '""')}"`;
  }

  // --- METAR Decoder ---
  function decodeMetar(raw) {
    const text = String(raw || '').trim().toUpperCase();
    if (!text) return null;
    const rmkIdx = text.indexOf(' RMK ');
    const body = rmkIdx !== -1 ? text.slice(0, rmkIdx) : text;
    const tokens = body.split(/\s+/);
    const skipStation = new Set(['METAR', 'SPECI', 'AUTO', 'COR', 'CCA', 'CCB', 'NIL', 'CAVOK', 'NOSIG', 'TEMPO', 'BECMG']);
    const station = tokens.find((t) => /^[A-Z]{4}$/.test(t) && !skipStation.has(t)) || 'N/A';
    const timeTok = tokens.find((t) => /^\d{6}Z$/.test(t)) || 'N/A';
    const windToks = tokens.filter((t) => /^(\d{3}|VRB)\d{2,3}(G\d{2,3})?KT$/.test(t));
    const windTok = windToks[0];
    const varDirTok = tokens.find((t) => /^\d{3}V\d{3}$/.test(t));
    let windStr = 'Calm / N/A';
    let steadyKmh = null;
    let gustKmh = null;
    let windDirDeg = null;
    if (windTok) {
      if (windTok === '00000KT') {
        steadyKmh = 0;
        gustKmh = 0;
        windDirDeg = 0;
        windStr = 'Calm (0 km/h)';
      } else {
        const m = windTok.match(/^(\d{3}|VRB)(\d{2,3})(?:G(\d{2,3}))?KT$/);
        const dir = m[1] === 'VRB' ? 'Variable' : `${m[1]}°`;
        if (m[1] !== 'VRB') windDirDeg = Number(m[1]);
        const spdKt = Number(m[2]);
        const gstKt = m[3] ? Number(m[3]) : spdKt;
        steadyKmh = Math.round(spdKt * 1.852);
        gustKmh = Math.round(gstKt * 1.852);
        windStr = m[3]
          ? `${dir} at ${spdKt}G${gstKt} kt (${steadyKmh}–${gustKmh} km/h)`
          : `${dir} at ${spdKt} kt (${steadyKmh} km/h)`;
        if (varDirTok) windStr += ` [Var ${varDirTok.replace('V', '°–')}°]`;
      }
      let maxExtraGust = gustKmh || 0;
      for (let i = 1; i < windToks.length; i += 1) {
        const em = windToks[i].match(/^(\d{3}|VRB)(\d{2,3})(?:G(\d{2,3}))?KT$/);
        if (em) {
          const g = Math.round(Number(em[3] || em[2]) * 1.852);
          if (g > maxExtraGust) maxExtraGust = g;
        }
      }
      if (maxExtraGust > (gustKmh || 0)) {
        gustKmh = maxExtraGust;
        windStr += ` (TEMPO gusts ${maxExtraGust} km/h)`;
      }
    }
    const visMatch = body.match(/\b(P?\d+\s+\d+\/\d+SM|P?\d+(?:\/\d+)?SM)\b/);
    const visTok = visMatch ? visMatch[1] : 'N/A';
    const clouds = tokens.filter((t) => /^(FEW|SCT|BKN|OVC|VV)\d{3}/.test(t) || t === 'SKC' || t === 'CLR' || t === 'CAVOK');
    let ceilingFt = null;
    for (const c of clouds) {
      const cm = c.match(/^(BKN|OVC|VV)(\d{3})/);
      if (cm) {
        ceilingFt = Number(cm[2]) * 100;
        break;
      }
    }
    const cloudStr = clouds.length
      ? `${clouds.join(' ')}${ceilingFt !== null ? ` (Ceiling ${ceilingFt.toLocaleString()} ft AGL)` : ''}`
      : 'Clear / N/A';
    const wxMap = { TS: 'Thunderstorm', RA: 'Rain', SN: 'Snow', DZ: 'Drizzle', FZ: 'Freezing', BR: 'Mist', FG: 'Fog', SH: 'Showers', PL: 'Ice Pellets', GR: 'Hail', IC: 'Ice Crystals' };
    const wxToks = tokens.filter((t) => /^[-+]?(VC)?(TS|SH|FZ)?(RA|SN|DZ|BR|FG|GR|PL|IC)+$/.test(t));
    const wxDecoded = wxToks.length
      ? wxToks.map((w) => w.replace(/(TS|SH|FZ|RA|SN|DZ|BR|FG|PL|GR|IC)/g, (k) => (wxMap[k] ? wxMap[k] + ' ' : k)).trim()).join(', ')
      : 'None reported';
    const hasIcingWx = wxToks.some((w) => /FZ|PL|IC/.test(w));
    const tempTok = tokens.find((t) => /^M?\d{2}\/M?\d{2}$/.test(t));
    let tempStr = 'N/A';
    let tempC = null;
    let spreadRisk = false;
    if (tempTok) {
      const [rawT, rawD] = tempTok.split('/');
      const parseC = (s) => {
        const n = s.startsWith('M') ? -Number(s.slice(1)) : Number(s);
        return Object.is(n, -0) ? 0 : n;
      };
      const tC = parseC(rawT);
      const dC = parseC(rawD);
      tempC = tC;
      const spread = tC - dC;
      spreadRisk = spread <= 3;
      tempStr = `${tC} / ${dC} °C (Spread ${spread} °C${spreadRisk ? ' • Fog/Icing Risk' : ''})`;
    }
    const altTok = tokens.find((t) => /^A\d{4}$/.test(t));
    const altInHg = altTok ? Number((Number(altTok.slice(1)) / 100).toFixed(2)) : null;
    const altStr = altInHg !== null ? `${altInHg.toFixed(2)} inHg` : 'N/A';
    return { station, timeTok, windStr, windDirDeg, steadyKmh, gustKmh, visTok, clouds: cloudStr, ceilingFt, wxDecoded, hasIcingWx, tempStr, tempC, spreadRisk, altStr, altInHg };
  }

  // --- Solar & Civil Twilight (UTC day-of-year, polar-safe) ---
  function calcSunTimes(lat, lng, date) {
    const rad = Math.PI / 180;
    const d = date instanceof Date ? date : new Date();
    const dayOfYear = Math.floor(
      (Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(d.getFullYear(), 0, 0)) / 86400000
    );
    const decl = -23.44 * Math.cos(rad * (360 / 365) * (dayOfYear + 10));
    const tzOffset = -d.getTimezoneOffset() / 60;
    const lstm = 15 * tzOffset;
    const b = rad * (360 / 365) * (dayOfYear - 81);
    const eot = 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b);
    const tc = 4 * (lng - lstm) + eot;
    const solarNoon = 12 - tc / 60;
    function hourAngleState(zenithDeg) {
      const cosH = (Math.cos(rad * zenithDeg) - Math.sin(rad * lat) * Math.sin(rad * decl)) / (Math.cos(rad * lat) * Math.cos(rad * decl));
      if (cosH < -1) return { state: 'alwaysUp', ha: null };
      if (cosH > 1) return { state: 'alwaysDown', ha: null };
      return { state: 'normal', ha: Math.acos(cosH) / rad / 15 };
    }
    function fmt(h) {
      const mins = Math.round(((h % 24) + 24) % 24 * 60);
      const hh = Math.floor(mins / 60) % 24;
      const mm = mins % 60;
      return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
    }
    const sun = hourAngleState(90.833);
    const civ = hourAngleState(96);
    const sunrise = sun.state === 'normal' ? fmt(solarNoon - sun.ha) : sun.state === 'alwaysUp' ? '24h Sun' : 'Polar Night';
    const sunset = sun.state === 'normal' ? fmt(solarNoon + sun.ha) : sun.state === 'alwaysUp' ? 'Midnight Sun' : 'No Sunrise';
    const twilightLabel =
      civ.state === 'normal'
        ? `Ends ${fmt(solarNoon + civ.ha)} (device time)`
        : civ.state === 'alwaysUp'
          ? 'Continuous Twilight (24h)'
          : 'Polar Night (Strobes 24h)';
    const twilightShort =
      civ.state === 'normal'
        ? `Ends ${fmt(solarNoon + civ.ha)}`
        : civ.state === 'alwaysUp'
          ? '24h Twilight'
          : 'Strobes 24h';
    return { sunrise, sunset, twilightLabel, twilightShort, civState: civ.state };
  }

  // --- Density Altitude & Cold-Battery Derating ---
  function calcDensityAltitude(elevFt, tempC, altimInHg) {
    const elev = Number(elevFt) || 0;
    const temp = Number(tempC) || 0;
    const altim = Number(altimInHg) || 29.92;
    const pressureAlt = elev + (29.92 - altim) * 1000;
    const isaTemp = 15 - (elev / 1000) * 1.98;
    const densityAlt = Math.round(pressureAlt + 120 * (temp - isaTemp));
    let lipoPct = 100;
    if (temp <= -10) lipoPct = 65;
    else if (temp <= 0) lipoPct = 80;
    else if (temp <= 10) lipoPct = 90;
    else if (temp >= 35) lipoPct = 90;
    return { pressureAlt: Math.round(pressureAlt), isaTemp: Number(isaTemp.toFixed(1)), densityAlt, lipoPct };
  }

  // --- CARs Part IX Separation Buffer ---
  function getBufferMeters(weightClass, mode) {
    if (weightClass === 'medium') return { m: 152.4, label: '152.4 m (500 ft)' };
    if (weightClass === 'micro') return { m: 30, label: '30 m (Advisory)' };
    if (mode === 'over') return { m: 5, label: '5 m (922.06)' };
    if (mode === 'near') return { m: 5, label: '5 m min (922.05)' };
    return { m: 30, label: '30 m (100 ft)' };
  }

  // --- Site & Regulatory Limits Evaluator ---
  function evaluateSiteLimits(params) {
    const maxWind = Math.max(1, Number(params.maxWind) || 1);
    const steadyWind = Math.max(0, Number(params.steadyWind) || 0);
    const gustWind = Math.max(steadyWind, Number(params.gustWind) || 0);
    const icing = Boolean(params.icing);
    const altitude = Math.max(0, Number(params.altitude) || 0);
    const airportKm = Math.max(0, Number(params.airportKm) || 0);
    const heliportKm = Math.max(0, Number(params.heliportKm) || 0);
    const nearStructure = Boolean(params.nearStructure);
    const nearMilitary = Boolean(params.nearMilitary);
    const wc = params.weightClass || 'small';
    const mode = params.mode || 'basic';
    const windPct = Math.round((gustWind / maxWind) * 100);

    const blockers = [];
    const cautions = [];
    if (icing) blockers.push('Icing or expected icing conditions present — do not launch.');
    if (gustWind > maxWind) blockers.push(`Gusts (${gustWind} km/h) exceed aircraft rated limit (${maxWind} km/h).`);
    else if (windPct >= 75) cautions.push(`Gusts are at ${windPct}% of rated limit — expect reduced battery endurance.`);

    if (wc === 'micro') {
      if (altitude > 400) cautions.push(`Planned altitude (${altitude} ft AGL) is above Transport Canada's 400 ft recommended ceiling for microdrones.`);
      if (nearMilitary) blockers.push('Within 5.6 km (3 NM) of a military aerodrome — prohibited without DND permission (CAR 900.06 / restricted zones).');
      else if (airportKm < 5.6 || heliportKm < 1.9) cautions.push('Microdrone (< 250 g): 5.6 km/1.9 km Part IX rules do not apply, but CAR 900.06 strictly prohibits endangering manned aviation.');
    } else {
      if (altitude > 400 && !nearStructure) blockers.push(`Planned altitude (${altitude} ft AGL) exceeds the 400 ft (122 m) CAR 901.25 limit without an SFOC.`);
      else if (altitude > 400 && nearStructure) cautions.push('Above 400 ft AGL: ensure aircraft stays ≤ 100 ft (30 m) above the structure and ≤ 200 ft (61 m) horizontally (CAR 901.25).');
      const isBasicOrComplex = (wc === 'small' && mode === 'basic') || mode === 'complex';
      if (airportKm < 5.6) {
        if (isBasicOrComplex) blockers.push(`CAR 901.47: ${mode === 'complex' ? 'Lower-Risk BVLOS' : 'Basic Operations'} prohibited within 5.6 km (3 NM) of a certified airport (${airportKm} km).`);
        else cautions.push(`Within 5.6 km (3 NM) of a certified airport (${airportKm} km) — requires Advanced cert + NAV CANADA Auth / established procedure (CAR 901.71/901.73).`);
      }
      if (heliportKm < 1.9) {
        if (isBasicOrComplex) blockers.push(`CAR 901.47: ${mode === 'complex' ? 'Lower-Risk BVLOS' : 'Basic Operations'} prohibited within 1.9 km (1 NM) of a certified heliport (${heliportKm} km).`);
        else cautions.push(`Within 1.9 km (1 NM) of a certified heliport (${heliportKm} km) — requires Advanced cert + established procedure (CAR 901.73).`);
      }
      if (nearMilitary) blockers.push('CAR 901.47(3): Operating within 5.6 km (3 NM) of a military aerodrome requires written DND permission + SFOC-RPAS.');
    }
    return { windPct, gustWind, maxWind, blockers, cautions };
  }

  // --- Spaced Repetition Scheduler (SM-2 inspired, lightweight) ---
  function computeSpacedRepetitionNext(prev, isCorrect, nowMs) {
    const now = typeof nowMs === 'number' ? nowMs : Date.now();
    const DAY = 86400000;
    const base = prev && typeof prev === 'object' ? prev : { attempts: 0, wrong: 0, streak: 0, dueAt: 0 };
    const attempts = (Number(base.attempts) || 0) + 1;
    if (!isCorrect) {
      return {
        attempts,
        wrong: (Number(base.wrong) || 0) + 1,
        streak: 0,
        dueAt: now // Immediately due for Weak Spots review
      };
    }
    const streak = (Number(base.streak) || 0) + 1;
    const days = streak === 1 ? 1 : streak === 2 ? 3 : streak === 3 ? 7 : streak === 4 ? 14 : 30;
    return {
      attempts,
      wrong: Number(base.wrong) || 0,
      streak,
      dueAt: now + days * DAY
    };
  }

  // --- Pure Offline ISO/IEC 18004 QR Code Generator (Byte Mode, ECL M, V1–V5) ---
  const GF_EXP = new Uint8Array(512);
  const GF_LOG = new Uint8Array(256);
  (function initGf() {
    let x = 1;
    for (let i = 0; i < 255; i += 1) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i += 1) GF_EXP[i] = GF_EXP[i - 255];
  })();

  function gfMul(a, b) {
    return a === 0 || b === 0 ? 0 : GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGeneratorPoly(deg) {
    let poly = [1];
    for (let i = 0; i < deg; i += 1) {
      const next = new Array(poly.length + 1).fill(0);
      for (let j = 0; j < poly.length; j += 1) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], GF_EXP[i]);
      }
      poly = next;
    }
    return poly;
  }

  function rsRemainder(data, ecCount) {
    const gen = rsGeneratorPoly(ecCount);
    const buf = data.slice();
    for (let i = 0; i < ecCount; i += 1) buf.push(0);
    for (let i = 0; i < data.length; i += 1) {
      const factor = buf[i];
      if (factor !== 0) {
        for (let j = 0; j < gen.length; j += 1) {
          buf[i + j] ^= gfMul(gen[j], factor);
        }
      }
    }
    return buf.slice(data.length);
  }

  // ISO/IEC 18004 Table 7 & 9 — Error Correction Level M (15%)
  const QR_VERSIONS_M = [
    null,
    { v: 1, size: 21, totalData: 16, ecPerBlock: 10, blocks: [16], align: [] },
    { v: 2, size: 25, totalData: 28, ecPerBlock: 16, blocks: [28], align: [6, 18] },
    { v: 3, size: 29, totalData: 44, ecPerBlock: 26, blocks: [44], align: [6, 22] },
    { v: 4, size: 33, totalData: 64, ecPerBlock: 18, blocks: [32, 32], align: [6, 26] },
    { v: 5, size: 37, totalData: 86, ecPerBlock: 24, blocks: [43, 43], align: [6, 30] },
    { v: 6, size: 41, totalData: 108, ecPerBlock: 16, blocks: [27, 27, 27, 27], align: [6, 34] }
  ];

  function encodeUtf8Bytes(str) {
    if (typeof TextEncoder !== 'undefined') return Array.from(new TextEncoder().encode(str));
    const bytes = [];
    for (let i = 0; i < str.length; i += 1) {
      const c = str.charCodeAt(i);
      if (c < 128) bytes.push(c);
      else if (c < 2048) bytes.push((c >> 6) | 192, (c & 63) | 128);
      else bytes.push((c >> 12) | 224, ((c >> 6) & 63) | 128, (c & 63) | 128);
    }
    return bytes;
  }

  function makeFormatBits(maskIdx) {
    // ECL M = 0b00, combined with 3-bit mask index
    const data = maskIdx;
    let rem = data << 10;
    const gen = 0x537;
    for (let i = 14; i >= 10; i -= 1) {
      if ((rem >> i) & 1) rem ^= gen << (i - 10);
    }
    return ((data << 10) | rem) ^ 0x5412;
  }

  function generateQrMatrix(text) {
    const bytes = encodeUtf8Bytes(String(text || ''));
    let spec = null;
    for (let v = 1; v < QR_VERSIONS_M.length; v += 1) {
      if (bytes.length + 2 <= QR_VERSIONS_M[v].totalData) {
        spec = QR_VERSIONS_M[v];
        break;
      }
    }
    if (!spec) return null;

    // Build bitstream: Byte mode (0100), 8-bit length, payload, terminator, pad bytes
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i -= 1) bits.push((val >> i) & 1);
    };
    pushBits(0b0100, 4);
    pushBits(bytes.length, 8);
    bytes.forEach((b) => pushBits(b, 8));
    const maxBits = spec.totalData * 8;
    const term = Math.min(4, maxBits - bits.length);
    pushBits(0, term);
    while (bits.length % 8 !== 0) bits.push(0);
    const dataCW = [];
    for (let i = 0; i < bits.length; i += 8) {
      let byte = 0;
      for (let j = 0; j < 8; j += 1) byte = (byte << 1) | bits[i + j];
      dataCW.push(byte);
    }
    const pads = [0xec, 0x11];
    let pIdx = 0;
    while (dataCW.length < spec.totalData) {
      dataCW.push(pads[pIdx % 2]);
      pIdx += 1;
    }

    // Split into RS blocks & interleave
    const dataBlocks = [];
    const ecBlocks = [];
    let offset = 0;
    for (const blkLen of spec.blocks) {
      const slice = dataCW.slice(offset, offset + blkLen);
      offset += blkLen;
      dataBlocks.push(slice);
      ecBlocks.push(rsRemainder(slice, spec.ecPerBlock));
    }
    const stream = [];
    const maxDataLen = Math.max(...dataBlocks.map((b) => b.length));
    for (let i = 0; i < maxDataLen; i += 1) {
      for (const blk of dataBlocks) if (i < blk.length) stream.push(blk[i]);
    }
    for (let i = 0; i < spec.ecPerBlock; i += 1) {
      for (const ec of ecBlocks) if (i < ec.length) stream.push(ec[i]);
    }
    const streamBits = [];
    for (const cw of stream) {
      for (let b = 7; b >= 0; b -= 1) streamBits.push((cw >> b) & 1);
    }

    const n = spec.size;
    const base = Array.from({ length: n }, () => new Array(n).fill(false));
    const isFunc = Array.from({ length: n }, () => new Array(n).fill(false));
    const setFunc = (r, c, val) => {
      if (r < 0 || r >= n || c < 0 || c >= n) return;
      base[r][c] = Boolean(val);
      isFunc[r][c] = true;
    };

    // Finder patterns + separators
    const drawFinder = (tr, tc) => {
      for (let dr = -1; dr <= 7; dr += 1) {
        for (let dc = -1; dc <= 7; dc += 1) {
          const r = tr + dr;
          const c = tc + dc;
          if (r < 0 || r >= n || c < 0 || c >= n) continue;
          const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          const dark = inOuter && (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
          setFunc(r, c, dark);
        }
      }
    };
    drawFinder(0, 0);
    drawFinder(0, n - 7);
    drawFinder(n - 7, 0);

    // Alignment patterns
    if (spec.align.length >= 2) {
      const coords = spec.align;
      for (const ar of coords) {
        for (const ac of coords) {
          if ((ar === 6 && ac === 6) || (ar === 6 && ac === n - 7) || (ar === n - 7 && ac === 6)) continue;
          for (let dr = -2; dr <= 2; dr += 1) {
            for (let dc = -2; dc <= 2; dc += 1) {
              const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
              setFunc(ar + dr, ac + dc, dark);
            }
          }
        }
      }
    }

    // Timing patterns
    for (let i = 8; i < n - 8; i += 1) {
      if (!isFunc[6][i]) setFunc(6, i, i % 2 === 0);
      if (!isFunc[i][6]) setFunc(i, 6, i % 2 === 0);
    }

    // Dark module & reserve format info areas
    setFunc(4 * spec.v + 9, 8, true);
    for (let i = 0; i <= 8; i += 1) {
      if (!isFunc[8][i]) setFunc(8, i, false);
      if (!isFunc[i][8]) setFunc(i, 8, false);
    }
    for (let i = n - 8; i < n; i += 1) {
      if (!isFunc[8][i]) setFunc(8, i, false);
    }
    for (let i = n - 7; i < n; i += 1) {
      if (!isFunc[i][8]) setFunc(i, 8, false);
    }

    // Place data bits in zig-zag columns
    let bitIdx = 0;
    let upward = true;
    for (let col = n - 1; col >= 1; col -= 2) {
      if (col === 6) col -= 1;
      for (let i = 0; i < n; i += 1) {
        const r = upward ? n - 1 - i : i;
        for (let dx = 0; dx < 2; dx += 1) {
          const c = col - dx;
          if (!isFunc[r][c]) {
            base[r][c] = bitIdx < streamBits.length ? streamBits[bitIdx] === 1 : false;
            bitIdx += 1;
          }
        }
      }
      upward = !upward;
    }

    // Mask evaluation
    const maskFn = (m, r, c) => {
      switch (m) {
        case 0: return (r + c) % 2 === 0;
        case 1: return r % 2 === 0;
        case 2: return c % 3 === 0;
        case 3: return (r + c) % 3 === 0;
        case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
        case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
        case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
        case 7: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
        default: return false;
      }
    };

    const writeFormat = (mat, maskIdx) => {
      const fmt = makeFormatBits(maskIdx);
      const b = (i) => ((fmt >> i) & 1) === 1;
      for (let i = 0; i <= 5; i += 1) mat[8][i] = b(14 - i);
      mat[8][7] = b(8);
      mat[8][8] = b(7);
      mat[7][8] = b(6);
      for (let i = 0; i <= 5; i += 1) mat[5 - i][8] = b(5 - i);
      for (let i = 0; i <= 6; i += 1) mat[n - 1 - i][8] = b(14 - i);
      for (let i = 0; i <= 7; i += 1) mat[8][n - 8 + i] = b(7 - i);
    };

    const calcPenalty = (mat) => {
      let score = 0;
      for (let r = 0; r < n; r += 1) {
        let run = 1;
        for (let c = 1; c < n; c += 1) {
          if (mat[r][c] === mat[r][c - 1]) {
            run += 1;
            if (run === 5) score += 3;
            else if (run > 5) score += 1;
          } else run = 1;
        }
      }
      for (let c = 0; c < n; c += 1) {
        let run = 1;
        for (let r = 1; r < n; r += 1) {
          if (mat[r][c] === mat[r - 1][c]) {
            run += 1;
            if (run === 5) score += 3;
            else if (run > 5) score += 1;
          } else run = 1;
        }
      }
      for (let r = 0; r < n - 1; r += 1) {
        for (let c = 0; c < n - 1; c += 1) {
          const v = mat[r][c];
          if (mat[r][c + 1] === v && mat[r + 1][c] === v && mat[r + 1][c + 1] === v) score += 3;
        }
      }
      let dark = 0;
      for (let r = 0; r < n; r += 1) for (let c = 0; c < n; c += 1) if (mat[r][c]) dark += 1;
      const pct = (dark * 100) / (n * n);
      score += Math.floor(Math.abs(pct - 50) / 5) * 10;
      return score;
    };

    let bestMat = null;
    let bestScore = Infinity;
    for (let m = 0; m < 8; m += 1) {
      const mat = base.map((row, r) => row.map((val, c) => (isFunc[r][c] ? val : val !== maskFn(m, r, c))));
      writeFormat(mat, m);
      const p = calcPenalty(mat);
      if (p < bestScore) {
        bestScore = p;
        bestMat = mat;
      }
    }
    return bestMat;
  }

  function generateQrSvg(text, sizePx) {
    const mat = generateQrMatrix(text);
    if (!mat) return '';
    const n = mat.length;
    const border = 4;
    const vb = n + border * 2;
    const px = sizePx || 168;
    const parts = [];
    for (let r = 0; r < n; r += 1) {
      for (let c = 0; c < n; c += 1) {
        if (mat[r][c]) parts.push(`M${c + border},${r + border}h1v1h-1z`);
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vb} ${vb}" width="${px}" height="${px}" role="img" aria-label="QR code for ${escapeHtml(text)}" shape-rendering="crispEdges"><rect width="${vb}" height="${vb}" fill="#ffffff" rx="2"/><path d="${parts.join('')}" fill="#0f172a"/></svg>`;
  }

  // --- Logbook Analytics & CAR 901.48 Retention ---
  function computeLogAnalytics(flightLogs, maintenanceLogs, nowDate) {
    const now = nowDate instanceof Date ? nowDate : new Date();
    const todayUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
    const logs = Array.isArray(flightLogs) ? flightLogs : [];
    const maints = Array.isArray(maintenanceLogs) ? maintenanceLogs : [];

    let totalMinutes = 0;
    let last90Flights = 0;
    let last90Minutes = 0;
    let flightActive12m = 0;
    let flightArchived = 0;
    const byModeMap = {};

    // Prepare last 6 calendar months (oldest -> newest)
    const months = [];
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthIndex = {};
    for (let i = 5; i >= 0; i -= 1) {
      const d = new Date(Date.UTC(now.getFullYear(), now.getMonth() - i, 1));
      const key = `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`;
      const bucket = { key, label: monthNames[d.getUTCMonth()], minutes: 0, flights: 0 };
      monthIndex[key] = bucket;
      months.push(bucket);
    }

    const parseDayMs = (str) => {
      if (!str || !/^\d{4}-\d{2}-\d{2}/.test(String(str))) return NaN;
      const [y, m, d] = String(str).slice(0, 10).split('-').map(Number);
      return Date.UTC(y, m - 1, d);
    };

    const ms90 = 90 * 86400000;
    const ms365 = 365 * 86400000;
    const ms730 = 730 * 86400000;

    logs.forEach((l) => {
      const dur = Math.max(0, Number(l && l.duration) || 0);
      totalMinutes += dur;
      const modeKey = (l && l.mode) || 'basic';
      if (!byModeMap[modeKey]) byModeMap[modeKey] = { mode: modeKey, minutes: 0, flights: 0 };
      byModeMap[modeKey].minutes += dur;
      byModeMap[modeKey].flights += 1;

      const dayMs = parseDayMs(l && l.date);
      if (!Number.isNaN(dayMs)) {
        const age = todayUtc - dayMs;
        if (age >= -86400000 && age <= ms90) {
          last90Flights += 1;
          last90Minutes += dur;
        }
        if (age <= ms365) flightActive12m += 1;
        else flightArchived += 1;
        const mKey = String(l.date).slice(0, 7);
        if (monthIndex[mKey]) {
          monthIndex[mKey].minutes += dur;
          monthIndex[mKey].flights += 1;
        }
      } else {
        flightActive12m += 1;
      }
    });

    let maintActive24m = 0;
    let maintArchived = 0;
    maints.forEach((m) => {
      const dayMs = parseDayMs(m && m.date);
      if (Number.isNaN(dayMs) || todayUtc - dayMs <= ms730) maintActive24m += 1;
      else maintArchived += 1;
    });

    const byMode = Object.values(byModeMap).sort((a, b) => b.minutes - a.minutes);
    return {
      totalFlights: logs.length,
      totalMinutes,
      last90Flights,
      last90Minutes,
      monthly: months,
      byMode,
      retention: { flightActive12m, flightArchived, maintActive24m, maintArchived }
    };
  }

  const api = {
    escapeHtml,
    sanitizeId,
    csvSafe,
    decodeMetar,
    calcSunTimes,
    calcDensityAltitude,
    getBufferMeters,
    evaluateSiteLimits,
    computeSpacedRepetitionNext,
    computeLogAnalytics,
    generateQrMatrix,
    generateQrSvg
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.RPASCore = api;
})(typeof window !== 'undefined' ? window : globalThis);
