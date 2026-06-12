import { apiRoot } from "@/lib/commercetools";

export async function GET(req: Request) {
try {
const { searchParams } = new URL(req.url);

const cartId = searchParams.get("cartId");

if (!cartId) {
  return Response.json(
    {
      success: false,
      message: "cartId is required",
    },
    {
      status: 400,
    }
  );
}

const cart = await apiRoot
  .carts()
  .withId({ ID: cartId })
  .get()
  .execute();

return Response.json({
  success: true,
  id: cart.body.id,
  version: cart.body.version,
  totalPrice: cart.body.totalPrice,
  lineItems: cart.body.lineItems,
  cart: cart.body,
});


} catch (error: any) {
console.error(
"GET CART ERROR:",
JSON.stringify(error, null, 2)
);

return Response.json(
  {
    success: false,
    message: error?.message,
    body: error?.body,
  },
  {
    status: 500,
  }
);


}
}

export async function POST() {
  try {
    const response = await apiRoot
      .carts()
      .post({
        body: {
          currency: "USD",
          country: "US",
        },
      })
      .execute();

    return Response.json({
      success: true,
      id: response.body.id,
      version: response.body.version,
      cart: response.body,
    });
  } catch (error: any) {
    console.error(
      "CREATE CART ERROR:",
      JSON.stringify(error, null, 2)
    );

    return Response.json(
      {
        success: false,
        message: error?.message,
        body: error?.body,
      },
      {
        status: 500,
      }
    );
  }
}
