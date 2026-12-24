import { ApplicationContext, ClassLoader, Component } from "@darcula-midnight.jd/core";

import {
    Handler,
    HttpMethod,
    Instance,
    RouteDefinition,
    RouteTarget,
} from "../types/index.js";

import { HttpException } from "../server/HttpException.js";

ClassLoader.add(import.meta.url);

class RouteNode {
    public name: string;
    public segments: Map<string, RouteNode>;
    public handlers: Map<HttpMethod, RouteTarget>;

    constructor(name: string) {
        this.name = name;
        this.segments = new Map();
        this.handlers = new Map();
    }
}

@Component
export default class Router {
    private root = new Map<string, RouteNode>();

    constructor(private readonly context: ApplicationContext) {}

    public match(method?: HttpMethod, path: string = ""): Handler {
        if (!method) throw new HttpException(405, "Method Not Allowed.");

        const segments = this.normalize(path);

        let currentLevel = this.root,
            currentNode: RouteNode | undefined;

        for (const segment of segments) {
            let node = currentLevel.get(segment);

            if (!node) throw new HttpException(404, "Not Found.");

            currentNode = node;
        }

        const target = currentNode!.handlers.get(method);
        
        if (!target) throw new HttpException(405, "Method Not Allowed.");

        return this.context.get<Instance>(target.clazz)[target.method];
    }

    public registerAll(routes: RouteDefinition[]): void {
        for (const route of routes) {
            this.register(route);
        }
    }

    public register({ httpMethod, path, target }: RouteDefinition): void {
        const segments = this.normalize(path);

        let currentLevel = this.root,
            currentNode: RouteNode | undefined;

        for (const segment of segments) {
            let node = currentLevel.get(segment);

            if (!node) {
                node = new RouteNode(segment);
                currentLevel.set(segment, node);
            }

            currentNode = node;
            currentLevel = node.segments;
        }

        if (currentNode!.handlers.has(httpMethod))
            throw new Error(
                `Router has encountered a conflict on ${target.clazz.name}.${target.method.toString()}`,
            );

        currentNode!.handlers.set(httpMethod, target);
    }

    private normalize(path: string): string[] {
        const segments = path.split("/").filter(Boolean);

        if (segments.length <= 0) return ["/"];

        return segments;
    }
}
