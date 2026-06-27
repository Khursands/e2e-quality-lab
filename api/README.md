# API contract tests (TypeScript + Jest)

Contract and schema checks against the public
[JSONPlaceholder](https://jsonplaceholder.typicode.com) REST sandbox, used here
to show how much coverage can live *below* the UI.

- `specs/posts.test.ts` — read paths: collection shape, single resource, 404,
  query filtering, nested resources.
- `specs/mutations.test.ts` — POST/PUT/PATCH/DELETE request/response contracts.
- `support/client.ts` — shared axios client + a `Post` type guard reused as a
  lightweight schema assertion.

```bash
npm install
npm test
API_URL=https://my-mirror.example.com npm test   # point at another host
```
