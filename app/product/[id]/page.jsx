/** @format */



import AddToCartBtn from "@/components/AddToCartBtn";
import React from "react";

async function getProduct(id) {
  const response = await fetch(`https://fakestoreapi.com/products/${id}`);
  return response.json();
}

async function ProductDetails({ params }) {
  const product = await getProduct(params.id);
  
 
  return (
    <section className="container mx-auto p-6 ">
      <h1 className="text-3xl text-center font-bold  text-blue-500 my-6 dark:text-white">
        Product Details
      </h1>
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-96 object-contain rounded-lg"
        />
        <div>
          <h1 className="text-3xl font-bold mb-4 dark:text-white">
            {product.title}
          </h1>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            {product.description}
          </p>

          <p className="text-2xl font-semibold text-blue-600 mb-4">
            ${product.price}
          </p>
          <AddToCartBtn id={product} product={product} />
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;
