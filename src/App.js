import { useState } from "react";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import products from "./data/products";

function App() {
  const [cartCount, setCartCount] = useState(0);

  return (
    <div style={{ background: "#f5f5f5", minHeight: "100vh" }}>
      <Navbar cartCount={cartCount} />

      <h2 style={{ textAlign: "center", paddingTop: "20px" }}>Products</h2>

      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "20px", padding: "20px" }}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            category={product.category}
            image={product.image}
            onAddToCart={() => setCartCount(cartCount + 1)}
          />

        ))}
      </div>
    </div>
  );
}

export default App;