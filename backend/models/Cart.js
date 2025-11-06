import db from '../config/database.js';

export function addToCart(productId, qty) {
  return new Promise((resolve, reject) => {
    // Check if product already exists in cart
    db.get("SELECT id, quantity FROM cart WHERE productId = ?", [productId], (err, row) => {
      if (err) {
        reject(err);
      } else if (row) {
        // Update existing quantity
        const newQty = row.quantity + qty;
        db.run("UPDATE cart SET quantity = ? WHERE id = ?", [newQty, row.id], function(err) {
          if (err) {
            reject(err);
          } else {
            resolve({ id: row.id, updated: true });
          }
        });
      } else {
        // Insert new item
        db.run("INSERT INTO cart (productId, quantity) VALUES (?, ?)", [productId, qty], function(err) {
          if (err) {
            reject(err);
          } else {
            resolve({ id: this.lastID });
          }
        });
      }
    });
  });
}

export function removeFromCart(id) {
  return new Promise((resolve, reject) => {
    db.run("DELETE FROM cart WHERE id = ?", id, function(err) {
      if (err) {
        reject(err);
      } else {
        resolve({ deleted: this.changes });
      }
    });
  });
}

export function getCart() {
  return new Promise((resolve, reject) => {
    const query = `
      SELECT c.id, p.name, p.price, c.quantity, (p.price * c.quantity) as total
      FROM cart c
      JOIN products p ON c.productId = p.id
    `;
    db.all(query, [], (err, rows) => {
      if (err) {
        reject(err);
      } else {
        const total = rows.reduce((sum, item) => sum + item.total, 0);
        resolve({ items: rows, total });
      }
    });
  });
}

export function checkoutCart() {
  return new Promise((resolve, reject) => {
    getCart().then(cart => {
      const total = cart.total;
      const receipt = {
        total,
        timestamp: new Date().toISOString(),
        items: cart.items
      };
      // Clear cart
      db.run("DELETE FROM cart", [], (err) => {
        if (err) {
          reject(err);
        } else {
          resolve(receipt);
        }
      });
    }).catch(reject);
  });
}