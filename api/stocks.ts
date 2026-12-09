import type { IncomingMessage, ServerResponse } from "node:http";
import { yahooStocksMiddleware } from "../src/server/yahooStocksMiddleware";

const handler = yahooStocksMiddleware();

export default async function (req: IncomingMessage, res: ServerResponse) {
  req.url = "/api/stocks";
  await handler(req, res, () => {
    res.statusCode = 404;
    res.end(JSON.stringify({ error: "Not found" }));
  });
}
