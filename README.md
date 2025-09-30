# Auction System Server

This is the backend server for an online auction system. It provides APIs for managing users, products, and auctions.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Running the server](#running-the-server)
- [API Endpoints](#api-endpoints)
- [Project Structure](#project-structure)

## Features

- User registration and authentication
- Product creation and management
- Real-time bidding on products
- Admin panel for managing the system

## Tech Stack

- [Node.js](https://nodejs.org/) - JavaScript runtime environment
- [Express.js](https://expressjs.com/) - Web framework for Node.js
- [MongoDB](https://www.mongodb.com/) - NoSQL database
- [Mongoose](https://mongoosejs.com/) - ODM library for MongoDB

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

You need to have Node.js and npm installed on your machine. You can download them from [here](https://nodejs.org/).

You also need a running instance of MongoDB. You can use a local installation or a cloud service like MongoDB Atlas.

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd auction_system_server
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Create a `.env` file:**
    Create a `.env` file in the root directory and add the following environment variables:
    ```
    MONGO_URI=<your_mongodb_connection_string>
    PORT=8000
    ```

### Running the server

To start the server, run the following command:

```bash
npm start
```

The server will start on the port specified in your `.env` file (or 8000 by default if `PORT` is not set). You should see a success message in your console once it connects to MongoDB and starts listening.

## API Endpoints

The server exposes a RESTful API for interacting with the auction system. The base URL for all endpoints is `/`.

The main routes are:
- `/admin`: Handles all administrative functionalities.
- `/user`: Handles all user-related actions, such as registration, login, and profile management.
- `/product`: Handles all product-related actions, including creating auctions, placing bids, and viewing products.

The specific endpoints, including HTTP methods (e.g., `GET`, `POST`) and required parameters, are defined within the corresponding route files located in the `modules/api/routes/` directory. Developers should consult these files for detailed implementation.

## Project Structure

```
.
├── config/
│   └── db_config.js      # Database configuration (currently empty)
├── helper/
│   └── validation.js     # Helper functions for validation (currently empty)
├── model/
│   ├── product.js        # Mongoose model for Products
│   └── user.js           # Mongoose model for Users
├── modules/
│   └── api/
│       └── routes/
│           ├── admin.js  # Routes for admin API
│           ├── product.js# Routes for product API
│           └── user.js   # Routes for user API
├── node_modules/
├── package-lock.json
├── package.json
├── route.js              # Main application router
└── server.js             # Main server entry point
```