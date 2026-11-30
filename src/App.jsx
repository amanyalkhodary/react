
import { useEffect, useState } from "react";

import Header from "./components/Header";
import Products from "./components/Products";
import products from "./data/products";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { ThemeProvider } from "./context/ThemeContext";

function App() {
  const [cart, setCart] = useState(() =>
    JSON.parse(localStorage.getItem("cart")) || []
  );

  const [favorites, setFavorites] = useState(() =>
    JSON.parse(localStorage.getItem("favorites")) || []
  );

 
  const handleAddToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);

    toast.success(`${product.title} added to cart`);
  };


  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [cart, favorites]);

  const handleToggleFavorite = (product) => {
    const isFavorite = favorites.some(
      (item) => item.id === product.id
    );

    if (isFavorite) {
      setFavorites((prevFavorites) =>
        prevFavorites.filter(
          (item) => item.id !== product.id
        )
      );

      toast.info("Removed from favorites");
    } else {
      setFavorites((prevFavorites) => [
        ...prevFavorites,
        product,
      ]);

      toast.success("Added to favorites");
    }
  };

  const handleDeleteCart = (productId) => {
    setCart((prevCart) => {
      const index = prevCart.findIndex(
        (item) => item.id === productId
      );

      if (index === -1) return prevCart;

      return prevCart.filter(
        (_, itemIndex) => itemIndex !== index
      );
    });

    toast.warning("Product removed from cart");
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gray-50 transition-colors duration-300 dark:bg-gray-950">

        <Header
          cart={cart}
          favorites={favorites}
          onDeleteCart={handleDeleteCart}
        />

        <Products
          products={products}
          onAddToCart={handleAddToCart}
          onToggleFavorite={handleToggleFavorite}
          favorites={favorites}
        />

        <ToastContainer position="top-right" />

      </div>
    </ThemeProvider>
  );
}

export default App;
