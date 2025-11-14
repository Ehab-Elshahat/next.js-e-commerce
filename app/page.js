/** @format */
"use client";

import Loading from "@/components/loading";
import ProductCard from "@/components/ProductCard";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ShoppingBasket } from "lucide-react";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [category, setCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const router = useRouter();

  // Fetch All Products
  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  // Filter by category
  useEffect(() => {
    if (category === "all") {
      setFiltered(products);
    } else {
      setFiltered(products.filter((p) => p.category === category));
    }
  }, [category, products]);

  // Extract categories
  const categories = ["all", ...new Set(products.map((p) => p.category))];

 

  // If Loading

  if (loading) return <Loading />;

  return (
    <section>
      {/* Title page */}
      <div className="flex items-center gap-2 text-3xl text-blue-500 my-6 font-bold   dark:text-white">
        <ShoppingBasket />
        <h1>Products</h1>
      </div>

      <div className="my-6 flex flex-col sm:flex-row gap-3">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-xl border transition-colors capitalize
              ${
                category === cat
                  ? "bg-blue-600 text-white border-blue-600"
                  : "border-gray-300 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
              }`}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-6 mb-6">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}


// Change color btn about page