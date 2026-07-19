const path = require('path');

/* Builds a file:// URL for a helper, exactly how it's opened in real use —
   no server involved. `hash` is the part after '#', already encoded. */
function helperUrl(filename, hash) {
  const abs = path.resolve(__dirname, '..', 'helpers', filename);
  const url = 'file://' + abs;
  return hash ? url + '#' + hash : url;
}

module.exports = { helperUrl };
