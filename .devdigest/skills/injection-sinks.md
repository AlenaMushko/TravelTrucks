# Injection sinks

Trace user-controlled input to these sinks and flag any path without
parameterisation or an allow-list.

| Sink | Safe pattern |
|---|---|
| SQL (`sql.raw`, string-built queries) | Bound parameters / query builder |
| Shell (`exec`, `spawn` with `shell: true`) | `execFile` with an argv array |
| File paths (`fs.*`, `path.join` with input) | Resolve, then check it stays under the root |
| Outbound URLs (`fetch`, `axios` with input) | Host allow-list (SSRF) |
| HTML (`dangerouslySetInnerHTML`, `innerHTML`) | Escape or sanitise |
| Regex built from input | Escape, or cap length (ReDoS) |

Severity: **CRITICAL** when reachable from an unauthenticated route, otherwise
**WARNING**. Quote the source line and the sink line in the rationale.
