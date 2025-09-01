exports.up = function(knex) {
    return knex.schema
        .createTable('users', table => {
            table.uuid('id').primary().defaultTo(knex.raw('uuid_generate_v4()'));
            table.string('email').unique().notNullable();
            table.string('password').notNullable();
            table.string('first_name').notNullable();
            table.string('last_name').notNullable();
            table.string('phone');
            table.enum('role', ['customer', 'admin']).defaultTo('customer');
            table.timestamps(true, true);
        })
        .createTable('categories', table => {
            table.uuid('id').primary().defaultTo(knex.raw('uuid_generate_v4()'));
            table.string('name').notNullable();
            table.text('description');
            table.uuid('parent_id').references('id').inTable('categories');
            table.timestamps(true, true);
        })
        .createTable('products', table => {
            table.uuid('id').primary().defaultTo(knex.raw('uuid_generate_v4()'));
            table.string('name').notNullable();
            table.text('description');
            table.decimal('price', 10, 2).notNullable();
            table.uuid('category_id').references('id').inTable('categories');
            table.integer('stock').defaultTo(0);
            table.jsonb('images').defaultTo('[]');
            table.enum('status', ['active', 'inactive']).defaultTo('active');
            table.timestamps(true, true);
        })
        .createTable('carts', table => {
            table.uuid('id').primary().defaultTo(knex.raw('uuid_generate_v4()'));
            table.uuid('user_id').references('id').inTable('users');
            table.enum('status', ['active', 'converted', 'abandoned']).defaultTo('active');
            table.timestamps(true, true);
        })
        .createTable('cart_items', table => {
            table.uuid('id').primary().defaultTo(knex.raw('uuid_generate_v4()'));
            table.uuid('cart_id').references('id').inTable('carts').onDelete('CASCADE');
            table.uuid('product_id').references('id').inTable('products');
            table.integer('quantity').notNullable();
            table.timestamps(true, true);
        })
        .createTable('orders', table => {
            table.uuid('id').primary().defaultTo(knex.raw('uuid_generate_v4()'));
            table.uuid('user_id').references('id').inTable('users');
            table.enum('status', ['pending', 'processing', 'shipped', 'delivered', 'cancelled'])
                .defaultTo('pending');
            table.decimal('total_amount', 10, 2).notNullable();
            table.jsonb('shipping_address').notNullable();
            table.enum('payment_status', ['pending', 'paid', 'failed']).defaultTo('pending');
            table.timestamps(true, true);
        })
        .createTable('order_items', table => {
            table.uuid('id').primary().defaultTo(knex.raw('uuid_generate_v4()'));
            table.uuid('order_id').references('id').inTable('orders').onDelete('CASCADE');
            table.uuid('product_id').references('id').inTable('products');
            table.integer('quantity').notNullable();
            table.decimal('price', 10, 2).notNullable();
            table.timestamps(true, true);
        })
        .createTable('reviews', table => {
            table.uuid('id').primary().defaultTo(knex.raw('uuid_generate_v4()'));
            table.uuid('user_id').references('id').inTable('users');
            table.uuid('product_id').references('id').inTable('products');
            table.integer('rating').notNullable();
            table.text('comment');
            table.timestamps(true, true);
        });
};

exports.down = function(knex) {
    return knex.schema
        .dropTableIfExists('reviews')
        .dropTableIfExists('order_items')
        .dropTableIfExists('orders')
        .dropTableIfExists('cart_items')
        .dropTableIfExists('carts')
        .dropTableIfExists('products')
        .dropTableIfExists('categories')
        .dropTableIfExists('users');
};
