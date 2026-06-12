import { apiRoot } from "@/lib/commercetools";

export async function POST(req: Request) {
  try {
    const { cartId, version } = await req.json();

    const response = await apiRoot
      .orders()
      .post({
        body: {
          cart: {
            id: cartId,
            typeId: "cart",
          },
          version,
        },
      })
      .execute();

    return Response.json({
      success: true,
      order: response.body,
    });
  } catch (error: any) {
    return Response.json({
      success: false,
      message: error.message,
    });
  }
}