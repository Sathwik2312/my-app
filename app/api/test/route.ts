import { apiRoot } from "@/lib/commercetools";

export async function GET() {
  try {
    const response = await apiRoot.get().execute();

    return Response.json({
      success: true,
      projectKey: response.body.key,
      name: response.body.name,
    });
  } catch (error: any) {
    return Response.json({
      success: false,
      message: error?.message,
      body: error?.body,
    });
  }
}