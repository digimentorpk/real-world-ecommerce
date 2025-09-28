const express = require('express');
const UserController = require('./userController');
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'E-commerce API v0.1.0' });
});

app.post('/api/users/register', UserController.register);
app.post('/api/users/login', UserController.login);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
