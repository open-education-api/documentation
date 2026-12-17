# Access control

For identification, authentication and authorisation, see
[Security and IAA](/implementation/security-iaa.md).

## Security implementation guideline

### Server responsibility

All access to data must be controlled and enforced by the server. The
server is responsible for determining which data a client is allowed to
access, enforcing access restrictions consistently and preventing access
to unauthorised data, regardless of request parameters.

Clients must never be able to influence access control decisions through
query parameters, headers or request manipulation.

### Access policies for different clients

Access control should be applied based on the identity and context of the
client, typically distinguishing between:

1. Internal clients: access to broader datasets, still subject to privacy
   constraints.
2. External or third-party clients: access limited to a minimal required
   dataset.
3. Public clients: access restricted to data explicitly classified as public.

Access policies should be centrally defined and consistently enforced.
Access decisions should use the implementor's data classification, as
outlined in [Data classification](/implementation/data-classification.md).
This may distinguish public data,
internal data and sensitive personal data.

### Enforcement

Security must be enforced server-side at all times. The server must:

1. Ignore unauthorised field requests.
2. Never expose restricted data.
3. Ensure consistent behaviour across all endpoints.

Non-public data exposure must always be explicitly authorised. Public data
exposure is allowed by default, but remains controlled by the server.

### Relation to data minimisation

Security determines what a client is allowed to access. Data minimisation
determines what is returned within that allowed scope. Security always
takes precedence.

See [Data minimisation](/specification/convention/data-minimisation.md)
for details of field selection.
