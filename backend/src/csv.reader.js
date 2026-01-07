const fs = require('fs');
const readline = require('readline');

async function readCSVStream(filePath, onRow) {
  const rl = readline.createInterface({
    input: fs.createReadStream(filePath),
    crlfDelay: Infinity
  });

  let header = true;
  for await (const line of rl) {
    if (header) { header = false; continue; }
    const p = line.split(';');
    if (p.length === 5) onRow({ remittanceNo: p[0] });
  }
}

module.exports = { readCSVStream };