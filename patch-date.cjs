// Aggressive patch: force all Date formatting to English
const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function pad2(n) { return n.toString().padStart(2, '0'); }

function toEnglishDate(d, utc) {
  const get = utc ? 'getUTC' : 'get';
  const day = days[d[get + 'Day']()];
  const month = months[d[get + 'Month']()];
  const date = pad2(d[get + 'Date']());
  const year = d[get + 'FullYear']();
  const h = pad2(d[get + 'Hours']());
  const m = pad2(d[get + 'Minutes']());
  const s = pad2(d[get + 'Seconds']());
  return `${day}, ${date} ${month} ${year} ${h}:${m}:${s} GMT${utc ? '' : '+0000 (Coordinated Universal Time)'}`;
}

Date.prototype.toUTCString = function () { return toEnglishDate(this, true); };
Date.prototype.toString = function () { return toEnglishDate(this, false); };
Date.prototype.toDateString = function () { return toEnglishDate(this, false).split(' ').slice(0, 4).join(' '); };
Date.prototype.toTimeString = function () { return toEnglishDate(this, false).split(' ').slice(4).join(' '); };
