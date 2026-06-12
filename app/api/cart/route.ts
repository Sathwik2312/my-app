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
      cart: cart.body,
      lineItems: cart.body.lineItems,
      totalPrice: cart.body.totalPrice,
    });
  } catch (error: any) {
    console.error("GET CART ERROR:", error);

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

    console.log(
      "CART CREATED:",
      response.body.id
    );

    return Response.json({
      success: true,
      id: response.body.id,
      version: response.body.version,
      cart: response.body,
    });
  } catch (error: any) {
    console.error(
      "CREATE CART ERROR:",
      error
    );

    console.error(
      "MESSAGE:",
      error?.message
    );

    console.error(
      "BODY:",
      error?.body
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