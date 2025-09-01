const db = require('../db');
const Redis = require('ioredis');
const { logger } = require('../utils/logger');

const redis = new Redis(process.env.REDIS_URL);

class ProductService {
    async getProducts({ page = 1, limit = 10, category, sort }) {
        try {
            let query = db('products')
                .select('*')
                .where({ status: 'active' })
                .offset((page - 1) * limit)
                .limit(limit);

            if (category) {
                query = query.where({ category_id: category });
            }

            if (sort) {
                const [field, order] = sort.split(':');
                query = query.orderBy(field, order);
            }

            const [products, total] = await Promise.all([
                query,
                db('products').count().first()
            ]);

            return {
                products,
                pagination: {
                    page,
                    limit,
                    total: parseInt(total.count),
                    pages: Math.ceil(total.count / limit)
                }
            };
        } catch (error) {
            logger.error('Error fetching products:', error);
            throw error;
        }
    }

    async getProductById(id) {
        try {
            // Try cache first
            const cached = await redis.get(`product:${id}`);
            if (cached) {
                return JSON.parse(cached);
            }

            const product = await db('products')
                .where({ id, status: 'active' })
                .first();

            if (product) {
                // Cache for 5 minutes
                await redis.set(
                    `product:${id}`,
                    JSON.stringify(product),
                    'EX',
                    300
                );
            }

            return product;
        } catch (error) {
            logger.error(`Error fetching product ${id}:`, error);
            throw error;
        }
    }

    async createProduct(data) {
        try {
            const [product] = await db('products')
                .insert(data)
                .returning('*');

            return product;
        } catch (error) {
            logger.error('Error creating product:', error);
            throw error;
        }
    }

    async updateProduct(id, data) {
        try {
            const [product] = await db('products')
                .where({ id })
                .update({
                    ...data,
                    updated_at: new Date()
                })
                .returning('*');

            if (product) {
                // Invalidate cache
                await redis.del(`product:${id}`);
            }

            return product;
        } catch (error) {
            logger.error(`Error updating product ${id}:`, error);
            throw error;
        }
    }

    async deleteProduct(id) {
        try {
            await db('products')
                .where({ id })
                .update({
                    status: 'inactive',
                    updated_at: new Date()
                });

            // Invalidate cache
            await redis.del(`product:${id}`);
        } catch (error) {
            logger.error(`Error deleting product ${id}:`, error);
            throw error;
        }
    }
}

module.exports = ProductService;
