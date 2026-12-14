# Online Voting Application | Node.js

A backend-based Online Voting Application developed using **Node.js, Express.js, MongoDB, and Mongoose**. The project demonstrates REST API development, user registration, authentication, password security, and candidate management.

---

## 1. Project Overview

The Online Voting Application is designed to provide a backend system for managing users and election candidates.

The application uses RESTful APIs to handle user registration, login, authentication, and candidate information.

The main objective of this project is to understand how a real-world backend application works, including database connectivity, API routing, middleware, authentication, and CRUD operations.

### Project Objectives

- Develop REST APIs using Node.js and Express.js.
- Register users and store their information in MongoDB.
- Implement secure password hashing using bcrypt.
- Implement JWT-based user authentication.
- Create separate routes for users and candidates.
- Retrieve candidate information from MongoDB.
- Understand the MVC-style separation of models, routes, and application logic.

---

## 2. Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime environment |
| Express.js | Backend framework for building APIs |
| MongoDB | NoSQL database |
| Mongoose | MongoDB object modeling |
| JavaScript | Backend programming language |
| JSON Web Token (JWT) | User authentication |
| bcrypt | Password hashing |
| dotenv | Environment variable management |
| Postman | API testing |

---

## 3. How the Application Works

The application follows a client-server architecture.

1. The client sends an HTTP request through Postman or another application.
2. Express.js receives the request.
3. The request is directed to the appropriate router.
4. Middleware handles authentication when required.
5. The router interacts with MongoDB through Mongoose models.
6. MongoDB returns the requested data.
7. Express sends a JSON response to the client.

### Application Architecture

```text
             CLIENT
          (Postman / App)
                |
                |
          HTTP Request
                |
                v
          EXPRESS SERVER
             server.js
                |
                v
             ROUTERS
           /         \
          /           \
    User Routes    Candidate Routes
         |                |
         v                v
    User Model      Candidate Model
         |                |
         +--------+-------+
                  |
                  v
               MONGODB
                  |
                  v
             JSON RESPONSE
                  |
                  v
                CLIENT
```

---

## 4. Project Folder Structure

```text
Voting-App/
│
├── db/
│
├── models/
│   ├── user.js
│   └── candidate.js
│
├── routes/
│   ├── userRoutes.js
│   └── candidateRoutes.js
│
├── middleware/
│
├── server.js
├── jwt.js
│
├── package.json
├── package-lock.json
├── .env
├── .env.example
├── .gitignore
└── README.md
```

### Explanation of Important Files

**server.js**
- Main entry point of the application.
- Initializes the Express server.
- Connects the application with MongoDB.
- Configures middleware.
- Registers different API routers.

**models/user.js**
- Defines the user schema.
- Stores user details such as name, age, mobile, email, address, Aadhar card number, password, and role.
- Uses bcrypt to hash passwords before saving them.

**models/candidate.js**
- Defines the candidate data structure.
- Used to store and retrieve election candidate information.

**routes/userRoutes.js**
- Handles user-related API requests.
- Includes registration and login routes.

**routes/candidateRoutes.js**
- Handles candidate-related requests.
- Includes the API for retrieving all candidates.

**jwt.js**
- Contains JWT-related authentication functionality.
- Helps verify the identity of authenticated users.

