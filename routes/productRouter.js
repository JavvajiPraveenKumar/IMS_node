const express = require('express');
const router = express.Router();
const { createProduct, getProducts ,updateProduct,deleteProduct} = require("../controller/productController");

router.post('/create', createProduct);
router.get("/getProducts",getProducts);
router.put('/products/:product_id', updateProduct);
router.delete('/deleteProduct/:product_id', deleteProduct);



module.exports = router;
