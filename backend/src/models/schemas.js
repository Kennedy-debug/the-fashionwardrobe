const { z } = require('zod');

// Base schemas for common fields
const timestamps = {
    created_at: z.date().default(() => new Date()),
    updated_at: z.date().default(() => new Date())
};

// User schema
const userSchema = z.object({
    id: z.string().uuid(),
    email: z.string().email(),
    password: z.string().min(8),
    role: z.enum(['customer', 'admin']).default('customer'),
    first_name: z.string().min(1),
    last_name: z.string().min(1),
    phone: z.string().optional(),
    ...timestamps
});

// Product schema
const productSchema = z.object({
    id: z.string().uuid(),
    name: z.string().min(1),
    description: z.string(),
    price: z.number().positive(),
    category_id: z.string().uuid(),
    stock: z.number().int().min(0),
    images: z.array(z.string().url()).default([]),
    status: z.enum(['active', 'inactive']).default('active'),
    ...timestamps
});

// Category schema
const categorySchema = z.object({
    id: z.string().uuid(),
    name: z.string().min(1),
    description: z.string().optional(),
    parent_id: z.string().uuid().optional(),
    ...timestamps
});

// Order schema
const orderSchema = z.object({
    id: z.string().uuid(),
    user_id: z.string().uuid(),
    status: z.enum([
        'pending',
        'processing',
        'shipped',
        'delivered',
        'cancelled'
    ]).default('pending'),
    total_amount: z.number().positive(),
    shipping_address: z.string(),
    payment_status: z.enum(['pending', 'paid', 'failed']).default('pending'),
    ...timestamps
});

// Order item schema
const orderItemSchema = z.object({
    id: z.string().uuid(),
    order_id: z.string().uuid(),
    product_id: z.string().uuid(),
    quantity: z.number().int().positive(),
    price: z.number().positive(),
    ...timestamps
});

// Cart schema
const cartSchema = z.object({
    id: z.string().uuid(),
    user_id: z.string().uuid(),
    status: z.enum(['active', 'converted', 'abandoned']).default('active'),
    ...timestamps
});

// Cart item schema
const cartItemSchema = z.object({
    id: z.string().uuid(),
    cart_id: z.string().uuid(),
    product_id: z.string().uuid(),
    quantity: z.number().int().positive(),
    ...timestamps
});

// Review schema
const reviewSchema = z.object({
    id: z.string().uuid(),
    user_id: z.string().uuid(),
    product_id: z.string().uuid(),
    rating: z.number().min(1).max(5),
    comment: z.string().optional(),
    ...timestamps
});

module.exports = {
    userSchema,
    productSchema,
    categorySchema,
    orderSchema,
    orderItemSchema,
    cartSchema,
    cartItemSchema,
    reviewSchema
};
