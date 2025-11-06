import axios from 'axios';

export async function getAllProducts() {
  try {
    const response = await axios.get('https://fakestoreapi.com/products?limit=10');
    return response.data.map(product => ({
      id: product.id,
      name: product.title,
      price: product.price
    }));
  } catch (error) {
    // Fallback to local DB
    return new Promise((resolve, reject) => {
      import('../config/database.js').then(({ default: db }) => {
        db.all("SELECT * FROM products", [], (err, rows) => {
          if (err) {
            reject(err);
          } else {
            resolve(rows);
          }
        });
      });
    });
  }
}