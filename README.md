# ABC Online Shopping System

A fully production-ready, full-stack e-commerce web application built with **Node.js (Express)**, **MySQL**, and **TailwindCSS**. This project strictly adheres to HCI principles and Nielsen Heuristics, providing a seamless and highly responsive user experience.

---

## 🌟 Features

- **Robust Authentication**: Secure user registration and login utilizing `bcrypt` password hashing.
- **Dynamic Product Catalog**: Fetch products from the MySQL database, filter by category, and search in real-time.
- **Advanced State Management**: Client-side shopping cart utilizing `localStorage` to persist data across sessions.
- **Transaction Safety**: Checkout process using MySQL transactions to ensure stock is updated and orders are recorded simultaneously.
- **Modern UI/UX**: Built with TailwindCSS for a responsive, mobile-first design featuring toast notifications, loaders, and hover animations.
- **Secure Configuration**: Environment variables loaded via a `.env` file to protect database credentials.

---

## ⚙️ Tech Stack

- **Frontend**: HTML5, TailwindCSS (CDN), Vanilla JavaScript (ES6+), Fetch API.
- **Backend**: Node.js, Express.js.
- **Database**: MySQL (using `mysql2` pool connection).
- **Other Tools**: `dotenv` (Environment config), `bcrypt` (Hashing), `cors` (Cross-Origin Resource Sharing).

---

## 📂 Folder Structure

```
/project
├── backend/
│   ├── config/
│   │   └── db.js            # MySQL Connection Pool
│   ├── controllers/         # Business logic functions
│   ├── routes/              # Express API endpoints
│   ├── package.json         # Node dependencies
│   └── server.js            # Express Entry Point
├── frontend/
│   ├── index.html           # Hero & Trending Items
│   ├── product.html         # Catalog & Filters
│   ├── product-detail.html  # Single item view
│   ├── cart.html            # Cart management
│   ├── checkout.html        # Order submission
│   ├── login.html           # Authentication
│   ├── register.html        # Authentication
│   ├── script.js            # Frontend logic & API calls
│   └── style.css            # Base styles & animations
├── database/
│   ├── schema.sql           # CREATE TABLE statements
│   ├── seed.sql             # INSERT sample data
│   └── advanced_queries.sql # Complex SQL analytics
├── .env                     # Secret Configuration
└── README.md                # Documentation
```

---

## 🚀 Installation & Setup Steps

### 1. Environment Setup (.env explanation)
In the root directory, open the `.env` file. This file securely stores the variables our backend needs so we don't hardcode passwords into the source code.
Ensure your MySQL credentials match your local machine setup:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password_here
DB_NAME=ABC_OnlineShop
DB_PORT=3306
PORT=5000
```

### 2. Database Setup
1. Open your preferred MySQL client (e.g., MySQL Workbench, XAMPP).
2. Execute the entire `database/schema.sql` script to build the tables and relationships.
3. Execute the `database/seed.sql` script to populate the store with dummy products and users.

### 3. Backend Setup
1. Open a terminal and navigate to the backend folder: `cd backend`
2. Install the necessary Node packages: `npm install`
3. Start the Express server: `npm start` (or `npm run dev` for auto-reloading).
*The server will spin up on http://localhost:5000 and connect to MySQL.*

### 4. Frontend Setup
Simply open `frontend/index.html` in your web browser. The JavaScript uses the Fetch API to talk to the Node backend running on port 5000.

---

## 🔗 API Documentation

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate an existing user |
| GET | `/api/products` | Retrieve all products (supports `?category=` & `?search=`) |
| GET | `/api/products/:id` | Retrieve a single product by ID |
| POST | `/api/orders` | Submit a new checkout order |
| GET | `/api/stats/top-products` | Analytical query for top 5 selling products |

---

## 🧪 Demo Preparation & Viva Questions

### Explanation of DB Connection
The backend uses the `mysql2` package to establish a **Connection Pool**. Rather than opening and closing a single connection for every user request, a pool keeps a set of connections open and reuses them. This is configured in `backend/config/db.js` using secrets loaded securely from the `.env` file via the `dotenv` package.

### How Frontend Communicates with Backend
We utilize the modern JavaScript `fetch()` API. For instance, when a user clicks "Shop Now", `script.js` fires an asynchronous `GET` request to `http://localhost:5000/api/products`. The Express router catches this, the controller queries MySQL, and the JSON result is sent back to the frontend to dynamically manipulate the DOM.

### How Orders Flow in the System
1. **Frontend**: User adds items to the `localStorage` cart.
2. **Checkout**: User clicks confirm; the frontend sends an array of items and the `user_id` via `POST /api/orders`.
3. **Backend Transaction**: Node.js initiates a MySQL Transaction (`BEGIN`). It inserts the main Order, loops through to insert Order Items, decreases product stock, and inserts Payment.
4. **Commit/Rollback**: If everything succeeds, it `COMMIT`s the changes to the DB. If stock is insufficient or an error occurs, it `ROLLBACK`s to ensure data integrity.

### 5 Viva Questions with Answers

**Q1. Why did you use a `.env` file instead of putting the database password directly in the code?**
*Answer:* Security. Hardcoding sensitive credentials into source code is dangerous, especially when pushing to version control like GitHub. A `.env` file keeps secrets local and out of the public repository.

**Q2. How did you ensure data integrity when placing an order?**
*Answer:* By utilizing Database Transactions in my Express controller (`connection.beginTransaction()`). This guarantees that inserting the order, updating the stock, and saving the payment either all succeed together or fail together, preventing partial data writes.

**Q3. How does the frontend "remember" what is in the cart if the user refreshes the page?**
*Answer:* I used the browser's `localStorage` API. Whenever an item is added or removed, the JavaScript stringifies the cart array and saves it. On page load, `script.js` parses this data back into memory to maintain the cart state.

**Q4. Explain how your application follows Nielsen's "Visibility of System Status" heuristic.**
*Answer:* Whenever an API call is made (like loading products), a spinning CSS loader is displayed. Furthermore, whenever a user performs an action (like adding to cart, logging in, or encountering an error), an animated "Toast Notification" appears immediately to provide feedback.

**Q5. What does the `bcrypt` library do in your authentication route?**
*Answer:* `bcrypt` takes the plain-text password from the user during registration, generates a random "salt," and mathematically hashes it. We store this hash in the database, meaning even if the database is compromised, the actual passwords remain unreadable.
