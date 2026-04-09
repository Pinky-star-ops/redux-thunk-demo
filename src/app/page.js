"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../redux/productSlice";
import { addToCart } from "../redux/cartSlice";

export default function Home() {
  const dispatch = useDispatch();
  const { items, loading } = useSelector((state) => state.products);
  const cart = useSelector((state) => state.cart.items);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Redux Thunk Demo</h1>

      <p className="mb-4">🛒 Cart Items: {cart.length}</p>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {items.slice(0, 6).map((product) => (
            <div
              key={product.id}
              className="border p-4 rounded shadow"
            >
              <h2 className="font-semibold">{product.title}</h2>
              <p className="text-sm text-gray-500">
                ₹{product.price}
              </p>

              <button
                onClick={() => dispatch(addToCart(product))}
                className="mt-2 bg-blue-500 text-white px-3 py-1 rounded"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}