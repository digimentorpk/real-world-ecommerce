const express = require('express');
const UserController = require('./userController');
const ProductController = require('./productController');
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'E-commerce API v0.1.0' });
});

// User routes
app.post('/api/users/register', UserController.register);
app.post('/api/users/login', UserController.login);

// Product routes
app.post('/api/products', ProductController.create);
app.get('/api/products', ProductController.list);
app.get('/api/products/:id', ProductController.getById);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