**db/**
- Used for database connection-related code, depending on the project implementation.

---

## 5. Features Implemented

### A. User Registration

Users can register by providing their required information.

Registration information includes:

- Name
- Age
- Mobile number
- Email
- Address
- Aadhar card number
- Password
- Role

The application validates the provided information according to the user schema.

Passwords are hashed using bcrypt before they are stored in MongoDB.

### B. Password Hashing Using bcrypt

Passwords should never be stored as plain text.

The application uses bcrypt to convert a plain-text password into a secure password hash.

Example:

```javascript
const bcrypt = require('bcrypt');

const hashedPassword = await bcrypt.hash(password, 10);
```

When a user logs in, the entered password is compared with the stored hash:

```javascript
const isMatch = await bcrypt.compare(
    enteredPassword,
    user.password
);
```

If the passwords match, authentication can proceed.

### C. User Authentication Using JWT

JSON Web Token (JWT) is used to authenticate users.

After successful login, the server generates a token.

The client can send this token in the Authorization header when accessing protected APIs.

Example:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

The backend verifies the token using JWT verification before allowing access to protected routes.

### D. Candidate Listing

The application provides an API to retrieve all candidates stored in MongoDB.

The API uses Mongoose's `find()` method.

Example:

```javascript
const candidates = await Candidate.find();
```

This fetches all candidate documents from the database.

---

## 6. API Endpoints

### User APIs

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/user/signup` | Register a new user |
| POST | `/user/login` | Authenticate an existing user |

### Candidate APIs

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/candidate/list` | Retrieve all candidates |

Base URL:

```text
http://localhost:3000
```

---

## 7. API Testing Using Postman

### Example 1: User Registration

**Method:** POST

**URL:**

```text
http://localhost:3000/user/signup
```

**Body → raw → JSON**

```json
{
    "name": "Rahul Sharma",
    "age": 25,
    "mobile": "9876543210",
    "email": "rahul@example.com",
    "address": "Indore, Madhya Pradesh",
    "aadharCardNumber": "123456789012",
    "password": "TestPassword123",
    "role": "voter"
}
```

The application processes the registration request and saves the user information in MongoDB, with the password hashed.

Use dummy information for testing, never real identity numbers.

### Example 2: User Login

**Method:** POST

**URL:**

```text
http://localhost:3000/user/login
```

**Body → raw → JSON**

```json
{
    "email": "rahul@example.com",
    "password": "TestPassword123"
}
```

After successful authentication, the API returns the login response and JWT token according to the implemented response structure.

### Example 3: Get All Candidates

**Method:** GET

**URL:**

```text
http://localhost:3000/candidate/list
```

**Example Response:**

```json
{
    "message": "Candidates fetched successfully",
    "count": 2,
    "candidates": [
        {
            "_id": "candidate_id_1",
            "name": "Rahul",
            "party": "ABC"
        },
        {
            "_id": "candidate_id_2",
            "name": "Amit",
            "party": "XYZ"
        }
    ]
}
```

The actual response contains the candidate records stored in MongoDB.

---

## 8. Database Integration

MongoDB is used as the primary database.

Mongoose provides a convenient way to define schemas and interact with MongoDB collections.

The application uses separate models for:

- Users
- Candidates

Example of connecting to MongoDB:

```javascript
mongoose.connect(process.env.MONGODB_URL);
```

The connection URL is stored in an environment variable instead of being hardcoded in the source code.

---

## 9. Environment Configuration

Create a `.env` file in the project root.

Example:

```env
PORT=3000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Never upload your actual `.env` file or database credentials to GitHub.

---

## 10. Installation and Setup

Follow these steps to run the project locally.

### Step 1: Clone the Repository

```bash
git clone https://github.com/mohakargaurav/Node-Voting-Application.git
```

### Step 2: Navigate to the Project

```bash
cd Node-Voting-Application
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file and provide your MongoDB connection string and JWT secret.

### Step 5: Start the Application

If your package.json contains a start script:

```bash
npm start
```

If your project has a development script:

```bash
npm run dev
```

The server runs on the configured port.

Example:

```text
Server running on port 3000
MongoDB Connected
```

---

## 11. Important Backend Concepts Learned

While developing this project, I learned and practised:

1. Node.js runtime environment.
2. Express.js server creation.
3. REST API development.
4. HTTP methods: GET and POST.
5. Request and response handling.
6. Express Router for modular API development.
7. MongoDB database integration.
8. Mongoose schemas and models.
9. Async/await and Promises.
10. Error handling using try/catch.
11. Password hashing with bcrypt.
12. JWT authentication.
13. Middleware in Express.js.
14. Environment variables using dotenv.
15. API testing using Postman.
16. Git and GitHub version control.

---

## 12. Future Improvements

The following features are planned for future development:

- Admin authentication and authorization.
- Complete candidate CRUD operations.
- Voting functionality.
- One vote per registered voter.
- Vote counting and election results.
- Validation to prevent duplicate voting.
- Election management.
- Improved security and input validation.
- Frontend integration.

These are planned enhancements, not claims of completed functionality.

---

## 13. Project Outcome

This project helped me understand how to develop a backend application using Node.js and Express.js.

It provided practical experience with REST APIs, MongoDB, Mongoose, authentication, password hashing, and modular routing.

The project also improved my understanding of how different backend components communicate with each other in a real-world application.

---

## 14. Author

**Gaurav Mohakar**

Node.js Backend Developer | B.Tech in Artificial Intelligence and Machine Learning

**GitHub:** https://github.com/mohakargaurav

**Project Repository:** https://github.com/mohakargaurav/Node-Voting-Application

---

### License

This project is developed for learning and educational purposes.


