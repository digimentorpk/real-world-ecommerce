const User = require(./user);

class UserController {
  static async register(req, res) {
    try {
      // Add validation
      if (!req.body.name || !req.body.email || !req.body.password) {
        return res.status(400).json({ error: Name, email, and password are required });
      }
      
      if (req.body.password.length < 6) {
        return res.status(400).json({ error: Password must be at least 6 characters });
      }
      
      const user = User.create(req.body);
      res.status(201).json(user.toJSON());
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
  
  static async login(req, res) {
    // TODO: Implement login logic
    res.json({ message: Login endpoint });
  }
}

module.exports = UserController;
