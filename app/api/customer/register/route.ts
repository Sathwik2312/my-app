import { apiRoot } from "@/lib/commercetools";

export async function POST(req: Request) {
  try {
    const { firstName, email, password } =
      await req.json();

    const customer = await apiRoot
      .customers()
      .post({
        body: {
          firstName,
          email,
          password,
        },
      })
      .execute();

    return Response.json({
      success: true,
      customer: customer.body,
    });
  } catch (error: any) {
    console.error(
      "REGISTER ERROR:",
      JSON.stringify(error, null, 2)
    );

    return Response.json({
      success: false,
      message: error?.message,
      statusCode: error?.statusCode,
      body: error?.body,
    });
  }
}