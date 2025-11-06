# Vibe Commerce

A modern, full-stack e-commerce application built with React and Node.js, featuring a sleek UI and robust backend for seamless shopping experiences.

## 🚀 Features

- **Product Catalog**: Browse a curated selection of products
- **Shopping Cart**: Add, remove, and manage items in your cart with persistent storage
- **Secure Checkout**: Complete purchases with user details and receipt generation
- **Responsive Design**: Optimized for desktop and mobile devices
- **Real-time Updates**: Instant cart updates without page refreshes
- **Persistent Storage**: Local SQLite database for cart and product data

## 🛠 Tech Stack

### Frontend
- **React** - UI library for building interactive interfaces
- **Axios** - HTTP client for API requests
- **Tailwind CSS** - Utility-first CSS framework for styling
- **React Router** (planned) - Client-side routing

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **SQLite3** - Lightweight database for data persistence
- **CORS** - Cross-origin resource sharing middleware

### Database
- **SQLite** - File-based database for development and small-scale production

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v16 or higher)
- **npm** or **yarn** package manager
- **Git** for version control

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/vibe-commerce.git
   cd vibe-commerce
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Initialize the database**

   The database will be automatically created when you start the backend server. The SQLite file `cart.db` will be created in the backend directory.

## 🚀 Usage

### Development

1. **Start the backend server**
   ```bash
   cd backend
   npm run dev
   ```
   The server will start on `http://localhost:5000`

2. **Start the frontend application**
   ```bash
   cd frontend
   npm start
   ```
   The app will open in your browser at `http://localhost:3000`

### Production Build

1. **Build the frontend**
   ```bash
   cd frontend
   npm run build
   ```

2. **Start the backend in production mode**
   ```bash
   cd backend
   npm start
   ```

## 📡 API Endpoints

### Products
- `GET /api/products` - Retrieve all products

### Cart
- `GET /api/cart` - Get current cart items
- `POST /api/cart` - Add item to cart (body: `{ productId, qty }`)
- `DELETE /api/cart/:id` - Remove item from cart
- `POST /api/cart/checkout` - Process checkout (body: `{ cartItems, name, email }`)

## 🗄 Database Schema

### Products Table
```sql
CREATE TABLE products (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  price REAL NOT NULL
);
```

### Cart Table
```sql
CREATE TABLE cart (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  productId INTEGER NOT NULL,
  quantity INTEGER NOT NULL,
  FOREIGN KEY (productId) REFERENCES products(id)
);
```

## 🌐 Deployment

### Backend Deployment
1. Choose a cloud platform (Heroku, Railway, Render, etc.)
2. Set environment variables in your deployment platform
3. Deploy the backend code
4. Update the frontend API calls to use the deployed backend URL

### Frontend Deployment
1. Build the production bundle: `npm run build`
2. Deploy to a static hosting service (Netlify, Vercel, GitHub Pages)
3. Configure the API base URL for production





## 📸 Screenshots

### Homepage
![Homepage](screenshots/homepage.png)

### Checkout Process
![Checkout](screenshots/checkout.png)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature/your-feature-name`
5. Open a Pull Request

### Development Guidelines
- Follow the existing code style and conventions
- Write clear, concise commit messages
- Add tests for new features
- Update documentation as needed

## 📄 License

This project is licensed under the MIT License 

## 🙏 Acknowledgments

- Icons and UI inspiration from various design resources
- Built with modern web technologies for optimal performance

**Happy Shopping! 🛍️**