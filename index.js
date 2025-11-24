const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

let users = [];

app.post('/register', (req, res) => {
  const { nome, cognome, agenzia, email, password } = req.body;
  if (users.find(u => u.email === email)) {
    return res.status(400).json({ message: 'Email già registrata' });
  }
  users.push({ nome, cognome, agenzia, email, password, trackerData: {} });
  res.json({ message: 'Registrazione avvenuta con successo' });
});

app.post('/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) {
    return res.status(400).json({ message: 'Email o password non corretti' });
  }
  res.json({ message: 'Accesso effettuato', user });
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
