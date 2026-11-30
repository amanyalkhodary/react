
import { useState } from "react";
import ProductCard from "./ProductCard";
import { useLanguage } from "../context/LanguageContext";

function Products({
  products,
  onAddToCart,
  onToggleFavorite,
  favorites,
}) {
  const { t } = useLanguage();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(1000);
  const [rating, setRating] = useState("All");
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("default");

  const filteredProducts = products.filter((product) => {
    const matchesName = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    const matchesPrice = product.price <= Number(maxPrice);

    const matchesRating =
      rating === "All" || product.rating >= Number(rating);

    return (
      matchesName &&
      matchesCategory &&
      matchesPrice &&
      matchesRating
    );
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;

      case "price-high":
        return b.price - a.price;

      case "rating":
        return b.rating - a.rating;

      case "name":
        return a.title.localeCompare(b.title);

      default:
        return 0;
    }
  });

  const inputStyle =
    "rounded-lg border border-gray-300 bg-white p-3 text-gray-900 outline-none focus:border-blue-900 dark:border-gray-600 dark:bg-gray-700 dark:text-white";

  return (
    <section className="mx-auto max-w-7xl px-6 py-12 dark:bg-gray-950">

      <h2 className="mb-8 text-center text-3xl font-bold text-blue-950 dark:text-white">
        {t.products}
      </h2>

   
      <div className="mb-8 grid grid-cols-1 gap-4 rounded-xl bg-white p-5 shadow-md dark:bg-gray-800 sm:grid-cols-2 lg:grid-cols-4">

   
        <input
          type="text"
          placeholder={t.search}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={inputStyle}
        />

  
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className={inputStyle}
        >
          <option value="All">{t.allCategories}</option>
          <option value="Electronics">{t.electronics}</option>
          <option value="Fashion">{t.fashion}</option>
        </select>

     
        <div className="rounded-lg border border-gray-300 p-3 text-gray-900 dark:border-gray-600 dark:text-white">

          <label className="mb-2 block font-medium">
            {t.maxPrice}: ${maxPrice}
          </label>

          <input
            type="range"
            min="0"
            max="1000"
            step="10"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-full accent-blue-950"
          />
        </div>

     
        <select
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          className={inputStyle}
        >
          <option value="All">{t.allRatings}</option>
          <option value="4.5">{t.stars45}</option>
          <option value="4">{t.stars4}</option>
          <option value="3">{t.stars3}</option>
        </select>

      </div>

   
      <div className="mb-6 flex items-center justify-between">

        <p className="text-gray-600 dark:text-gray-300">
          {t.showing} {sortedProducts.length} {t.productsCount}
        </p>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className={inputStyle}
        >
          <option value="default">{t.defaultSorting}</option>
          <option value="price-low">{t.priceLow}</option>
          <option value="price-high">{t.priceHigh}</option>
          <option value="rating">{t.ratingHigh}</option>
          <option value="name">{t.nameAZ}</option>
        </select>

      </div>

      <div className="mb-6 flex justify-end gap-3">

        <button
          onClick={() => setViewMode("grid")}
          className={`rounded-lg px-4 py-2 ${
            viewMode === "grid"
              ? "bg-blue-950 text-white"
              : "bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-200"
          }`}
        >
          ▦ {t.gridView}
        </button>

        <button
          onClick={() => setViewMode("list")}
          className={`rounded-lg px-4 py-2 ${
            viewMode === "list"
              ? "bg-blue-950 text-white"
              : "bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-200"
          }`}
        >
          ☰ {t.listView}
        </button>

      </div>

     
      {sortedProducts.length === 0 ? (
        <p className="py-12 text-center text-gray-500 dark:text-gray-400">
          {t.noProducts}
        </p>
      ) : (
        <div
          className={
            viewMode === "grid"
              ? "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
              : "flex flex-col gap-4"
          }
        >

          {sortedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onToggleFavorite={onToggleFavorite}
              isFavorite={favorites.some(
                (item) => item.id === product.id
              )}
              viewMode={viewMode}
            />
          ))}

        </div>
      )}

    </section>
  );
}

export default Products;
