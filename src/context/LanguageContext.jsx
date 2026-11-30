
import { createContext, useContext, useState, useEffect } from "react";

const LanguageContext = createContext();

const translations = {
  en: {
    products: "Our Products",
    search: "Search by name...",
    allCategories: "All Categories",
    electronics: "Electronics",
    fashion: "Fashion",
    maxPrice: "Max Price",
    allRatings: "All Ratings",
    stars45: "4.5 Stars & Up", 
    stars4: "4 Stars & Up",
    stars3: "3 Stars & Up",
    showing: "Showing",
    productsCount: "products",
    defaultSorting: "Default Sorting",
    priceLow: "Price: Low to High",
    priceHigh: "Price: High to Low",
    ratingHigh: "Rating: Highest First",
    nameAZ: "Name: A-Z",
    gridView: "Grid View",
    listView: "List View",
    noProducts: "No products found.",
    addToCart: "Add To Cart",
    addFavorite: "♡ Add Favorite",
    removeFavorite: "♥ Remove Favorite",
  },

  ar: {
    products: "منتجاتنا",
    search: "ابحث عن منتج...",
    allCategories: "جميع التصنيفات",
    electronics: "إلكترونيات",
    fashion: "أزياء",
    maxPrice: "أعلى سعر",
    allRatings: "جميع التقييمات",
    stars45: "4.5 نجوم فأكثر",
    stars4: "4 نجوم فأكثر",
    stars3: "3 نجوم فأكثر",
    showing: "عرض",
    productsCount: "منتج",
    defaultSorting: "الترتيب الافتراضي",
    priceLow: "السعر: من الأقل للأعلى",
    priceHigh: "السعر: من الأعلى للأقل",
    ratingHigh: "الأعلى تقييماً أولاً",
    nameAZ: "الاسم: أ - ي",
    gridView: "عرض شبكي",
    listView: "عرض قائمة",
    noProducts: "لا توجد منتجات.",
    addToCart: "أضف إلى السلة",
    addFavorite: "♡ أضف للمفضلة",
    removeFavorite: "♥ إزالة من المفضلة",
  },
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(
    () => localStorage.getItem("language") || "en"
  );

  useEffect(() => {
    localStorage.setItem("language", language);
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "ar" : "en"));
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        toggleLanguage,
        t: translations[language],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
