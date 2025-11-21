export default function ProductsForm({
  productName,
  brand,
  image,
  price,
  handleOnChane,
  handleOnSubmit,
}) {
  return (
    <div>
      <form onSubmit={handleOnSubmit}>
        <input
          type="text"
          name="productName"
          id="productName"
          value={productName}
          onChange={handleOnChane}
          placeholder="Please add a product name"
        />
        <br />
        <input
          type="text"
          name="brand"
          id="brand"
          value={brand}
          onChange={handleOnChane}
          placeholder="Please add a brand"
        />
        <br />
        <input
          type="text"
          name="image"
          id="image"
          value={image}
          onChange={handleOnChane}
          placeholder="Please add a image"
        />
        <br />
        <input
          type="text"
          name="price"
          id="price"
          value={price}
          onChange={handleOnChane}
          placeholder="Please add a price"
        />
        <br />

        <button>Submit</button>
      </form>
    </div>
  );
}
