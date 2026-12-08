# Customising OEAPI

Implementations can customise OEAPI by adding extra attributes to the `ext`
object, which the specification defines for most resources. Use `ext` for
attributes specific to an institution or implementation. The
[OEAPI `ext` Guidelines](/implementation/customising-oeapi/ext-guidelines.md)
explain how to define and document these attributes.

A profile describes the data exchange requirements for a particular use case.
It can specify which additional attributes participating implementations
exchange. Several institutions or systems can adopt the same profile to
exchange data consistently. The
[OEAPI Profiling Guidelines](/implementation/customising-oeapi/profiling-guidelines.md)
explain how to develop and maintain a profile.

A profile can be used without a consumer. When a profile is associated with
a specific consumer, clients can identify that consumer in an HTTP request
header. The
[OEAPI Consumer Guidelines](/implementation/customising-oeapi/consumer-guidelines.md)
explain how to define, version and document a consumer.

See [Specific consumers](/implementation/consumers-and-profiles/) for more
information.

All users of OEAPI are encouraged to share their customisations with the OEAPI
Technical Working Group to inform future versions of OEAPI.

## When to use `ext` and when to use `consumer`?

Use `ext` when:

- You only need a few extra attributes that will be used by a limited set of
  clients or consuming systems.
- The attributes are specific to your own institution.
- The customisation is implementation-specific and not intended for reuse across
  multiple institutions or systems.

Use `consumer` when:

- A set of additional attributes is defined for a specific consumer, such as a
  system used by several institutions.
- Clients need to identify that consumer in their API requests.

## Do not add extra paths or resources

Adding extra paths or resources that are not defined in the specification is
discouraged. If you have a specific use case that cannot be served with the
existing resources and paths, we recommend contacting the OEAPI Technical
Working Group to determine how the specification should be updated to
accommodate your use case.

Use the supported mechanisms to customise existing resources and preserve
interoperability between OEAPI implementations.
