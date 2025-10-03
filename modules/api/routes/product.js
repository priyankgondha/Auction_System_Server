/**
 * @fileoverview This file contains the API routes for product and auction functionalities.
 * @module modules/api/routes/product
 */

const express = require('express')

/**
 * Express router for product-related routes.
 * @type {express.Router}
 */
const router = express.Router()

const productController = require('../controllers/product');

/**
 * Route to create a new product.
 * @name POST /
 * @function
 * @memberof module:modules/api/routes/product
 * @inner
 * @param {string} path - Express path
 * @param {callback} middleware - Express middleware.
 */
router.post('/', productController.addProduct);

/**
 * Route to update an existing product by its ID.
 * @name PUT /:id
 * @function
 * @memberof module:modules/api/routes/product
 * @inner
 * @param {string} path - Express path
 * @param {callback} middleware - Express middleware.
 */
router.put('/:id', productController.updateProduct);

/**
 * The router for the product API.
 * @type {express.Router}
 */
module.exports = router;