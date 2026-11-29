# Security Policy

## Supported versions

The `main` branch is the supported development line.

## Reporting a vulnerability

Please do not publish an exploit in a public issue.

Open a private security report through GitHub Security Advisories for this repository. Include:

- Affected file or SDK action
- Reproduction steps
- Expected and actual behavior
- Potential impact
- Suggested mitigation, if available

Security reports should avoid including API keys or credentials.

## Design boundaries

The SDK must not execute shell input supplied by users. External URLs are restricted to the feature's protocol and, where implemented, private-network protections. Media providers must fail explicitly instead of emitting placeholders.
