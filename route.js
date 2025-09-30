/**
 * @fileoverview This file defines the main router for the application, aggregating all the API routes.
 * @module route
 */

const express = require('express')

/**
 * The main Express router for the application.
 * Other feature-specific routers are mounted on this router.
 * @type {express.Router}
 */
const router = express.Router()

const admin = require('./modules/api/routes/admin')
const user = require('./modules/api/routes/user')
const product = require('./modules/api/routes/product')

/**
 * @description Mounts the admin, user, and product routers on their respective base paths.
 * - All admin-related routes are prefixed with `/admin`.
 * - All user-related routes are prefixed with `/user`.
 * - All product-related routes are prefixed with `/product`.
 */
router.use('/admin', admin)
router.use('/user', user)
router.use('/product', product)

/**
 * The main router for the application.
 * @type {express.Router}
 */
module.exports = router;