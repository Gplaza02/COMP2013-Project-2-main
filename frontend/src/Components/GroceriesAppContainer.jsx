import { useState, useEffect } from "react";
import CartContainer from "./CartContainer";
import ProductsContainer from "./ProductsContainer";
import NavBar from "./NavBar";
import axios from "axios";
import ProductsForm from "./ProductsForm";

export default function GroceriesAppContainer() {
  const [productQuantity, setProductQuantity] = useState([]);
  const [formData, setFormData] = useState({
    productName: "",
    brand: "",
    image: "",
    price: "",
    _id: "",
  });
  const [postResponse, setPostResponse] = useState("");

  const [cartList, setCartList] = useState([]);
  const [isEditing, setIsEditing] = useState(false);

  // fetch products handler
  const fetchProducts = async () => {
    const response = await axios.get("http://localhost:3000/products");

    setProductQuantity(response.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // handle on change
  const handleOnChane = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // handle on submit
  const handleOnSubmit = async (e) => {
    e.preventDefault();

    if (isEditing) {
      handleOnUpdate();
    } else {
      try {
        await axios
          .post("http://localhost:3000/products", formData)
          .then((response) => {
            setPostResponse(response.data.message);
          });
      } catch (error) {
        console.log(error.message);
      }
    }
    setFormData({
      productName: "",
      brand: "",
      image: "",
      price: "",
    });
  };

  //handle on delete
  const handleOnDelete = async (id) => {
    console.log(id);
    try {
      await axios
        .delete(`http://localhost:3000/products/${id}`)
        .then((response) => {
          setPostResponse(response.data.message);
        });
    } catch (error) {
      console.log(error.message);
    }
  };

  //handle on edit
  const handleOnEdit = async (id) => {
    try {
      await axios
        .get(`http://localhost:3000/products/${id}`)
        .then((response) => {
          setIsEditing(true);
          setFormData({
            productName: response.data.productName,
            brand: response.data.brand,
            image: response.data.image,
            price: response.data.price,
            _id: response.data._id,
          });
        });
    } catch (error) {
      console.log(error.message);
    }
  };

  // handle on update
  const handleOnUpdate = async () => {
    try {
      await axios
        .patch(`http://localhost:3000/products/${formData._id}`, formData)
        .then((response) => {
          setPostResponse(response.data.message);
          setIsEditing(false);
        });
    } catch (error) {
      console.log(error.message);
    }
  };

  const handleAddQuantity = (productId, mode) => {
    if (mode === "cart") {
      const newCartList = cartList.map((product) => {
        if (product.id === productId) {
          return { ...product, quantity: product.quantity + 1 };
        }
        return product;
      });
      setCartList(newCartList);
      return;
    } else if (mode === "product") {
      const newProductQuantity = productQuantity.map((product) => {
        if (product.id === productId) {
          return { ...product, quantity: product.quantity + 1 };
        }
        return product;
      });
      setProductQuantity(newProductQuantity);
      return;
    }
  };

  const handleRemoveQuantity = (productId, mode) => {
    if (mode === "cart") {
      const newCartList = cartList.map((product) => {
        if (product.id === productId && product.quantity > 1) {
          return { ...product, quantity: product.quantity - 1 };
        }
        return product;
      });
      setCartList(newCartList);
      return;
    } else if (mode === "product") {
      const newProductQuantity = productQuantity.map((product) => {
        if (product.id === productId && product.quantity > 0) {
          return { ...product, quantity: product.quantity - 1 };
        }
        return product;
      });
      setProductQuantity(newProductQuantity);
      return;
    }
  };

  const handleAddToCart = (productId) => {
    const product = productQuantity.find((product) => product.id === productId);
    const pQuantity = productQuantity.find(
      (product) => product.id === productId
    );
    const newCartList = [...cartList];
    const productInCart = newCartList.find(
      (product) => product.id === productId
    );
    if (productInCart) {
      productInCart.quantity += pQuantity.quantity;
    } else if (pQuantity.quantity === 0) {
      alert(`Please select quantity for ${product.productName}`);
    } else {
      newCartList.push({ ...product, quantity: pQuantity.quantity });
    }
    setCartList(newCartList);
  };

  const handleRemoveFromCart = (productId) => {
    const newCartList = cartList.filter((product) => product.id !== productId);
    setCartList(newCartList);
  };

  const handleClearCart = () => {
    setCartList([]);
  };

  return (
    <div>
      <NavBar quantity={cartList.length} />
      <div className="GroceriesApp-Container">
        <ProductsForm
          {...formData}
          handleOnChane={handleOnChane}
          handleOnSubmit={handleOnSubmit}
          isEditing={isEditing}
        />
        <ProductsContainer
          products={productQuantity}
          handleAddQuantity={handleAddQuantity}
          handleRemoveQuantity={handleRemoveQuantity}
          handleAddToCart={handleAddToCart}
          productQuantity={productQuantity}
          handleOnDelete={handleOnDelete}
          handleOnEdit={handleOnEdit}
        />
        <CartContainer
          cartList={cartList}
          handleRemoveFromCart={handleRemoveFromCart}
          handleAddQuantity={handleAddQuantity}
          handleRemoveQuantity={handleRemoveQuantity}
          handleClearCart={handleClearCart}
        />
      </div>
    </div>
  );
}
