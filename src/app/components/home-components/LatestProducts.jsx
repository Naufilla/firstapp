import React from "react";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 2499,
    oldPrice: 3499,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
  },
  {
    id: 2,
    name: "Classic Wrist Watch",
    category: "Accessories",
    price: 1899,
    oldPrice: 2599,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
  },
  {
    id: 3,
    name: "Premium Sneakers",
    category: "Footwear",
    price: 2999,
    oldPrice: 3999,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
  },
  {
    id: 4,
    name: "Modern Backpack",
    category: "Lifestyle",
    price: 1599,
    oldPrice: 2199,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
  },
];

export default function LatestProducts() {
  return (
    <section className="bg-gray-50 px-6 py-20">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[4px] text-purple-600">
            Our Collection
          </p>

          <h2 className="text-3xl font-bold text-gray-900 md:text-5xl">
            Latest Products
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-gray-500">
            Discover our latest collection of handpicked products, designed to
            bring style and quality into your everyday life.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="group overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              {/* Product Image */}
              <div className="relative overflow-hidden bg-gray-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-64 w-full object-cover transition duration-500 group-hover:scale-110"
                />

                <span className="absolute left-4 top-4 rounded-full bg-purple-600 px-3 py-1 text-xs font-semibold text-white">
                  New
                </span>
              </div>

              {/* Product Details */}
              <div className="p-5">
                <p className="text-sm text-gray-400">{product.category}</p>

                <h3 className="mt-2 text-lg font-semibold text-gray-900">
                  {product.name}
                </h3>

                <div className="mt-2 flex items-center gap-1 text-sm text-yellow-500">
                  ★ {product.rating}
                </div>

                <div className="mt-4 flex items-center gap-3">
                  <span className="text-xl font-bold text-gray-900">
                    ₹{product.price}
                  </span>

                  <span className="text-sm text-gray-400 line-through">
                    ₹{product.oldPrice}
                  </span>
                </div>

                <button className="mt-5 w-full rounded-lg bg-gray-900 py-3 font-semibold text-white transition hover:bg-purple-600">
                  View Product
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
