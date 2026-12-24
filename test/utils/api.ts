import { BASE_URL } from "#/config";

type MockResponse = { status?: number; body?: unknown };

export type ApiCall = {
  method: string;
  path: string;
  body: any;
  // * True when the app sent FormData (multipart) rather than JSON
  isFormData: boolean;
  headers: Headers;
};

// Replaces fetch with canned backend responses keyed by "METHOD /path",
// e.g. { "POST /auth/login": { status: 200, body: { ... } } }.
// Returns the list of requests the app made so tests can assert on them.
export const mockApi = (routes: Record<string, MockResponse>) => {
  const calls: ApiCall[] = [];

  jest
    .spyOn(global, "fetch")
    .mockImplementation(
      async (input: RequestInfo | URL, init?: RequestInit) => {
        const request = new Request(input, init);
        const path = request.url.replace(BASE_URL ?? "", "");

        // & whatwg-fetch (the jsdom polyfill) cannot read a FormData body
        // back as text, so take the FormData it was built with directly
        const formData: FormData | undefined =
          init?.body instanceof FormData
            ? init.body
            : (input as { _bodyFormData?: FormData })?._bodyFormData;

        let body: any;
        if (formData) {
          body = Object.fromEntries(formData.entries());
        } else {
          const text = await request.clone().text();
          body = text ? JSON.parse(text) : undefined;
        }

        calls.push({
          method: request.method,
          path,
          body,
          isFormData: Boolean(formData),
          headers: request.headers,
        });

        const route = routes[`${request.method} ${path}`];

        if (!route) {
          return new Response(
            JSON.stringify({
              message: `No mock for ${request.method} ${path}`,
            }),
            { status: 500, headers: { "Content-Type": "application/json" } },
          );
        }

        return new Response(JSON.stringify(route.body ?? {}), {
          status: route.status ?? 200,
          headers: { "Content-Type": "application/json" },
        });
      },
    );

  return calls;
};
