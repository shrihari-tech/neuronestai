const express = require('express');
const Product = require('../Schema/Product');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const upload = require("../middleware/upload");

//get all products
router.get('/allProducts', async (req, res)=>{
    const products = await Product.find();
    res.status(200).json(products);
});


// get product by id
router.get('/getProduct/:id', async (req,res)=>{
    const {id} = req.params;
    const product = await Product.findById(id);
    res.status(200).json(product);
});

//add new product

router.post(
  "/addProduct",
  auth,
  upload.single("image"), // ✅ handles form-data
  async (req, res) => {
    try {
      const { name, description, price, category, stock } = req.body;

      const newProduct = new Product({
        name,
        description,
        price,
        category,
        stock,
        image: req.file ? req.file.filename : null
      });

      await newProduct.save();

      res.status(201).json({
        message: "Product added successfully",
        product: newProduct
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);

//edit product
router.put('/editProduct/:id', auth, async (req,res)=>{
    const {id} = req.params;
    const {name, description, price, category, image,stock} = req.body;
    const updatedProduct = await Product.findByIdAndUpdate(id, {
        name: name,
        description: description,
        price: price,
        category: category,
        image: image,
        stock: stock
    }, {new: true});
    res.status(200).json(updatedProduct);
});

// delete product
router.delete('/deleteProduct/:id', auth, async (req,res)=>{
    const {id} = req.params;
    const deleteProduct = await Product.findByIdAndDelete(id);
    res.status(200).json({message: 'Product deleted successfully'});
});



module.exports = router;