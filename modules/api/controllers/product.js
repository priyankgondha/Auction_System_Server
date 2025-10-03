/**
 * @fileoverview This file contains the controller functions for product-related operations.
 * @module modules/api/controllers/product
 */

const Product = require('../../../model/product');

/**
 * Creates a new product and saves it to the database.
 * @param {express.Request} req - The request object, containing the product data in the body.
 * @param {express.Response} res - The response object.
 * @returns {Promise<void>}
 */
const addProduct = async (req, res) => {
    try {
        const { name, description, category, base_price, images, start_date, end_date, seller_id } = req.body;

        // Basic validation
        if (!name || !description || !category || !base_price || !images || !start_date || !end_date || !seller_id) {
            return res.status(400).json({ message: 'Missing required fields.' });
        }

        const newProduct = new Product({
            name,
            description,
            category,
            base_price,
            images,
            start_date,
            end_date,
            seller_id,
        });

        const savedProduct = await newProduct.save();
        res.status(201).json({ message: 'Product created successfully', product: savedProduct });
    } catch (error) {
        console.error('Error adding product:', error);
        res.status(500).json({ message: 'An error occurred while creating the product.', error: error.message });
    }
};

/**
 * Updates an existing product's details by its ID.
 * @param {express.Request} req - The request object, containing the product ID and the update data.
 * @param {express.Response} res - The response object.
 * @returns {Promise<void>}
 */
const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;

        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({ message: 'No update data provided.' });
        }

        const updatedProduct = await Product.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });

        if (!updatedProduct) {
            return res.status(404).json({ message: 'Product not found.' });
        }

        res.status(200).json({ message: 'Product updated successfully', product: updatedProduct });
    } catch (error) {
        console.error('Error updating product:', error);
        res.status(500).json({ message: 'An error occurred while updating the product.', error: error.message });
    }
};

module.exports = {
    addProduct,
    updateProduct,
};