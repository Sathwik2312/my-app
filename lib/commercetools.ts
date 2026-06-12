import { ClientBuilder } from "@commercetools/sdk-client-v2";
import { createApiBuilderFromCtpClient } from "@commercetools/platform-sdk";

const projectKey = process.env.CTP_PROJECT_KEY!;

const ctpClient = new ClientBuilder()
  .withClientCredentialsFlow({
    host: process.env.CTP_AUTH_URL!,
    projectKey,
    credentials: {
      clientId: process.env.CTP_CLIENT_ID!,
      clientSecret: process.env.CTP_CLIENT_SECRET!,
    },
    scopes: [process.env.CTP_SCOPES!],
    fetch,
  })
  .withHttpMiddleware({
    host: process.env.CTP_API_URL!,
    fetch,
  })
  .build();

export const apiRoot = createApiBuilderFromCtpClient(
  ctpClient
).withProjectKey({
  projectKey,
});

console.log("PROJECT KEY:", process.env.CTP_PROJECT_KEY);
console.log("API URL:", process.env.CTP_API_URL);