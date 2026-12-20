# Lethal trifecta

Flag an AI-agent flow that combines all three of:

1. **Untrusted input**: PR text, issue bodies, web pages, email, tool output.
2. **Access to private data**: secrets, the DB, private repos, user records.
3. **An exfiltration channel**: outbound HTTP, rendered links or images,
   writes to a public place, emails.

Any two are fine. All three in one flow let a prompt injection steal data.

## How to report
- Severity **CRITICAL**, one finding per flow.
- Name each leg with the file and line where it enters the flow.
- Suggest cutting one leg: drop the outbound channel, gate it behind human
  approval, or strip private data before untrusted content is processed.

## Do not flag
- Ordinary access control on sensitive data with no untrusted input.
- Untrusted input that only reaches a sandbox with no private data.
