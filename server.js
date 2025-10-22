const express = require('express');
const fs = require('fs');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

const PRODUCTS_FILE = './ecommerce_products.json';

const readProducts = () => {
    try {
        const data = fs.readFileSync(PRODUCTS_FILE, 'utf8');
        return JSON.parse(data);
    } catch {
        return [];
    }
};

const writeProducts = (products) => {
    fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(products, null, 2));
};

// Get all products
app.get('/api/products', (req, res) => {
    const products = readProducts();
    res.json(products);
});

// Add new product
app.post('/api/products', (req, res) => {
    const products = readProducts();

    if (!req.body.title || !req.body.price || !req.body.category) {
        return res.status(400).json({ message: 'Title, price, and category are required' });
    }

    const newProduct = {
        id: (products.length + 1).toString(),
        title: req.body.title,
        price: req.body.price,
        description: req.body.description || 'No description available',
        category: req.body.category,
        imageUrl: req.body.imageUrl || 'https://via.placeholder.com/400',
        stock: req.body.stock || 50,
        rating: req.body.rating || 4.5
    };

    products.push(newProduct);
    writeProducts(products);
    res.status(201).json(newProduct);
});

// Delete product
app.delete('/api/products/:id', (req, res) => {
    const products = readProducts();
    const filtered = products.filter(p => p.id !== req.params.id);
    writeProducts(filtered);
    res.json({ message: 'Product deleted successfully' });
});

app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
