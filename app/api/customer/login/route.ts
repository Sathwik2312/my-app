import { apiRoot } from "@/lib/commercetools";

export async function POST(
  req: Request
) {
  try {
    const { email, password } =
      await req.json();

    const response =
      await apiRoot
        .customers()
        .get({
          queryArgs: {
            where: `email="${email}"`,
          },
        })
        .execute();

    const customer =
      response.body.results[0];

    if (!customer) {
      return Response.json({
        success: false,
      });
    }

    return Response.json({
      success: true,
      customer,
    });
  } catch (error) {
    return Response.json({
      success: false,
    });
  }
}