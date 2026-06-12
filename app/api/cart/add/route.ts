import { apiRoot } from "@/lib/commercetools";

export async function POST(req: Request) {
  try {
    const { cartId, version, productId } =
      await req.json();

    const response = await apiRoot
      .carts()
      .withId({ ID: cartId })
      .post({
        body: {
          version,
          actions: [
            {
              action: "addLineItem",
              productId,
              quantity: 1,
            },
          ],
        },
      })
      .execute();

    return Response.json({
      success: true,
      cart: response.body,
    });
  } catch (error: any) {
  console.error(
    "FULL ERROR:",
    JSON.stringify(error, null, 2)
  );

  return Response.json(
    {
      success: false,
      message: error?.message,
      body: error?.body,
    },
    { status: 500 }
  );
}
}