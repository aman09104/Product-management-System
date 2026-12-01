const express = require("express");
const router = express.Router();

const Product = require("../models/Product");

router.post("/add", async (req, res) => {
    try {
        const { name, category, price, quantity, description } = req.body;

        const product = new Product({
            name,
            category,
            price,
            quantity,
            description
        });

        await product.save();

        res.status(201).json({
            message: "Product Added Successfully",
            product
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

router.get("/", async (req, res) => {
    try {
        const products = await Product.find();

        res.status(200).json({
            message: "Products fetched successfully",
            products
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
router.put("/update/:id", async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product Updated Successfully",
            product
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
router.delete("/delete/:id", async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(
            req.params.id
        );

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
module.exports = router;