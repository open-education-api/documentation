# Scope and domains

The OEAPI specification is aimed at providing information related to
student activities and the general information needs of students.

Examples of the use of the OEAPI are:

* Detailed information on courses available at an institution on a
  shared website
* Timetable information for a student in a student app
* Course results in a student app

The current implementation of OEAPI is aimed at data in transit. It
provides information that is currently available and can be aggregated
from within an educational institution. In the current iteration of the
OEAPI, we are not focusing on historical data or the versioning of a
given data element.

Specifically for the RIO implementation, historical data is now also
being made available.

## OEAPI domains

The focus of the OEAPI specification is on providing information in the
following
[HORA](https://www.surf.nl/hoger-onderwijs-referentie-architectuur-hora)
domains:

* Education
* Education support

For future use, the OEAPI has also been mapped to the
[MORA](https://mbodigitaal.nl/mora/) information model:

Where the OEAPI maps to:

* Education offering
* Course catalogue
* Education
* Demand for education
* Examinations and testing

## Audience

The OEAPI Technical Working Group brings together representatives from educational
institutions, software suppliers and sector bodies such as the
[Netherlands Association of Universities of Applied Sciences](https://www.vereniginghogescholen.nl/)
and [Universities of the Netherlands](https://www.universiteitenvannederland.nl/en).

### Target audience

The Open Education API (OEAPI) is intended for educational institutions, software
suppliers and other organisations that exchange education data. The specification
supports developers, architects and information analysts who design, build or maintain
these integrations.

OEAPI has an established focus on higher education, including universities of applied
sciences, research universities and university medical centres. Institutions in
secondary vocational education have also expressed interest in using the specification,
as illustrated by the [OKE programme](https://github.com/NetwerkExamineringDigitalisering/NED-OOAPI).

![OEAPI's established focus in higher education and interest in adoption from secondary vocational education](../_media/website/images/oeapi_audience.png)

The Technical Working Group is currently open to representatives from secondary
vocational and higher education. Extending participation to other education sectors
would require a change to the working group’s governance arrangements.

## OEAPI cross-sectoral cooperation

The OEAPI has been developed primarily for use in vocational education,
universities of applied sciences and research universities (in Dutch:
MBO, HBO and WO).

Work has been undertaken to map OEAPI to the RIO data model. This
mapping has resulted in additional objects and consumer elements.
Further information on [RIO](/implementation/consumers-and-profiles/rio.md).
