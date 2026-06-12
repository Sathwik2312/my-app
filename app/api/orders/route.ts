import { apiRoot } from "@/lib/commercetools";

export async function GET() {
  try {
    const response = await apiRoot
      .orders()
      .get()
      .execute();

    return Response.json({
      success: true,
      orders: response.body.results,
    });
  } catch (error: any) {
    console.error("ORDERS ERROR:", error);

    return Response.json(
      {
        success: false,
        message: error.message,
      },
      {
        status: 500,
      }
    );
  }
}