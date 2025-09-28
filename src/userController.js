const User = require('./user');

class UserController {
  static async register(req, res) {
    try {
      const user = User.create(req.body);
      res.status(201).json(user.toJSON());
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
  
  static async login(req, res) {
    // TODO: Implement login logic
    res.json({ message: 'Login endpoint' });
  }
}

module.exports = UserController;
