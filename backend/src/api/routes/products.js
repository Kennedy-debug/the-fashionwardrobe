const express = require('express');
const { authenticate } = require('../../middleware/auth');
const { validate } = require('../../middleware/validate');
const { productSchema } = require('../../models/schemas');
const { cache } = require('../../middleware/cache');
const ProductService = require('../../services/productService');

const router = express.Router();
const productService = new ProductService();

// Get all products with pagination
router.get('/', cache('5m'), async (req, res, next) => {
    try {
        const { page = 1, limit = 10, category, sort } = req.query;
        const products = await productService.getProducts({
            page: parseInt(page),
            limit: parseInt(limit),
            category,
            sort
        });
        res.json(products);
    } catch (error) {
        next(error);
    }
});

// Get single product by ID
router.get('/:id', cache('5m'), async (req, res, next) => {
    try {
        const product = await productService.getProductById(req.params.id);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.json(product);
    } catch (error) {
        next(error);
    }
});

// Create new product (admin only)
router.post('/',
    authenticate(['admin']),
    validate(productSchema),
    async (req, res, next) => {
        try {
            const product = await productService.createProduct(req.body);
            res.status(201).json(product);
        } catch (error) {
            next(error);
        }
    }
);

// Update product (admin only)
router.put('/:id',
    authenticate(['admin']),
    validate(productSchema),
    async (req, res, next) => {
        try {
            const product = await productService.updateProduct(req.params.id, req.body);
            if (!product) {
                return res.status(404).json({ message: 'Product not found' });
            }
            res.json(product);
        } catch (error) {
            next(error);
        }
    }
);

// Delete product (admin only)
router.delete('/:id',
    authenticate(['admin']),
    async (req, res, next) => {
        try {
            await productService.deleteProduct(req.params.id);
            res.status(204).end();
        } catch (error) {
            next(error);
        }
    }
);

module.exports = router;
