# Security Policy

## Reporting a vulnerability

Do not open a public issue for a suspected vulnerability. Email `security@autype.com` with the
affected skill version, reproduction steps, and impact. Never attach production API keys, OAuth
tokens, signed download URLs, or customer documents.

## Trust model

Agent Skills are instructions and may reference executable tools. Review the installed version
before enabling it. This repository does not bundle API credentials and the `autype-documents` skill
does not grant authority to install software, authenticate, upload data, overwrite files, or perform
unrelated external actions.
