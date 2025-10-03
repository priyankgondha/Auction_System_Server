/**
 * @fileoverview This file is the main entry point for the auction system server.
 * @module server
 */

const express = require('express')
const routes = require('./route')
const mongoose = require('mongoose')
require('dotenv').config()

const MONGO_URI = process.env.MONGO_URI
const PORT = process.env.PORT || 8000;

/**
 * The Express application instance.
 * @type {express.Application}
 */
const app = express();

/**
 * Middleware to parse incoming requests with JSON payloads.
 * @type {express.RequestHandler}
 */
app.use(express.json());

/**
 * Connects to the MongoDB database.
 * @param {string} MONGO_URI - The MongoDB connection string.
 */
mongoose
    .connect(MONGO_URI)
    .then((x) => {
        console.log("connected to MongoDb Success....")
    })
    .catch((err) => {
        console.log("error in connecting to MongoDb", err);
    })

/**
 * @description Mounts the routes for the application.
 */
app.use(routes)

/**
 * Starts the server and listens for connections on the specified port.
 * The callback function logs a message to the console.
 */
app.listen(PORT, () => {
    console.log("Server is running on Port : ", PORT)
})