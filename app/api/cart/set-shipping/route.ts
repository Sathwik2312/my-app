import { apiRoot } from "@/lib/commercetools";

export async function POST(req: Request) {
  try {
    const {
      cartId,
      version,
      address,
    } = await req.json();

    const response = await apiRoot
      .carts()
      .withId({ ID: cartId })
      .post({
        body: {
          version,
          actions: [
            {
              action:
                "setShippingAddress",
              address: {
                firstName:
                  address.fullName,
                streetName:
                  address.address,
                city:
                  address.city,
                postalCode:
                  address.pincode,
                country: "US",
              },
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
    return Response.json({
      success: false,
      message: error.message,
    });
  }
}