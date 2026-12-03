# 🍽️ Saffron & Soul

**A Full-Stack MERN Restaurant Website**

Saffron & Soul is a responsive restaurant web application built using the MERN stack. It allows customers to explore food items, create accounts, place orders, and track their orders. It also provides an admin dashboard to manage customer orders and update order statuses.

## 🌐 Live Demo

- **Frontend:** https://saffron-and-soul-64k5-phi.vercel.app/
- **Backend:** https://saffron-and-soul.vercel.app

## ✨ Features

### Customer Features
- User registration and login
- Secure authentication using JWT
- Browse food items and categories
- Search and filter menu items
- Add food items to cart
- Select item quantities
- Place food orders
- View personal order history
- Track order status

### Admin Features
- Secure admin authentication
- Admin dashboard
- View customer orders
- View customer details
- Update order statuses
- Manage order progress

## 🛠️ Tech Stack

**Frontend**
- React.js
- Vite
- React Router
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

**Deployment & Tools**
- Git and GitHub
- Vercel
- VS Code
- MongoDB Atlas

## 📁 Project Structure

```text
Saffron-and-Soul/
│
├── Backend/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── index.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── Pages/
│   │   ├── App.jsx
│   │   └── App.css
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/krbarun52/Saffron-and-Soul.git
cd Saffron-and-Soul
```

### 2. Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file inside the Backend folder:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
NODE_ENV=development
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_BACKEND_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed in the terminal, usually `http://localhost:5173`.

## 🔐 Authentication & Security

- Passwords are hashed using bcryptjs.
- JWT is used for user authentication.
- Protected routes restrict unauthorized access.
- Admin-only routes restrict administrative operations.
- Environment variables are used for sensitive configuration.

## 📡 Main API Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/menu` | Get all menu items |
| GET | `/api/orders` | Get logged-in user's orders |
| POST | `/api/orders` | Place an order |
| GET | `/api/admin/orders` | View all orders (Admin) |
| PATCH | `/api/admin/orders/:id/status` | Update order status (Admin) |

## 🚀 Deployment

- Frontend deployed on Vercel.
- Backend deployed on Vercel.
- Database hosted on MongoDB Atlas.

## 👨‍💻 Author

**Barun Kumar Shaw**

B.Tech – Computer Science and Information Technology

GitHub: [krbarun52](https://github.com/krbarun52)

---

⭐ If you like this project, consider giving the repository a star!