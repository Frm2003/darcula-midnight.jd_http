import { DefaultClass } from "@darcula-midnight.jd/core";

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

export type RouteMatch = {
    message?: string;
    target?: RouteTarget;
    statusCode?: number;
};

export type RouteOptions = {
    httpMethod: HttpMethod;
    path?: string;
};

export type RouteTarget = {
    clazz: DefaultClass;
    method: string | symbol;
    statusCode?: number;
};
