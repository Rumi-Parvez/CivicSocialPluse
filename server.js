import next from "next";
import { createServer } from "node:http";

process.env.NODE_ENV = "production";

try {
  const port = Number.parseInt(process.env.PORT ?? "", 10);

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("A valid port must be provided by the hosting environment in PORT.");
  }

  const app = next({ dev: false });
  const handle = app.getRequestHandler();

  await app.prepare();

  const server = createServer((request, response) => {
    handle(request, response);
  });

  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(port, () => {
      server.off("error", reject);
      resolve();
    });
  });

  console.log(`Next.js production server listening on port ${port}`);
} catch (error) {
  console.error("Failed to start the Next.js production server:", error);
  process.exitCode = 1;
}
