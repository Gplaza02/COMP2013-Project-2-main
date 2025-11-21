const mongoose = require("mongoose");
const Schema = mongoose.Schema;

// creating product schema
const productSchema = new Schema({
  productName: {
    type: String,
    require: true,
  },
  brand: {
    type: String,
    require: true,
  },
  image: {
    type: String,
    require: true,
  },
  price: {
    type: Number,
    require: true,
  },
});

const Product = mongoose.model("Product", productSchema);
module.exports = Product;
