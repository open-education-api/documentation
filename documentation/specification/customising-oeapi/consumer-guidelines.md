# OEAPI Consumer Guidelines

**Version:** 0.1 (Draft)  
**Status:** Draft for review

## 1. Purpose and scope

A consumer is a named, versioned set of additional attributes for one or more
OEAPI objects. It allows institutions and systems with a shared use case to
exchange additional data alongside the fields defined by the base
specification.

A consumer can be defined and used independently. A profile may reference a
consumer and specify which version it uses. A profile can also be used without
a consumer.

## 2. When to define a consumer

Define a consumer when several implementations need to agree on the meaning,
structure and use of additional attributes for the same integration.

Start by checking whether the base specification or an existing consumer
already meets the requirement. Use `ext` for attributes specific to an
institution or implementation. Consider a profile when the agreement also
needs to specify which base fields are required, restrict allowed values or
define a sequence of API calls.

## 3. Designing a consumer

1. **Describe the use case.** Identify the institutions and systems involved,
   the data they need to exchange and why the base specification is insufficient.
2. **Choose a stable identifier.** Use a name that reflects the shared use case
   and check whether it is already in use.
3. **Identify the affected objects.** List the OEAPI objects and operations
   where the additional attributes apply.
4. **Define each attribute.** Document its name, meaning, type, cardinality,
   allowed values and any conditions under which it is required.
5. **Use the OEAPI extension mechanism.** Place additional attributes in the
   relevant entry of the object's `consumers` array where the base specification
   defines that extension point. Preserve the names, types and meanings of
   existing OEAPI attributes.

In OEAPI 6.0, clients identify the requested consumer in an HTTP request header.
The header identifies the consumer for the request. The `consumers` array
carries the additional data in the payload.

## 4. Ownership, versioning and publication

Assign an owner who maintains the definition, reviews proposed changes and
communicates releases to participating implementations.

Version the consumer independently of any profile that references it. State
which OEAPI version or versions each consumer version supports. Treat changes
to an attribute's meaning, type or requiredness as breaking when existing
implementations can no longer exchange data correctly.

Publish the definition at a stable URL. Include the identifier, version,
lifecycle status, owner, supported OEAPI versions, affected objects and
operations, attribute definitions, payload examples and change history.

## 5. Conformance and testing

Validate complete payloads against the applicable OEAPI specification, then
validate the additional attributes against the consumer definition. Test at
least one exchange between participating implementations.

Cover requests that specify a supported consumer, requests that omit the
consumer and requests that specify an unsupported consumer. Verify the expected
behaviour against the applicable OEAPI specification.

## 6. Sharing consumer definitions

Share published consumer definitions with the OEAPI community so other
implementations can discover and reuse them. If a data requirement becomes
common across unrelated use cases, raise it with the OEAPI Technical Working
Group as a potential addition to the base specification.
