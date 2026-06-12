import AddToCartButton from "@/app/components/AddToCartButton";

async function getProduct(id: string) {
  const res = await fetch("http://localhost:3000/api/products", {
    cache: "no-store",
  });

  const data = await res.json();

  if (!data.products) {
    console.error("Products not found:", data);
    return null;
  }

  console.log("URL ID:", id);

const product = data.products.find(
  (p: any) => p.id === id
);

console.log("FOUND PRODUCT:", product);

return product;
}

export default async function ProductDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const product = await getProduct(id);

  if (!product) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-slate-950">
        <h1 className="text-3xl font-bold text-white">
          Product Not Found
        </h1>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(79,70,229,0.35),transparent_40%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.25),transparent_40%),#020617] py-12 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl overflow-hidden">
          <div className="grid lg:grid-cols-2">

            {/* Product Image */}
            <div className="relative bg-slate-900 p-8 flex items-center justify-center">

              <span className="absolute top-6 left-6 bg-red-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow">
                🔥 Bestseller
              </span>

              <img
                src={product.masterVariant?.images?.[0]?.url}
                alt={product.name?.["en-US"]}
                className="w-full max-w-xl rounded-3xl shadow-[0_0_40px_rgba(99,102,241,0.35)] hover:scale-105 transition duration-500"
              />
            </div>

            {/* Product Details */}
            <div className="p-10 lg:p-14">

              <div className="text-indigo-400 font-semibold mb-3">
                Premium Devices
              </div>

              <h1 className="text-5xl font-extrabold text-white leading-tight">
                {product.name?.["en-US"]}
              </h1>

              <div className="flex items-center gap-3 mt-4">
                <div className="text-yellow-500 text-xl">
                  ⭐⭐⭐⭐⭐
                </div>

                <span className="text-gray-300">
                  4.8 (1,240 Reviews)
                </span>
              </div>

              {/* Price */}
              <div className="mt-8 flex items-center gap-4">

                <span className="text-5xl font-bold text-green-400">
                  ₹
                  {product.masterVariant?.prices?.[0]?.discounted?.value
                    ?.centAmount
                    ? product.masterVariant.prices[0].discounted.value
                        .centAmount / 100
                    : product.masterVariant?.prices?.[0]?.value
                        ?.centAmount / 100}
                </span>

                {product.masterVariant?.prices?.[0]?.discounted && (
                  <span className="text-2xl text-gray-500 line-through">
                    ₹
                    {product.masterVariant?.prices?.[0]?.value
                      ?.centAmount / 100}
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="mt-8 text-gray-300 leading-8 text-lg">
                {product.description?.["en-US"]}
              </p>

              {/* Features */}
              <div className="grid grid-cols-2 gap-4 mt-10">

                <div className="bg-green-500/10 border border-green-500/20 p-4 rounded-2xl">
                  <h3 className="font-bold text-green-400">
                    🚚 Free Delivery
                  </h3>
                  <p className="text-sm text-gray-400 mt-1">
                    Delivered in 2-3 days
                  </p>
                </div>

                <div className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-2xl">
                  <h3 className="font-bold text-blue-400">
                    ↩ Easy Returns
                  </h3>
                  <p className="text-sm text-gray-400 mt-1">
                    7-day return policy
                  </p>
                </div>

                <div className="bg-purple-500/10 border border-purple-500/20 p-4 rounded-2xl">
                  <h3 className="font-bold text-purple-400">
                    🛡 Warranty
                  </h3>
                  <p className="text-sm text-gray-400 mt-1">
                    1 Year Coverage
                  </p>
                </div>

                <div className="bg-orange-500/10 border border-orange-500/20 p-4 rounded-2xl">
                  <h3 className="font-bold text-orange-400">
                    ⭐ Premium Quality
                  </h3>
                  <p className="text-sm text-gray-400 mt-1">
                    AI Powered
                  </p>
                </div>

              </div>

              {/* Stock */}
              <div className="mt-8">
                <span className="bg-green-500/20 text-green-400 px-5 py-2 rounded-full font-semibold border border-green-500/30">
                  ✓ In Stock
                </span>
              </div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mt-10">

                <AddToCartButton
                  id={product.id}
                  name={product.name?.["en-US"]}
                  price={
                    product.masterVariant?.prices?.[0]?.value
                      ?.centAmount / 100
                  }
                  image={
                    product.masterVariant?.images?.[0]?.url
                  }
                />

                <button className="bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 hover:scale-105 text-white px-10 py-4 rounded-2xl font-bold shadow-xl transition-all duration-300">
                  Buy Now ⚡
                </button>

              </div>

              {/* Trust Badges */}
              <div className="mt-12 border-t border-white/10 pt-8">

                <div className="flex flex-wrap gap-6 text-gray-300 text-sm">

                  <span>🔒 Secure Payment</span>

                  <span>🚚 Fast Shipping</span>

                  <span>💳 Easy Checkout</span>

                  <span>⭐ Trusted Brand</span>

                </div>

              </div>

            </div>
          </div>
        </div>

      </div>
    </main>
  );
}