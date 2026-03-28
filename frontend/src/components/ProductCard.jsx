const ProductCard = ({ product, addToCart }) => {
  return (
    <div className="card">
      <div>
        <img src={product.image} alt={product.name} />
        <h4>{product.name}</h4>
        <p>${product.price}</p>
      </div>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
};

export default ProductCard;
