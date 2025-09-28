const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.json({ message: 'E-commerce API v0.1.0' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
