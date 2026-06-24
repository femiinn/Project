const express = require('express');
const productController = require('../controllers/productController');

const productRoutes = express.Router();


productRoutes.post('/create',productController.createProduct)



module.exports = productRoutes