import { ClassLoader, Component } from "@darcula-midnight.jd/core";

import Router from "../router/Router.js";
import { HttpMethod } from "../types/index.js";

ClassLoader.add(import.meta.url);

@Component
export default class RequestHandler {
    constructor(private readonly router: Router) {}

    public async resolve({ method, url }: { method?: string; url?: string }): Promise<{
        body: any;
        contentType: string;
        status: number;
    }> {
        const validHttpMethod = Object.values(HttpMethod)
            .filter((httpMethod) => httpMethod == method)
            .find(Boolean);

        const handler = this.router.match(validHttpMethod, url);

        const { body, contentType, status } = await handler();

        return {
            body,
            contentType,
            status,
        };
    }
}
