
import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";

function Header({ cart, favorites, onDeleteCart }) {
  const [isCartOpen, setIsCartOpen] = useState(false);

  const { language, toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  return (
    <header
    className="sticky top-0 z-50 flex items-center justify-between bg-blue-950 px-6 py-5 text-white shadow-lg dark:bg-gray-900"
    >
      <h1 className="text-2xl font-bold">
        My Store
      </h1>

      <div className="flex items-center gap-4">


        <button
          onClick={toggleLanguage}
          className="rounded-lg border border-white px-4 py-2 font-semibold transition hover:bg-white hover:text-blue-950"
        >
          {language === "en" ? "العربية" : "English"}
        </button>


        <button
          onClick={toggleTheme}
          className="rounded-lg border border-white px-4 py-2 font-semibold transition hover:bg-white hover:text-blue-950"

        >
          {theme === "light" ? "🌙" : "☀️"}

        </button>



        <span className="font-medium">
          ♥ {language === "en" ? "Favorites" : "المفضلة"} ({favorites.length})
        </span>


        <div className="relative">
          <button
            onClick={() => setIsCartOpen(!isCartOpen)}
            className="rounded-lg bg-white px-4 py-2 font-semibold text-blue-950 hover:bg-gray-100"
          >
            {language === "en" ? "Cart" : "السلة"} ({cart.length})
          </button>

          {isCartOpen && (
            <div
              className={`absolute top-13 w-80 rounded-xl bg-white p-5 text-gray-800 shadow-xl ${language === "ar" ? "left-0" : "right-0"
                }`}
            >
              <h3 className="mb-4 text-lg font-bold">
                {language === "en" ? "Shopping Cart" : "سلة التسوق"}
              </h3>

              {cart.length === 0 ? (
                <p className="text-gray-500">
                  {language === "en"
                    ? "Your cart is empty"
                    : "سلة التسوق فارغة"}
                </p>
              ) : (
                <div className="space-y-3">
                  {cart.map((item, index) => (
                    <div
                      key={`${item.id}-${index}`}
                      className="flex items-center justify-between gap-2 border-b pb-3"
                    >
                      <div>
                        <p className="font-semibold">
                          {item.title}
                        </p>

                        <p className="text-sm text-gray-500">
                          ${item.price}
                        </p>
                      </div>

                      <button
                        onClick={() => onDeleteCart(item.id)}
                        className="rounded bg-red-100 px-3 py-1 text-sm text-red-600 hover:bg-red-200"
                      >
                        {language === "en" ? "Delete" : "حذف"}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

      </div>
    </header>
  );
}

export default Header;
