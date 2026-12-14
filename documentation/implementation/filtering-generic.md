<!-- markdownlint-disable MD024 -->
# Implementing generic filtering

This guide explains how to select and document filters, process example
requests and assess their impact on performance and data minimisation.

For the rules governing `filter_query`, see the OEAPI specification on
[Filtering responses](/specification/convention/filtering-responses.md)
under **Generic filtering using `filter_query`**. That section defines
availability, query syntax,
operators, wildcards, AND and OR logic, and the behaviour clients can expect
when support is limited.

## Implementation considerations

Check that the query parser preserves field paths, array markers and repeated
`__or` entries. For example, `name[].value` is a single field path, while
each `[__or][]` introduces a separate alternative. Test that the parser
retains both alternatives when they refer to the same field.

## Selecting supported fields and operators

For each collection endpoint, identify the fields clients need to search.
Choose operators appropriate to each field type. For example, a course
offering might support `gt_date` on `enrolStartDate` and `in` on a related
programme code. Decide separately which fields support OR conditions.

## Documenting filtering capabilities

Record support in the service endpoint description as described under
**Availability** in the specification. A table like the following can show
which combinations a particular implementation accepts for
`GET /organisations/{organisationId}/course-offerings`.

| Field | Operators outside `__or` | Operators inside `__or` |
|-------|--------------------------|-------------------------|
| `course.name[].value` | `like` | `like` |
| `programmeOfferings.programme.primaryCode.code` | `in` | None |
| `enrolStartDate` | `gt_date` | None |

Describe what happens when a request mixes supported and unsupported
conditions. For example, explain how the service handles an unsupported
operator in one alternative of an OR block and whether the remaining
conditions are applied.

## Practical examples

The examples assume support for the fields and operators shown. Line breaks
in long requests are for readability only.

### Combining a programme code and an enrolment date

```http
GET /organisations/{organisationId}/course-offerings
  ?filter_query[programmeOfferings.programme.primaryCode.code][in]=B-IT-2025
  &filter_query[enrolStartDate][gt_date]=2025-08-01T00:00:00Z
```

A course offering matches if it belongs to programme `B-IT-2025` and enrolment
opens after midnight UTC on 1 August 2025. An offering for which enrolment
opens exactly at that time is excluded.

### Combining a surname and a date of birth

```http
GET /persons
  ?filter_query[surname][like]=Sm*
  &filter_query[dateOfBirth][eq_date]=1998-05-12
```

Only persons whose surname starts with `Sm` and whose date of birth is
12 May 1998 match both conditions.

### Matching either of two course name prefixes

```http
GET /courses
  ?filter_query[__or][][name[].value][like]=bio*
  &filter_query[__or][][name[].value][like]=chem*
```

A course matches if at least one of its names starts with `bio` or `chem`.

### Restricting both alternatives to one programme

```http
GET /courses
  ?filter_query[__or][][name[].value][like]=bio*
  &filter_query[__or][][name[].value][like]=chem*
  &filter_query[programmeOfferings.programme.primaryCode.code][eq]=B-IT-2025
```

The programme condition applies to both prefixes. A course whose name
starts with `chem` is excluded if it has no link to programme `B-IT-2025`.

To retrieve course offerings for one organisation, use the related course's
name and the programme code on the course offering endpoint.

```http
GET /organisations/{organisationId}/course-offerings
  ?filter_query[__or][][course.name[].value][like]=bio*
  &filter_query[__or][][course.name[].value][like]=chem*
  &filter_query[programmeOfferings.programme.primaryCode.code][in]=B-IT-2025
```

The result contains course offerings for programme `B-IT-2025` whose related
course has a name starting with `bio` or `chem`.

## Performance considerations

Test nested field paths and OR blocks against representative collections.
For the course offering example, check the cost of looking up related
courses and programmes. Verify that an offering appears only once when
several names match.

## Data minimisation

Filtering can support
[data minimisation](/specification/convention/data-minimisation.md) by
reducing the number of items returned. It does not restrict the properties
of each item. Apply access controls independently of the requested filters,
including when the endpoint ignores `filter_query`.

## Design inspiration

The design of `filter_query` is inspired by
[Storyblok’s Content Delivery API filter
queries](https://www.storyblok.com/docs/api/content-delivery/v2/filter-queries).
It adopts a similar principle: a clear, extensible structure for flexible
querying without defining new endpoint-specific parameters.
