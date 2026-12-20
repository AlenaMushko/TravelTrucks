# Secret leakage gate

Block the merge when the diff adds a credential. Report each one as **CRITICAL**.

## Flag
- Provider keys: `sk_live_`, `sk-`, `AKIA`, `ghp_`, `xoxb-`, `AIza`.
- Private keys: `-----BEGIN (RSA|EC|OPENSSH) PRIVATE KEY-----`.
- Connection strings with an inline password (`postgres://user:pass@`).
- High-entropy strings (≥ 32 chars) assigned to names like `token`, `secret`,
  `password`, `apiKey`.
- `.env` files, `*.pem`, `id_rsa` added to the repo.
- Secrets written to logs, error messages or analytics events.

## Do not flag
- Obvious placeholders: `changeme`, `xxx`, `<your-key>`, `sk_test_` in docs.
- Reads from `process.env` or a secrets manager.

## Suggestion
Move the value to the environment or the secrets provider, and tell the author
to **rotate** the key: once pushed, it is compromised even if the commit is reverted.
