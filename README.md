# PR #12408: unreadable HTTP credential records

Source revision: `bd6af59cfafce0b44bec4e894098d0fdbcc7744c`.

These captures render the actual full App/Config interface from the source revision at desktop 1280x900 and narrow 390x844. Only API responses are mocked, with synthetic aliases and no real credentials. This is browser presentation/interaction evidence, not a claim of an authenticated live gateway deployment.

Both widths show a healthy alias alongside an unreadable alias. The unreadable alias offers deletion only; deletion requires confirmation, sends exactly the named delete mutation and leaves the healthy alias visible. No JavaScript page errors were observed. The capture script records the API fixture and checks in `http-capture-result.json`; its local browser/Vite paths must be adapted to reproduce.

- [Desktop catalog](desktop-http-unreadable.png)
- [Desktop delete confirmation](desktop-http-confirm-delete.png)
- [Narrow catalog](mobile-http-unreadable.png)
- [Narrow delete confirmation](mobile-http-confirm-delete.png)

Complementary validation: 14 real gateway tests passed, including the new unreadable-record, deletion and missing-alias status regression; the HTTP credential component regression and generated-API TypeScript check passed. The gateway tests exercised the production router and encrypted temporary-file storage.
