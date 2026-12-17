# Implementing versioning

The versioning policy and header requirements are defined in the
Specification section. The examples below illustrate how to apply them.

## Processing an OEAPI response

Read the `version` parameter in the response `Content-Type` before processing
the data. A client requesting `6.0` may receive `6.1`. Ignore unknown optional
attributes. If the server returns an earlier minor version, allow for optional
attributes introduced in later versions to be absent.

For example, if you request OEAPI `6.4`, the server may return any compatible
`6.x` version. The table shows some possible responses.

| Version in `Content-Type` | How to process the response |
|---------------------------|-----------------------------|
| `6.4` | Process the data using the requested version. |
| `6.5` | Ignore unknown optional attributes added after `6.4`. |
| `6.3` | Allow for missing optional attributes introduced in `6.4`. |
| `6.0` | Allow for missing optional attributes introduced after `6.0`. |

The server cannot return `5.x` or `7.x` for this request. If no compatible
version is available, the server returns `406 Not Acceptable`.

If several versions are compatible, do not assume that the server will
return the exact match, the nearest minor version or the latest version.
Use the version reported in `Content-Type`.

## Requesting a consumer

Send the consumer key and its version together in `Accept`. Choose a consumer
version that supports the requested OEAPI version. For example, a consumer
that requires OEAPI `6.4` cannot be used with OEAPI `6.3`.

On success, check the consumer key and read both version parameters from
`Content-Type`. The server may change either minor version or both. Check
the selected combination before using the consumer data.

For example, suppose the client requests OEAPI `6.1` and consumer `mbo-oke-roster-service`
version `2.1`. The following outcomes are possible if the versions are
compatible:

| OEAPI returned | Consumer returned | How to process the response |
|----------------|-------------------|-----------------------------|
| 6.1            | 2.1               | Process the requested versions. |
| 6.1            | 2.2               | Ignore unfamiliar optional consumer attributes. |
| 6.1            | 2.0               | Check for missing fields added in 2.1. |
| 6.0            | 2.2               | Check that consumer 2.2 supports OEAPI 6.0. |

If your application needs a field introduced in consumer `2.1`, check that
it is present before using it. A successful response using `2.0` may lack
that field. If consumer `2.2` requires OEAPI `6.1`, the last combination in
the table is invalid. The server must find another compatible combination
or return `406 Not Acceptable`.

## Handling a 406 response

When the server returns `406 Not Acceptable`, the client should inspect
the requested version and supported versions in the response body.

The client may send a new request using a version supported by the server,
provided the client also supports that version and the combination of OEAPI
and consumer versions is compatible.

If client and server have no compatible version in common, the request
cannot be completed.

If the problem includes `consumer.consumerKey`, `supportedVersions` lists
versions of that consumer. Otherwise, it lists OEAPI versions. Before
retrying, check the minimum OEAPI version required by the consumer version
you intend to request. A change of major version requires an explicit new
request from the client.

---

## Example 1: successful request (exact version match)

Client:

```http
GET /courses
Accept: application/vnd.oeapi+json;version=6.1;consumer=mbo-oke-roster-service;consumer-version=6.0
```

Server:

```http
HTTP/1.1 200 OK
Content-Type: application/vnd.oeapi+json;version=6.1;consumer=mbo-oke-roster-service;consumer-version=6.0
```

The requested OEAPI and consumer versions are fully supported.  
The server returns exactly the same versions as requested.

---

## Example 2: minor version fallback (higher or lower)

Client:

```http
GET /courses
Accept: application/vnd.oeapi+json;version=6.1;consumer=mbo-oke-roster-service;consumer-version=6.0
```

Server:

```http
HTTP/1.1 200 OK
Content-Type: application/vnd.oeapi+json;version=6.0;consumer=mbo-oke-roster-service;consumer-version=6.1
```

The server returns a lower OEAPI minor version (`6.0`) and a higher consumer
minor version (`6.1`). In this example, consumer `mbo-oke-roster-service` version `6.1`
supports
OEAPI `6.0`. Each returned version retains its respective requested major
version.

---

## Example 3: unsupported OEAPI version

Client:

```http
POST /enrolments
Accept: application/vnd.oeapi+json;version=7.0;consumer=mbo-oke-roster-service;consumer-version=6.0
```

Server:

```http
HTTP/1.1 406 Not Acceptable
```

Response body:

```json
{
  "type": "https://api.example.org/problems/version-not-acceptable",
  "title": "Version not acceptable",
  "status": 406,
  "detail": "The requested OEAPI version '7.0' cannot be served.",
  "requestedVersion": "7.0",
  "supportedVersions": ["5.0", "6.1"],
  "instance": "https://api.example.org/enrolments"
}
```

The requested major version is not supported.  
Fallback is not permitted and the request is rejected.

---

## Example 4: unsupported consumer version

Client:

```http
POST /enrolments
Accept: application/vnd.oeapi+json;version=6.1;consumer=mbo-oke-roster-service;consumer-version=7.0
```

Server:

```http
HTTP/1.1 406 Not Acceptable
```

Response body:

```json
{
  "type": "https://api.example.org/problems/version-not-acceptable",
  "title": "Version not acceptable",
  "status": 406,
  "detail": "The requested consumer version '7.0' cannot be served.",
  "consumer": {
    "consumerKey": "mbo-oke-roster-service"
  },
  "requestedVersion": "7.0",
  "supportedVersions": ["0.95", "1.0", "6.1"],
  "instance": "https://api.example.org/enrolments"
}
```

The requested consumer version is not supported.  
Fallback is not permitted and the request is rejected.
