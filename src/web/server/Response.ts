class ResponseBuilder<T> {
    private _body: T | null = null;
    private _status: number = 200;
    private _contentType: string = "application/json";

    public body(body: T | null = null): this {
        this._body = body;
        return this;
    }

    public contentType(contentType: string): this {
        this._contentType = contentType;
        return this;
    }

    public status(status: number = 200): this {
        this._status = status;
        return this;
    }

    public build(): Response<T> {
        return new Response(this._body, this._contentType, this._status);
    }
}

export default class Response<T> {
    private _body: T | null;
    private _contentType: string;
    private _status: number;

    constructor(body: T | null, contentType: string, status: number) {
        this._body = body;
        this._contentType = contentType;
        this._status = status;
    }

    public get body() {
        return this._body;
    }

    public get contentType() {
        return this._contentType;
    }

    public get status() {
        return this._status;
    }

    public static ok<T>(body: T | null): Response<T> {
        return new Response(body, "", 200);
    }

    public static create<T>(body: T | null): Response<T> {
        return new Response(body, "", 201);
    }

    public static badRequest<T>(body: T | null): Response<T> {
        return new Response(body, "", 201);
    }

    public static new<T>() {
        return new ResponseBuilder<T>();
    }
}
