# Service endpoint

The service endpoint provides information about an OEAPI implementation
and its supported capabilities.

Clients can use this endpoint to discover which operations, consumers and
expansions are supported before requesting data.

## Retrieving service metadata

Send a `GET` request to the root of the OEAPI implementation.

```http
GET /
Accept: application/vnd.oeapi+json;version=6.0
```

The server returns a `Service` object containing information about the
implementation.

## Service information

The following attributes provide general information about the service:

- `contactEmail`: the email address of the service owner.
- `specification`: the URL of the OpenAPI specification.
- `documentation`: the URL of the API documentation, including general
  terms and the privacy statement.

Both `contactEmail` and `specification` are mandatory.

## Discovering supported consumers

The `supportedConsumers` attribute lists the consumers supported by the
implementation.

Each entry contains:

- `consumerKey`: the identifier of the consumer.
- `version`: the supported version of the consumer.

Clients can use this information to determine which consumer versions
are available before requesting consumer-specific data.

When selecting a consumer version, also check whether it is compatible
with the requested OEAPI version.

## Discovering supported operations

The `supportedOperations` attribute lists the operations supported by
the implementation.

Each entry contains:

- `path`: the endpoint of the operation.
- `verbs`: the HTTP methods supported for that endpoint.

Clients can use this information to determine whether a particular
operation is available.

## Discovering supported expansions

The `supportedExpands` attribute lists the expansions supported by the
implementation.

Each entry contains:

- `path`: the endpoint for which expansions are supported.
- `expandableObjects`: the objects that can be expanded for that endpoint.

Clients can use this information to determine which objects can be
requested using the `expand` parameter.

## Handling optional metadata

The `supportedConsumers`, `supportedOperations` and `supportedExpands`
attributes are optional and may be null.

Clients should distinguish between an empty list and unavailable metadata.
The absence of an attribute does not necessarily mean that the
corresponding functionality is unsupported.