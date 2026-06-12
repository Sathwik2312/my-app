import Link from "next/link";

async function getProducts() {
  const res = await fetch("http://localhost:3000/api/products", {
    cache: "no-store",
  });

  return res.json();
}

export default async function ProductsPage() {
  const data = await getProducts();

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-gray-100">

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-12 pb-10">
        <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-3xl p-10 md:p-16 text-white shadow-2xl">
          <h1 className="text-5xl md:text-6xl font-extrabold">
            The Next Generation of Smartphones
          </h1>

          <p className="mt-4 text-lg text-blue-100 max-w-2xl">
            Discover the latest smartphones from top brands with cutting-edge
            technology, powerful performance, stunning cameras, and unbeatable
            deals. Experience the future of mobile innovation with NextGen
            Mobiles.
          </p>

          <button className="mt-8 bg-white text-blue-700 px-8 py-3 rounded-2xl font-bold hover:scale-105 transition">
            Shop Mobiles
          </button>
        </div>
      </section>

      {/* Products */}
      <section className="max-w-7xl mx-auto px-6 pb-16">

        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-4xl font-bold text-gray-800">
              Featured Devices
            </h2>

            <p className="text-gray-500 mt-2">
              {data.products?.length || 0} premium items available
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

          {data.products?.map((product: any) => {
            const price =
              product.masterVariant?.prices?.[0]?.value?.centAmount / 100;

            const discountedPrice =
              product.masterVariant?.prices?.[0]?.discounted?.value?.centAmount / 100;

            const stock =
              product.masterVariant?.availability?.availableQuantity || 0;

            const isOutOfStock = stock <= 0;

            return (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="group"
              >
                <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 h-full border border-gray-100">

                  {/* Image */}
                  <div className="relative overflow-hidden">

                    <img
                      src={product.masterVariant?.images?.[0]?.url}
                      alt={product.name?.["en-US"]}
                      className="w-full h-72 object-cover group-hover:scale-110 transition duration-700"
                    />

                    <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                      SALE IS LIVE
                    </div>

                    <div className="absolute top-4 right-4">
                      {isOutOfStock ? (
                        <span className="bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                          OUT OF STOCK
                        </span>
                      ) : (
                        <span className="bg-green-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                          IN STOCK
                        </span>
                      )}
                    </div>

                  </div>

                  {/* Content */}
                  <div className="p-5">

                    <p className="text-sm text-blue-600 font-semibold mb-2">
                      Premium Device
                    </p>

                    <h2 className="text-xl font-bold text-gray-800 line-clamp-1">
                      {product.name?.["en-US"]}
                    </h2>

                    <p className="text-sm text-gray-500 mt-3 h-12 overflow-hidden">
                      {product.description?.["en-US"] ||
                        "Premium Mobiles crafted with elegance and engineering."}
                    </p>

                    {/* Price */}
                    <div className="mt-5">

                      {discountedPrice ? (
                        <div className="flex items-center gap-3">

                          <span className="text-3xl font-bold text-green-600">
                            ₹{discountedPrice}
                          </span>

                          <span className="text-gray-400 line-through">
                            ₹{price}
                          </span>

                        </div>
                      ) : (
                        <span className="text-3xl font-bold text-green-600">
                          ₹{price}
                        </span>
                      )}

                    </div>

                    {/* Features */}
                    <div className="flex gap-2 mt-4 flex-wrap">

                      <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">
                        Free Delivery
                      </span>

                      <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full">
                        Premium
                      </span>

                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          isOutOfStock
                            ? "bg-red-100 text-red-700"
                            : "bg-green-100 text-green-700"
                        }`}
                      >
                        Stock: {stock}
                      </span>

                    </div>

                    {/* Button */}
                    <button
                      disabled={isOutOfStock}
                      className={`w-full mt-6 py-3 rounded-2xl font-semibold shadow-md transition ${
                        isOutOfStock
                          ? "bg-gray-500 text-white cursor-not-allowed"
                          : "bg-gradient-to-r from-blue-600 to-indigo-600 text-white group-hover:shadow-xl"
                      }`}
                    >
                      {isOutOfStock
                        ? "Out Of Stock"
                        : "View Device →"}
                    </button>

                  </div>

                </div>
              </Link>
            );
          })}

        </div>
      </section>
    </main>
  );
}