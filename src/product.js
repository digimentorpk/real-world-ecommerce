class Product {
  constructor(name, price, description, category) {
    this.id = Date.now() + Math.random();
    this.name = name;
    this.price = price;
    this.description = description;
    this.category = category;
    this.createdAt = new Date();
  }
  
  static create(productData) {
    return new Product(
      productData.name,
      productData.price,
      productData.description,
      productData.category
    );
  }
  
  updatePrice(newPrice) {
    if (newPrice <= 0) {
      throw new Error('Price must be positive');
    }
    this.price = newPrice;
  }
}
