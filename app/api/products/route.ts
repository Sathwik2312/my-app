import { apiRoot } from "@/lib/commercetools";

export async function GET() {
  try {
    const response = await apiRoot
      .productProjections()
      .get({
        queryArgs: {
          limit: 500, // fetch more products
        },
      })
      .execute();

    console.log("PRODUCT COUNT:", response.body.count);
    console.log("RESULTS RETURNED:", response.body.results.length);

    return Response.json({
      success: true,
      count: response.body.count,
      products: response.body.results,
    });
  } catch (error: any) {
    console.error(error);

    return Response.json({
      success: false,
      message: error?.message,
    });
  }
}