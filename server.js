require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");
const productRouter = require("./router/productRouter");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("frontend"));
app.use("/api/products",productRouter);

app.get("/", (req, res) => {
    res.send("Product Management System Running");
});

const startServer = async () => {
    try {
        await connectDB();

        const PORT = process.env.PORT || 8888;

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.log("Server start nahi hua:", error.message);
        process.exit(1);
    }
};

startServer();