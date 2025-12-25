const express = require('express');
const Category = require('../Schema/Category');
const router = express.Router();
const Product = require('../Schema/Product');
//create a category
router.post('/addCategory', async (req,res)=>{
    const {name} = req.body;
    const newCategory = new Category({
        name
    })
    newCategory.save();
    res.status(201).json({message: 'Category added successfully'});
});

//get all categories
router.get('/allCategories', async (req, res)=>{
    const categories = await Category.find();
    res.status(200).json(categories);
});

//get products by category name
router.get('/productsByCategory/:categoryName', async (req,res)=>{
    const {categoryName} = req.params;
    const products = await Product.find({
      category: req.params.categoryName});
    if(!products){
        return res.status(404).json({message: 'Category not found'});
    }
    res.status(200).json(products);
});

module.exports = router;