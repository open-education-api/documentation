# Filtering responses

This specification defines how clients can filter collections and which items
match each filter. Check the operation description for the query parameters
available on a particular endpoint.

For guidance on choosing fields, documenting support and processing requests,
see the implementation guide on
[Implementing generic filtering](/implementation/filtering-generic.md).

## Filtering items based on string content using `q`

This can be done using the query parameter `q`, e.g. `q=text`.

This parameter filters items by matching on the following attributes:

- `name`
- `abbreviation`
- `description`

or for persons:

- `givenName`
- `surnamePrefix`
- `surname`
- `displayName`
- `initials`
- `mail`
- `secondaryMail`

When an attribute contains the given search term (exact or partial match,
case-insensitive), an item is returned; otherwise, it is excluded from the
response.

## Filtering on other entity-specific attributes

Some collection endpoints accept additional query parameters. For example,
clients can filter courses by `level`. The operation description lists the
available parameters and their permitted values.

## Generic filtering using `filter_query`

### Availability

Generic filtering is an optional part of the OEAPI specification. An
implementing organisation **MAY** support it in full, in part or not at all.
For supported filters, the syntax and matching rules below apply.

The service endpoint description **SHOULD** indicate whether generic filtering
is available. Where it is available, the implementing organisation **MUST**
document the supported operators in that description and **SHOULD** identify
the fields and combinations available for each collection endpoint.

### Syntax and serialisation

Each condition specifies a field, an operator and a value. OEAPI uses the
following bracket notation for `deepObject` serialisation of `filter_query`:

```http
filter_query[field][operation]=value
```

Use a dot to separate nested properties and `[]` to indicate an array.
For example, `name[].value` refers to the `value` property of each entry
in the `name` array.

```http
GET /courses?filter_query[name[].value][like]=bio*
```

A course matches if at least one entry in its `name` array has a `value`
that starts with `bio`.

### Supported operators

The table defines the operators available in OEAPI. The last column indicates
which operators can be used inside an `__or` block, subject to endpoint support.

| Operator | Match condition | In `__or` |
|----------|-----------------|-----------|
| `eq` | Equal to the supplied value | Yes |
| `neq` | Different from the supplied value | Yes |
| `lt` | Less than the supplied value | No |
| `lte` | Less than or equal to the supplied value | No |
| `gt` | Greater than the supplied value | No |
| `gte` | Greater than or equal to the supplied value | No |
| `eq_date` | Equal to the supplied date or date-time | No |
| `lt_date` | Before the supplied date or date-time | No |
| `gt_date` | After the supplied date or date-time | No |
| `in` | One of the values in a comma-separated list | Yes |
| `nin` | None of the values in a comma-separated list | No |
| `like` | Matches the supplied wildcard pattern | Yes |
| `nlike` | Does not match the supplied wildcard pattern | No |
| `exists` | With `true`, the field exists and is not null | No |
| `nexists` | With `true`, the field is missing or null | No |

Use the format of the field being compared, for example `1998-05-12` for a
date or `2025-08-01T00:00:00Z` for an RFC 3339 date-time.

### Wildcards

Implementing organisations **SHOULD** use only the asterisk `*` as a wildcard
with `like` and `nlike`. For example, `filter_query[surname][like]=Sm*` matches
surnames starting with `Sm`.

### Combining filters using AND and OR

By default, an item matches only if it satisfies **all** conditions (AND).
To express alternatives, group conditions in an `__or` array. Use the
following pattern once for each alternative:

```http
filter_query[__or][][field][operation]=value
```

An item satisfies the block if it matches **at least one** alternative (OR).
It must also satisfy **all** conditions outside the block. Only `eq`, `neq`,
`like` and `in` are defined for use inside the block. Support for nested
groups cannot be assumed.

### Unsupported filters

If an endpoint does not support generic filtering, it ignores `filter_query`.
The response is the same as for the request without that parameter.

If an endpoint supports generic filtering only in part, this specification
does not define a common response to an unsupported field, operator or
combination within a query. Check the service endpoint description before
combining conditions. A successful response alone does not establish that
every requested condition was applied.
