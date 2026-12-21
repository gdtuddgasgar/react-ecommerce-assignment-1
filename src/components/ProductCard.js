function ProductCard({ name, price, category, image, onAddToCart }) {
  return (
    <div style={{ border: "1px solid #ddd", borderRadius: "10px", padding: "15px", width: "220px", textAlign: "center", background: "white" }}>
      <img src={image} alt={name} style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "8px" }} />
      <h3>{name}</h3>
      <p style={{ color: "gray" }}>{category}</p>
      <p style={{ fontWeight: "bold" }}>₹{price.toLocaleString("en-IN")}</p>
      <button onClick={onAddToCart} style={{ background: "black", color: "white", padding: "8px 15px", border: "none", borderRadius: "5px", cursor: "pointer" }}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;