# Online Product Store

A full-stack MERN (MongoDB, Express.js, React, Node.js) application for managing products with user authentication and a modern, responsive interface.

## 🚀 Features

- **User Authentication**: Secure login and registration system with JWT tokens
- **Product Management**: Create, read, update, and delete products
- **Responsive Design**: Modern UI built with Chakra UI
- **Real-time Updates**: Dynamic product catalog with instant updates
- **Secure Backend**: Protected routes with authentication middleware
- **MongoDB Integration**: Robust data storage and retrieval

## 🛠️ Tech Stack

### Frontend
- **React 19** - Modern JavaScript library for building user interfaces
- **Vite** - Fast build tool and development server
- **Chakra UI** - Simple, modular, and accessible component library
- **React Router DOM** - Declarative routing for React
- **Zustand** - Small, fast, and scalable state management
- **Framer Motion** - Production-ready motion library for React

### Backend
- **Node.js** - JavaScript runtime environment
- **Express.js** - Fast, unopinionated web framework
- **MongoDB** - NoSQL database for modern applications
- **Mongoose** - Elegant MongoDB object modeling
- **JWT** - JSON Web Tokens for secure authentication
- **bcryptjs** - Password hashing library

## 📁 Project Structure

```
mern1Copy/
├── backend/
│   ├── config/
│   │   └── db.js                 # Database configuration
│   ├── controllers/
│   │   ├── product.controller.js # Product CRUD operations
│   │   └── user.controller.js    # User authentication logic
│   ├── middleware/
│   │   └── auth.middleware.js    # JWT authentication middleware
│   ├── models/
│   │   ├── product.model.js      # Product data model
│   │   └── user.model.js         # User data model
│   ├── routes/
│   │   └── auth.routes.js        # Authentication routes
│   └── server.js                 # Express server setup
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx        # Navigation component
│   │   │   └── ProductCard.jsx   # Product display component
│   │   ├── pages/
│   │   │   ├── CreatePage.jsx    # Add new products
│   │   │   ├── HomePage.jsx      # Product catalog
│   │   │   ├── Login.jsx         # User login
│   │   │   └── Register.jsx      # User registration
│   │   ├── store/
│   │   │   └── product.js        # Product state management
│   │   ├── App.jsx               # Main app component
│   │   └── main.jsx              # App entry point
│   ├── public/
│   └── package.json
└── package.json                  # Root package configuration
```

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:
- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **MongoDB** (local installation or MongoDB Atlas)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/SammyBoy-09/Online_Product_Store.git
   cd Online_Product_Store
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   PORT=5000
   ```

4. **Build the application**
   ```bash
   npm run build
   ```

5. **Start the production server**
   ```bash
   npm start
   ```

   The application will be available at `http://localhost:5000`

### Development Mode

For development with hot reloading:

1. **Start the backend server**
   ```bash
   npm run dev
   ```

2. **In a separate terminal, start the frontend**
   ```bash
   cd frontend
   npm run dev
   ```

   - Backend: `http://localhost:5000`
   - Frontend: `http://localhost:5173`

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Products
- `GET /api/products` - Get all products
- `POST /api/products` - Create a new product (authenticated)
- `PUT /api/products/:id` - Update a product (authenticated)
- `DELETE /api/products/:id` - Delete a product (authenticated)

## 🔧 Available Scripts

- `npm run dev` - Start the backend in development mode with nodemon
- `npm run build` - Build the entire application for production
- `npm start` - Start the production server
- `npm run lint` - Run ESLint on the frontend code

## 🌟 Features Overview

### User Authentication
- Secure user registration and login
- JWT-based authentication
- Protected routes and middleware
- Password hashing with bcrypt

### Product Management
- Add new products with name, price, and image
- View all products in a responsive grid layout
- Update existing product information
- Delete products with confirmation
- Real-time updates without page refresh

### User Interface
- Clean, modern design with Chakra UI
- Responsive layout for all screen sizes
- Smooth animations with Framer Motion
- Intuitive navigation and user experience
- Dark/light mode support (if implemented)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 👤 Author

**SammyBoy-09**
- GitHub: [@SammyBoy-09](https://github.com/SammyBoy-09)

## 🙏 Acknowledgments

- React community for the amazing ecosystem
- Chakra UI for the beautiful components
- MongoDB for the flexible database solution
- All open-source contributors who made this project possible

---

⭐ Star this repository if you found it helpful!
