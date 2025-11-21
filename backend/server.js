const express = require("express");
const server = express();
const port = 3000;
const mongoose = require("mongoose");
require("dotenv").config(); // import dotenv
const { DB_URI } = process.env; // to grab the same variable from the dotenv file
const cors = require("cors");
const Product = require("./models/product");

// middle-wares
server.use(express.json());
server.use(cors());
server.use(express.urlencoded({ extended: true }));

// conection to database
mongoose.connect(DB_URI).then(() => {
  server.listen(port, () => {
    console.log(
      `Database conected sucessfully\n Server is listening on port ${port}` //
    );
  });
});

// Routes
server.get("/", (request, response) => {
  response.send("Server is live");
});

// get prodcuts
server.get("/products", async (request, response) => {
  try {
    const products = await Product.find();
    response.send(products);
  } catch (error) {
    response.status(500).send(error.message);
  }
});

// post products
server.post("/products", async (request, response) => {
  const { productName, brand, image, price } = request.body;
  try {
    const newProduct = new Product({ productName, brand, image, price });
    await newProduct.save();
    response.status(201).send({ message: "Product added succesfully" });
  } catch (error) {
    response.status(400).send(error.message);
  }
});

// delete post
server.delete("/products/:id", async (request, response) => {
  const { id } = request.params;
  try {
    await Product.findByIdAndDelete(id);
    response.status(200).send({ message: "Prpduct deleted succesfully" });
  } catch (error) {
    response.status(400).send(error.message);
  }
});

// get by id
server.get("/products/:id", async (request, response) => {
  const { id } = request.params;
  try {
    const product = await Product.findById(id);
    response.status(200).send(product);
  } catch (error) {
    response.status(400).send(error.message);
  }
});

// edit
server.patch("/products/:id", async (request, response) => {
  const { productName, brand, image, price } = request.body;

  const { id } = request.params;
  try {
    const product = await Product.findByIdAndUpdate(id, {
      productName,
      brand,
      image,
      price,
    });
    response.status(200).send({ message: "product updated succesfully" });
  } catch (error) {
    response.status(400).send(error.message);
  }
});
