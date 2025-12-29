const express = require('express');
const app = express();

app.use(express.static('public'));

app.get('/', (req, res) => {
  res.send('Ticket Bot Web Panel Running');
});

app.listen(3000, () => {
  console.log('🌐 Web panel running on port 3000');
})