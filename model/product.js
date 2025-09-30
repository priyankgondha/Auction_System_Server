/**
 * @fileoverview This file contains the Mongoose schema for the Product model.
 * @module models/product
 */

const mongoose = require('mongoose')

const schema = mongoose.Schema;

/**
 * Mongoose schema for a Product.
 * @type {mongoose.Schema}
 */
const ProductSchema = new schema(
    {
        /**
         * The name of the product.
         * @type {String}
         * @required
         */
        name: {
            type: String,
            required: true
        },
        /**
         * A description of the product.
         * @type {String}
         * @required
         */
        description: {
            type: String,
            required: true
        },
        /**
         * The category the product belongs to.
         * @type {String}
         * @required
         */
        category: {
            type: String,
            required: true
        },
        /**
         * The starting price for the auction.
         * @type {Number}
         * @required
         */
        base_price: {
            type: Number,
            required: true
        },
        /**
         * The current status of the auction (e.g., "upcoming", "ongoing", "sold").
         * @type {String}
         * @default "upcoming"
         */
        status: {
            type: String,
            default: "upcoming"
        },
        /**
         * An array of URLs for product images.
         * @type {Array<String>}
         * @required
         */
        images: {
            type: [],
            required: true
        },
        /**
         * The start date and time of the auction.
         * @type {Date}
         * @required
         */
        start_date: {
            type: Date,
            required: true
        },
        /**
         * The end date and time of the auction.
         * @type {Date}
         * @required
         */
        end_date: {
            type: Date,
            required: true
        },
        /**
         * The ID of the user selling the product.
         * @type {String}
         * @required
         */
        seller_id: {
            type: String,
            required: true
        },
        /**
         * The ID of the user who bought the product.
         * @type {String}
         * @default null
         */
        buyer_id: {
            type: String,
            default: null
        },
        /**
         * An array of comments on the product.
         * @type {Array<Object>}
         * @default []
         */
        comments: {
            type: [],
            default: []
        },
        /**
         * An array of bids made on the product.
         * @type {Array<Object>}
         * @default []
         */
        bid_history: {
            type: [],
            default: []
        },
    }
);

/**
 * The Product model, compiled from the ProductSchema.
 * @type {mongoose.Model}
 */
module.exports = mongoose.model('Product', ProductSchema);