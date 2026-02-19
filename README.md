# Kodbank - Modern Banking Application

A full-stack banking application built with React and Node.js, featuring JWT authentication and a modern glassmorphism UI.

## Features

- **User Registration**: Create new accounts with automatic balance initialization
- **Secure Login**: JWT-based authentication with token storage
- **Balance Checking**: View account balance with beautiful animations
- **Modern UI**: Glassmorphism design with smooth animations
- **Responsive Design**: Works on all devices
- **Party Popper Animation**: Celebratory animation when checking balance

## Tech Stack

### Frontend
- React 18
- React Router
- Tailwind CSS
- Framer Motion (animations)
- Lucide React (icons)

### Backend
- Node.js
- Express.js
- MySQL (Aiven)
- JWT (JSON Web Tokens)
- bcryptjs (password hashing)
- CORS

## Database Schema

### KodUser Table
- `uid` (Primary Key)
- `username` (Unique)
- `email` (Unique)
- `password` (Hashed)
- `phone`
- `balance` (Default: 100000.00)
- `role` (customer/manager/admin)

### UserToken Table
- `tid` (Primary Key)
- `token` (JWT Token)
- `uid` (Foreign Key)
- `expairy` (Expiration Time)

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   # Edit .env with your database credentials
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

## API Endpoints

- `POST /register` - User registration
- `POST /login` - User login
- `GET /getBalance` - Get account balance (protected)
- `POST /logout` - User logout

## Usage

1. Register a new account
2. Login with your credentials
3. View your dashboard
4. Click "Check Balance" to see your balance with animations

## Security Features

- Password hashing with bcryptjs
- JWT token authentication
- Token expiration handling
- CORS protection
- Input validation

## UI Features

- Glassmorphism design
- Smooth animations with Framer Motion
- Party popper animation for balance display
- Responsive layout
- Modern icons with Lucide React

## Default Configuration

- New users get 100,000.00 default balance
- JWT tokens expire in 1 hour
- Default role is 'customer'
- Server runs on port 5000
- Frontend runs on port 3000
