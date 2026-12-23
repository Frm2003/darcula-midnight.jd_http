import { IncomingMessage, ServerResponse } from "node:http";
import { ApplicationContext, Component } from "@darcula-midnight.jd/core";

import { HttpMethod } from "../types/index.js";

import Router from "../router/Router.js";

@Component
export default class RequestHandler {
    private readonly router: Router;

    constructor(private readonly context: ApplicationContext) {
        this.router = this.context.get(Router);
    }

    public resolve(req: IncomingMessage): {
        headers: Record<string, string>;
        result: string;
        statusCode: number;
    } {
        const method = Object.values(HttpMethod).find((method) => method === req.method);

        const { target, message, statusCode } = this.router.match(method, req.url);

        
    return {
            headers: {},
            result: "",
            statusCode: statusCode || 200,
        }
    }
} 
