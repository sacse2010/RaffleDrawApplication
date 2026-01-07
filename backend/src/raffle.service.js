const { readCSVStream } = require('./csv.reader');

async function drawWinner(filePath) {
  let winner = null;
  let count = 0;

  await readCSVStream(filePath, (row) => {
    count++;
    if (Math.floor(Math.random() * count) === 0) {
      winner = row.remittanceNo;
    }
  });

  return { winner, totalEntries: count };
}

module.exports = { drawWinner };