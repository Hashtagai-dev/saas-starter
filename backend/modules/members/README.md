# members module
- Roles: `owner` (everything, including delete org and transfer ownership), `admin` (members,
  settings, API keys), `member` (product), `billing` (billing pages only).
- Invariant: an organization always has at least one owner. Enforce in the service **and** test it.
- Invitations: `examples/invitations.service.ts`.
