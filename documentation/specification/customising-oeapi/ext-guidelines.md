# OEAPI `ext` Guidelines

**Version:** 0.1 (Draft)  
**Status:** Draft for review

## 1. Purpose and scope

The `ext` object is an extension point for additional attributes on OEAPI
objects where the base specification defines it. It allows an institution or
implementation to exchange data needed by its own systems or by a limited set
of clients.

## 2. When to use `ext`

Use `ext` when the base specification has no suitable attribute and the
additional data serves a local or implementation-specific need.

A profile may document the expected contents of `ext` for a particular use
case. If several implementations begin to rely on the same structured
extension as a shared data exchange agreement, consider defining a consumer.

## 3. Designing an `ext` extension

1. **Check the base specification.** Use an existing OEAPI attribute if its
   definition matches the data you need to exchange.
2. **Choose the relevant object.** Add attributes inside `ext` only where the
   applicable OEAPI schema defines it.
3. **Define each attribute.** Choose stable names and document their meanings,
   types, allowed values and any conditions under which clients expect them.
4. **Preserve the base object.** Keep all required OEAPI attributes and their
   defined meanings. Put extension data inside `ext`.

For example, an institution can include a local reporting code in an object
that supports `ext`. The following fragment shows the extension data.

```json
{
  "ext": {
    "localReportingCode": "SCI-UG"
  }
}
```

## 4. Documentation and maintenance

Record the purpose, owner, affected OEAPI objects and applicable OEAPI versions
in the implementation documentation. Describe each attribute and include a
representative payload example.

Agree with affected clients before changing or removing an attribute they
depend on. Document the change and any transition arrangements. If the
extension is described in a profile, update that documentation as well.

## 5. Conformance and testing

Validate a complete payload against the applicable OEAPI specification. For
clients that use the extension, test the documented attribute types, values
and behaviour when expected data is missing. Verify that clients relying only
on the base fields can still process the object.

## 6. Reuse and feedback

Review extensions that are copied across implementations. A named consumer
can provide a shared definition and a versioning process for the additional
attributes. If the same requirement arises across unrelated use cases, share
it with the OEAPI Technical Working Group for consideration in the base
specification.
