const express = require('express');
const cors = require('cors');
const { drawWinner } = require('./raffle.service');

const app = express();

app.use(cors()); // 👈 REQUIRED
app.use(express.json());

app.post('/draw', async (req, res) => {
  try {
    const result = await drawWinner('./uploads/data.csv');
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(3001, () => {
  console.log('Backend running on http://localhost:3001');
});
