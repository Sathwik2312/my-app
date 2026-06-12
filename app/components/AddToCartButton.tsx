"use client";

import { useState } from "react";
import { useCart } from "../context/CartContext";

type Props = {
  id: string;
  name: string;
  price: number;
  image: string;
};

export default function AddToCartButton({
  id,
  name,
  price,
  image,
}: Props) {
  const { addToCart } = useCart();

  const [loading, setLoading] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAddToCart = async () => {
    try {
      setLoading(true);

      let cartId =
        localStorage.getItem("ctpCartId");

      let cartVersion =
        localStorage.getItem("ctpCartVersion");

      // Create cart if not exists
      if (!cartId) {
        const cartRes = await fetch(
          "/api/cart",
          {
            method: "POST",
          }
        );

        const cartData =
          await cartRes.json();

        console.log(
          "CART RESPONSE:",
          cartData
        );

        if (!cartData.success) {
          alert(
            JSON.stringify(
              cartData,
              null,
              2
            )
          );
          return;
        }

        cartId = String(
          cartData.id
        );

        cartVersion = String(
          cartData.version
        );

        localStorage.setItem(
          "ctpCartId",
          cartId
        );

        localStorage.setItem(
          "ctpCartVersion",
          cartVersion
        );
      }

      const addRes = await fetch(
        "/api/cart/add",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            cartId,
            version:
              Number(cartVersion),
            productId: id,
          }),
        }
      );

      const addData =
        await addRes.json();

      console.log(
        "ADD TO CART RESPONSE:",
        addData
      );

      if (addData.success) {
        localStorage.setItem(
          "ctpCartVersion",
          String(
            addData.cart.version
          )
        );

        addToCart({
          id,
          name,
          price,
          image,
          quantity: 1,
        });

        setAdded(true);

        setTimeout(() => {
          setAdded(false);
        }, 2500);

        alert(
          "✅ Added To Cart"
        );
      } else {
        alert(
          JSON.stringify(
            addData,
            null,
            2
          )
        );

        console.error(
          "ADD TO CART ERROR:",
          addData
        );
      }
    } catch (error: any) {
      console.error(
        "ADD TO CART ERROR:",
        error
      );

      alert(
        error?.message ||
          "Add To Cart Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleAddToCart}
      disabled={loading}
      className={`px-10 py-4 rounded-2xl font-bold text-white
      shadow-lg transition-all duration-300
      hover:shadow-2xl hover:scale-105
      disabled:opacity-70 disabled:cursor-not-allowed
      ${
        added
          ? "bg-green-600"
          : "bg-blue-600 hover:bg-blue-700"
      }`}
    >
      {loading
        ? "Adding..."
        : added
        ? "✓ Added To Cart"
        : "🛒 Add To Cart"}
    </button>
  );
}