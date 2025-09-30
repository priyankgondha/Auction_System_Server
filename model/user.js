/**
 * @fileoverview This file contains the Mongoose schema for the User model.
 * @module models/user
 */

const mongoose = require('mongoose')

const schema = mongoose.Schema;

/**
 * Mongoose schema for a User.
 * @type {mongoose.Schema}
 */
const UserSchema = new schema({
    /**
     * The name of the user.
     * @type {String}
     * @required
     */
    name: {
        type: String,
        required: true
    },
    /**
     * The user's email address. Must be unique.
     * @type {String}
     * @required
     */
    email: {
        type: String,
        required: true
    },
    /**
     * The user's mobile phone number.
     * @type {Number}
     * @required
     */
    mobile: {
        type: Number,
        required: true
    },
    /**
     * The user's hashed password.
     * @type {String}
     * @required
     */
    password: {
        type: String,
        required: true
    },
    /**
     * The user's address.
     * @type {Object}
     * @required
     */
    address: {
        type: {},
        required: true
    },
    /**
     * An array of URLs for user documents (e.g., for verification).
     * @type {Array<String>}
     */
    documents: {
        type: []
    },
    /**
     * Flag indicating if the user is a seller.
     * @type {Boolean}
     * @default false
     */
    isSeller: {
        type: Boolean,
        default: false
    },
    /**
     * Flag indicating if the user is an administrator.
     * @type {Boolean}
     * @default false
     */
    isAdmin: {
        type: Boolean,
        default: false
    },
    /**
     * An array of product IDs that the user has bought.
     * @type {Array<mongoose.Schema.Types.ObjectId>}
     */
    buyHistory: {
        type: []
    },
    /**
     * An array of product IDs that the user has sold.
     * @type {Array<mongoose.Schema.Types.ObjectId>}
     */
    sellHistory: {
        type: []
    },
    /**
     * An array of product IDs that the user has favorited.
     * @type {Array<mongoose.Schema.Types.ObjectId>}
     */
    favouriteProducts: {
        type: []
    },
}, { timestamps: true });

/**
 * The User model, compiled from the UserSchema.
 * @type {mongoose.Model}
 */
module.exports = mongoose.model('Users', UserSchema);