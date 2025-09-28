class User {
  constructor(name, email, password) {
    this.name = name;
    this.email = email;
    this.password = password;
    this.id = Date.now();
  }
  
  static create(userData) {
    return new User(userData.name, userData.email, userData.password);
  }
  
  toJSON() {
    return {
      id: this.id,
      name: this.name,
      email: this.email
    };
  }
}
