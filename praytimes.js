// Prayer time calculator (astronomical method, based on the PrayTimes.org algorithm).
// Works fully offline. Returns real Date objects, so the phone's own time zone
// and daylight saving time are handled automatically.

(function (root) {
  const dtr = d => (d * Math.PI) / 180;
  const rtd = r => (r * 180) / Math.PI;
  const sin = d => Math.sin(dtr(d));
  const cos = d => Math.cos(dtr(d));
  const tan = d => Math.tan(dtr(d));
  const asin = x => rtd(Math.asin(x));
  const acos = x => rtd(Math.acos(x));
  const atan2 = (y, x) => rtd(Math.atan2(y, x));
  const acot = x => rtd(Math.atan(1 / x));
  const fix = (a, b) => { a = a - b * Math.floor(a / b); return a < 0 ? a + b : a; };

  // Calculation methods (twilight angles in degrees, or minutes after Maghrib for Isha)
  const METHODS = {
    ISNA:    { name: 'ISNA (North America)',        fajr: 15,   isha: 15 },
    MWL:     { name: 'Muslim World League',         fajr: 18,   isha: 17 },
    Egypt:   { name: 'Egyptian General Authority',  fajr: 19.5, isha: 17.5 },
    Makkah:  { name: 'Umm al-Qura (Makkah)',        fajr: 18.5, ishaMin: 90 },
    Karachi: { name: 'University of Karachi',       fajr: 18,   isha: 18 },
  };

  function julian(y, m, d) {
    if (m <= 2) { y -= 1; m += 12; }
    const A = Math.floor(y / 100);
    const B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
  }

  function sunPos(jd) {
    const D = jd - 2451545.0;
    const g = fix(357.529 + 0.98560028 * D, 360);
    const q = fix(280.459 + 0.98564736 * D, 360);
    const L = fix(q + 1.915 * sin(g) + 0.020 * sin(2 * g), 360);
    const e = 23.439 - 0.00000036 * D;
    const RA = fix(atan2(cos(e) * sin(L), cos(L)) / 15, 24);
    return { decl: asin(sin(e) * sin(L)), eqt: q / 15 - RA };
  }

  /**
   * @param {number} y year, m month (1-12), d day
   * @param {object} o { lat, lng, method, asrFactor (1 standard, 2 Hanafi), adjust: {fajr:0,...} }
   * @returns {object} { fajr, sunrise, dhuhr, asr, maghrib, isha } as Date objects (or null)
   */
  function getTimes(y, m, d, o) {
    const { lat, lng } = o;
    const method = METHODS[o.method] || METHODS.ISNA;
    const asrFactor = o.asrFactor || 1;
    const jd = julian(y, m, d) - lng / (15 * 24);

    const midDay = t => fix(12 - sunPos(jd + t).eqt, 24);
    const angleTime = (angle, t, ccw) => {
      const decl = sunPos(jd + t).decl;
      const noon = midDay(t);
      const v = (-sin(angle) - sin(decl) * sin(lat)) / (cos(decl) * cos(lat));
      const h = acos(v) / 15;
      return noon + (ccw ? -h : h);
    };
    const asrTime = (factor, t) => {
      const decl = sunPos(jd + t).decl;
      return angleTime(-acot(factor + tan(Math.abs(lat - decl))), t);
    };

    let t = { fajr: 5, sunrise: 6, dhuhr: 12, asr: 13, maghrib: 18, isha: 18 };
    for (let i = 0; i < 2; i++) {
      const p = {};
      for (const k in t) p[k] = (isNaN(t[k]) ? 12 : t[k]) / 24;
      const n = {
        fajr: angleTime(method.fajr, p.fajr, true),
        sunrise: angleTime(0.833, p.sunrise, true),
        dhuhr: midDay(p.dhuhr),
        asr: asrTime(asrFactor, p.asr),
        maghrib: angleTime(0.833, p.maghrib),
      };
      n.isha = method.ishaMin ? n.maghrib + method.ishaMin / 60 : angleTime(method.isha, p.isha);
      t = n;
    }

    const base = Date.UTC(y, m - 1, d);
    const adj = o.adjust || {};
    const out = {};
    for (const k in t) {
      if (isNaN(t[k])) { out[k] = null; continue; }
      const utcHours = t[k] - lng / 15 + (Number(adj[k]) || 0) / 60;
      const ms = base + utcHours * 3600000;
      // Rounding: "safe" (like the Athan app) rounds prayers UP so you never pray early,
      // and sunrise DOWN so you never think Fajr lasts longer than it does. "nearest" rounds normally.
      const r = o.rounding === 'nearest' ? Math.round : (k === 'sunrise' ? Math.floor : Math.ceil);
      out[k] = new Date(r(ms / 60000) * 60000);
    }
    return out;
  }

  const api = { getTimes, METHODS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.PrayTimes = api;
})(this);
