# Architecture

This page provides additional context for future ROSA scans of the OEAPI
specification.

It follows the ROSA scan structure to explain the rationale behind the
specification and how it relates to other elements of the education architecture.

## Data ownership

The OEAPI specification defines a common way for institutions to make education
data available through an API. The Technical Working Group maintains these
definitions, and changes to the specification follow the
[governance by-laws](/contributing/by-laws.md).

Institutions that use OEAPI to provide access to their internal data do so
under their own responsibility. Each institution decides which data it makes
available and who may access it. The Technical Working Group provides an
overview of how the endpoints are classified to support these decisions.

Data from several institutions can be combined in a shared course catalogue or
a timetabling application. Combining the data does not in itself transfer
ownership of the source data or change the conditions under which it can be used.

## Access to institutional data

A typical implementation of OEAPI exposes internal (data) service
endpoints for external consumption. This can be either through
additional aggregation, e.g. an OEAPI gateway, or directly from the
OEAPI endpoints of institutions (e.g. Leiden University or Inholland).
The next figure provides an overview of components that are usually
used.

![OEAPI components to provide access to API endpoints](../_media/ooapi_v50_components_IAA.png)

See also [Security and IAA](/implementation/security-iaa.md),
[Access control](/implementation/access-control.md) and
[Data classification](/implementation/data-classification.md).
