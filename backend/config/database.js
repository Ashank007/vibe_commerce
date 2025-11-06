import sqlite3 from 'sqlite3';

sqlite3.verbose();

const db = new sqlite3.Database('./cart.db', (err) => {
  if (err) {
    console.error(err.message);
  }
  console.log('Connected to the SQLite database.');
});

// Create tables
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    price REAL NOT NULL
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS cart (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    productId INTEGER NOT NULL,
    quantity INTEGER NOT NULL,
    FOREIGN KEY (productId) REFERENCES products(id)
  )`);

  // Insert mock products if not exist
  db.get("SELECT COUNT(*) as count FROM products", (err, row) => {
    if (row.count === 0) {
      const products = [
        { name: 'Wireless Bluetooth Headphones', price: 79.99 },
        { name: 'Smart Fitness Watch', price: 199.99 },
        { name: 'Portable Power Bank', price: 29.99 },
        { name: 'Gaming Mechanical Keyboard', price: 149.99 },
        { name: '4K Webcam for Streaming', price: 89.99 }
      ];
      const stmt = db.prepare("INSERT INTO products (name, price) VALUES (?, ?)");
      products.forEach(product => {
        stmt.run(product.name, product.price);
      });
      stmt.finalize();
    }
  });
});

export default db;