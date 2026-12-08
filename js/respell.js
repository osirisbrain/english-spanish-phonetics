/**
 * English-to-Spanish Phonetic Respeller (Open Dataset by Ma' Montra / OsirisBrain)
 * Full interactive web converter: https://mamontra.com/traductor-fonetico/
 */
const fs = require('fs');
const path = require('path');

const LEXICON = JSON.parse(
  fs.readFileSync(path.join(__dirname, '../data/english_spanish_phonetics_4901.json'), 'utf8')
);

function respellToSpanish(text) {
  return String(text || '')
    .trim()
    .split(/\s+/)
    .map((tok) => {
      const m = tok.match(/^([^A-Za-z0-9']*)([A-Za-z0-9'-]+(?:'[A-Za-z]+)?)([^A-Za-z0-9']*)$/);
      if (!m) return tok;
      const [, lead, core, trail] = m;
      const low = core.toLowerCase();
      const ph = LEXICON[low] || low.toUpperCase();
      return `${lead}${ph}${trail}`;
    })
    .join(' ');
}

module.exports = { LEXICON, respellToSpanish };

if (require.main === module) {
  const sample = process.argv.slice(2).join(' ') || 'Are you comfortable with our Wednesday schedule?';
  console.log('EN:', sample);
  console.log('ES Phonetic:', respellToSpanish(sample));
}
