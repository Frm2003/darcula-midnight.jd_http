import { DefaultClass } from "@darcula-midnight.jd/core";

import Response from "../server/Response.js";

export type Instance = Record<string | symbol, () => any | Promise<any>>;

export type Handler = () => Response<any> | Promise<Response<any>>;

export enum HttpMethod {
    DELETE = "DELETE",
    GET = "GET",
    POST = "POST",
    PUT = "PUT",
}

export type RouteDefinition = {
    httpMethod: HttpMethod;
    path: string;
    target: RouteTarget;
};

export type RouteOptions = {
    httpMethod: HttpMethod;
    path?: string;
};

export type RouteTarget = {
    clazz: DefaultClass;
    method: string | symbol;
};
