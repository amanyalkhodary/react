
import { useLanguage } from "../context/LanguageContext";

function ProductCard({
  product,
  onAddToCart,
  onToggleFavorite,
  isFavorite,
  viewMode,
}) {
  const { t } = useLanguage();

  return (
    <article
      className={`group overflow-hidden rounded-xl bg-white shadow-sm transition hover:shadow-lg dark:bg-gray-800 ${
        viewMode === "grid"
          ? "flex flex-col hover:-translate-y-1"
          : "flex flex-col sm:flex-row"
      }`}
    >
   
      <div
        className={`relative overflow-hidden bg-gray-100 dark:bg-gray-700 ${
          viewMode === "grid"
            ? "aspect-square"
            : "h-56 sm:h-auto sm:w-64 sm:shrink-0"
        }`}
      >
        <img
          src={product.image}
          alt={product.imageAlt}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </div>

     
      <div className="flex flex-1 flex-col gap-3 p-4">

        <span className="w-fit rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-900 dark:bg-blue-900 dark:text-blue-100">
          {product.category === "Electronics"
            ? t.electronics
            : product.category === "Fashion"
            ? t.fashion
            : product.category}
        </span>

        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
          {product.title}
        </h3>

     
        <div className="flex items-center gap-2">
          <span className="text-yellow-500">
            {"★".repeat(Math.floor(product.rating))}
            {"☆".repeat(5 - Math.floor(product.rating))}
          </span>

          <span className="text-sm text-gray-600 dark:text-gray-300">
            {product.rating}/5
          </span>
        </div>

        <p className="text-xl font-bold text-blue-950 dark:text-blue-300">
          ${product.price}
        </p>

     
        <div className="mt-auto flex flex-col gap-2 sm:flex-row">

          <button
            onClick={() => onAddToCart(product)}
            className="rounded-lg bg-blue-950 px-4 py-2 text-white transition hover:bg-blue-800 dark:bg-blue-700 dark:hover:bg-blue-600"
          >
            {t.addToCart}
          </button>

          <button
            onClick={() => onToggleFavorite(product)}
            className={`rounded-lg px-4 py-2 transition ${
              isFavorite
                ? "bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-200"
                : "bg-gray-100 text-gray-700 hover:bg-red-50 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
            }`}
          >
            {isFavorite
              ? t.removeFavorite
              : t.addFavorite}
          </button>

        </div>
      </div>
    </article>
  );
}

export default ProductCard;
