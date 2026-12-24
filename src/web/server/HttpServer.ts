import { createServer, Server } from "http";
import { ClassLoader, Component } from "@darcula-midnight.jd/core";

import RequestHandler from "./RequestHandler.js";
import { HttpException } from "./HttpException.js";

ClassLoader.add(import.meta.url);

@Component
export default class HttpServer {
    private server: Server;

    constructor(private readonly requestHandler: RequestHandler) {
        this.server = createServer(async (req, res) => {
            try {
                const { body, contentType, status } =
                    await this.requestHandler.resolve(req);

                res.writeHead(status, {
                    "content-type": contentType,
                });

                res.end(JSON.stringify(body));
            } catch (e) {
                const err = e as HttpException;

                res.writeHead(err.statusCode, {
                    "content-type": "text/plain",
                });

                res.end(err.message);
            }
        });
    }

    public async start(): Promise<void> {
        const PORT = Number(process.env.PORT) || 3000;

        this.server.on("request", (req) => {
            console.log(`[${req.method}] ${req.url}`);
        });

        this.server.listen(PORT, "0.0.0.0", () => {
            console.log(`Http Server running on: ${PORT}`);
        });
    }
}
