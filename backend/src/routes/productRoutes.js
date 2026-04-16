const express = require("express");
const router = express.Router();
const { login, register} = require("../controllers/authController");
const {add, getAllProducts, getProductById, updateProduct, deleteProduct} = require("../controllers/productController");


router.post("/add", add);
router.get("/all", getAllProducts);
router.get("/id/:id", getProductById);
router.put("/update/:id", updateProduct);
router.delete("/delete/:id", deleteProduct);

module.exports = router;