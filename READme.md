# Chuks Kitchen

A backend food ordering application built with Node.js, Express, MongoDB, and EJS for the frontend. This application allows users to browse food items, add them to a cart, place orders, and manage their accounts. Admins can manage food items, orders, and users.

## Features

- **User Authentication**: Register, login, and manage user accounts with JWT tokens.
- **Food Management**: Browse, add, update, and delete food items.
- **Cart Functionality**: Add items to cart, update quantities, and manage cart contents.
- **Order Management**: Place orders, view order history, and track order status.
- **Admin Panel**: Admin users can seed data, manage users, and oversee operations.
- **Email Notifications**: Send order confirmations and OTP emails.
- **Pagination**: Efficient handling of large datasets.
- **Error Handling**: Comprehensive error handling and logging.
- **Security**: Password hashing, role-based access control, and input validation.

## Tech Stack

### Backend
- **Node.js**: JavaScript runtime for server-side development.
- **Express.js**: Web framework for building APIs.
- **MongoDB**: NoSQL database for data storage.
- **Mongoose**: ODM for MongoDB.
- **JWT**: JSON Web Tokens for authentication.
- **Bcrypt**: Password hashing.
- **Nodemailer**: Email sending functionality.
- **Express Validator**: Input validation.

### Frontend
- **EJS**: Templating engine for rendering views.
- **CSS**: Styling for the user interface.

### Other Tools
- **Nodemon**: Development server with auto-restart.
- **Dotenv**: Environment variable management.

## Installation

1. **Clone the repository**:
   
```bash
   git clone https://github.com/PelumiBG/Chuks-Kitchen.git
   cd chuks-kitchen
   
```

2. **Install dependencies**:
   
```bash
   npm install
   
```

3. **Set up environment variables**:
   Create a `.env` file in the root directory and add the following:
   
```
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/chuks-kitchen
   JWT_SECRET=your_jwt_secret
   CLIENT_URL=http://localhost:3000
   EMAIL_USER=your_email@example.com
   EMAIL_PASS=your_email_password
   
```

4. **Start MongoDB**:
   Ensure MongoDB is running on your system.

5. **Seed admin data** (optional):
   Run the seed script to create an admin user:
   
```bash
   npm run seed
   
```

6. **Start the application**:
   
```bash
   npm start
   
```
   For development:
   
```bash
   npm run dev
   
```

7. **Access the application**:
   Open your browser and go to `http://localhost:5000`.

## Usage

### User Registration and Login
- Register a new account or login with existing credentials.
- Users can browse food items, add to cart, and place orders.

### Admin Features
- Login with admin credentials.
- Manage food items, orders, and users.

### API Endpoints

#### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/profile` - Get user profile

#### Food
- `GET /api/food` - Get all food items (with pagination)
- `POST /api/food` - Add new food item (admin only)
- `PUT /api/food/:id` - Update food item (admin only)
- `DELETE /api/food/:id` - Delete food item (admin only)

#### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/:id` - Update cart item
- `DELETE /api/cart/:id` - Remove item from cart

#### Orders
- `GET /api/order` - Get user's orders
- `POST /api/order` - Place new order
- `PUT /api/order/:id` - Update order status (admin only)

## Project Structure

```
chuks-kitchen/
├── src/
│   ├── configs/
│   │   └── db.js              # Database connection
│   ├── controllers/
│   │   ├── cartController.js  # Cart operations
│   │   ├── foodController.js  # Food management
│   │   └── orderController.js # Order management
│   ├── middlewares/
│   │   ├── auth.middleware.js # Authentication middleware
│   │   ├── errorHandler.js    # Error handling
│   │   └── rolecheck.js       # Role-based access control
│   ├── model/
│   │   ├── cart.js            # Cart model
│   │   ├── food.js            # Food model
│   │   ├── order.js           # Order model
│   │   └── user.js            # User model
│   ├── routes/
│   │   ├── authRoute.js       # Authentication routes
│   │   ├── cart.route.js      # Cart routes
│   │   ├── food.route.js      # Food routes
│   │   └── order.route.js     # Order routes
│   ├── services/
│   │   ├── admin.js           # Admin services
│   │   ├── email.service.js   # Email services
│   │   └── user.js            # User services
│   ├── utils/
│   │   ├── generateOtp.js     # OTP generation
│   │   ├── paginate.js        # Pagination utility
│   │   ├── sendmail.js        # Email sending utility
│   │   └── token.js           # JWT token utilities
│   ├── validators/
│   │   ├── foodValidator.js   # Food validation
│   │   ├── orderValidator.js  # Order validation
│   │   └── userValidator.js   # User validation
│   ├── verifications/
│   │   ├── emailVerify.js     # Email verification
│   │   └── otpVerify.js       # OTP verification
│   └── views/
│       ├── index.ejs          # Main page
│       └── email/             # Email templates
├── src/admin/
│   ├── admin.js               # Admin utilities
│   └── seed.js                # Database seeding
├── server.js                  # Main server file
├── package.json
├── .env                       # Environment variables
└── README.md
```

## Contributing

1. Fork the repository.
2. Create a new branch for your feature: `git checkout -b feature-name`.
3. Commit your changes: `git commit -m 'Add some feature'`.
4. Push to the branch: `git push origin feature-name`.
5. Submit a pull request.