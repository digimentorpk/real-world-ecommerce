const Product = require('./product');

class ProductController {
  static products = [];
  
  static async create(req, res) {
    try {
      const product = Product.create(req.body);
      ProductController.products.push(product);
      res.status(201).json(product);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
  
  static async list(req, res) {
    res.json(ProductController.products);
  }
  
  static async getById(req, res) {
    const product = ProductController.products.find(p => p.id == req.params.id);
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
  }
}

module.exports = ProductController;
