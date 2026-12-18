// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/6201-usa-gtia/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/6201-usa-gtia/organization.edn",
  "sourceSha256": "a8d8b04d85e12c67d405299f1ed7b67bbcda4a8cabd3529f4c4dfbd40f077f60",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj6201UsaGtiaOrganizationRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":abbreviation",
    "keyKind": "keyword",
    "localName": "abbreviation",
    "osdkProperty": "abbreviation",
    "occurrences": 1
  },
  {
    "ednKey": ":country",
    "keyKind": "keyword",
    "localName": "country",
    "osdkProperty": "country",
    "occurrences": 1
  },
  {
    "ednKey": ":established-date",
    "keyKind": "keyword",
    "localName": "established-date",
    "osdkProperty": "establishedDate",
    "occurrences": 1
  },
  {
    "ednKey": ":head-role-note",
    "keyKind": "keyword",
    "localName": "head-role-note",
    "osdkProperty": "headRoleNote",
    "occurrences": 1
  },
  {
    "ednKey": ":isic",
    "keyKind": "keyword",
    "localName": "isic",
    "osdkProperty": "isic",
    "occurrences": 1
  },
  {
    "ednKey": ":legal-form",
    "keyKind": "keyword",
    "localName": "legal-form",
    "osdkProperty": "legalForm",
    "occurrences": 1
  },
  {
    "ednKey": ":name-en",
    "keyKind": "keyword",
    "localName": "name-en",
    "osdkProperty": "nameEn",
    "occurrences": 1
  },
  {
    "ednKey": ":name-local",
    "keyKind": "keyword",
    "localName": "name-local",
    "osdkProperty": "nameLocal",
    "occurrences": 1
  },
  {
    "ednKey": ":official-url",
    "keyKind": "keyword",
    "localName": "official-url",
    "osdkProperty": "officialUrl",
    "occurrences": 1
  },
  {
    "ednKey": ":sourced-from",
    "keyKind": "keyword",
    "localName": "sourced-from",
    "osdkProperty": "sourcedFrom",
    "occurrences": 1
  },
  {
    "ednKey": ":wikidata",
    "keyKind": "keyword",
    "localName": "wikidata",
    "osdkProperty": "wikidata",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "Obj6201UsaGtiaOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6201-usa-gtia/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6201-usa-gtia/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6201-usa-gtia/organization.edn#root",
      "nameEn": "Global Technology Industry Association",
      "nameLocal": "Global Technology Industry Association",
      "abbreviation": "GTIA",
      "legalForm": "vendor-neutral 501(c)(6) non-profit membership association for the worldwide IT channel; direct continuation of the CompTIA Community non-profit lineage (est. 1982 as ABCD, renamed CompTIA 1993, separated as GTIA 2025 when the CompTIA brand/certification business was sold to a for-profit company)",
      "officialUrl": "https://gtia.org/",
      "wikidata": "Q597534",
      "isic": "6201",
      "country": "USA",
      "establishedDate": "1982",
      "headRoleNote": "institutional office title only; personal names of current office-holders are intentionally NOT stored",
      "sourcedFrom": "verified directly (WebFetch/WebSearch) 2026-07-16 -- founding year and name-change history directly confirmed on GTIA's own 'About Us' page ('Founded: 1982... a group of hardware and software vendors formed [ABCD]... 1993: Rebranded to...CompTIA...2025: The membership association separated and became...GTIA')"
    }
  }
] as const;

export const CANONICAL_EDN_FORMS = [
  {
    "$edn": "map",
    "entries": [
      [
        {
          "$edn": "kw",
          "name": "name-en"
        },
        "Global Technology Industry Association"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "Global Technology Industry Association"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "GTIA"
      ],
      [
        {
          "$edn": "kw",
          "name": "legal-form"
        },
        "vendor-neutral 501(c)(6) non-profit membership association for the worldwide IT channel; direct continuation of the CompTIA Community non-profit lineage (est. 1982 as ABCD, renamed CompTIA 1993, separated as GTIA 2025 when the CompTIA brand/certification business was sold to a for-profit company)"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://gtia.org/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q597534"
      ],
      [
        {
          "$edn": "kw",
          "name": "isic"
        },
        "6201"
      ],
      [
        {
          "$edn": "kw",
          "name": "country"
        },
        "USA"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1982"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only; personal names of current office-holders are intentionally NOT stored"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "verified directly (WebFetch/WebSearch) 2026-07-16 -- founding year and name-change history directly confirmed on GTIA's own 'About Us' page ('Founded: 1982... a group of hardware and software vendors formed [ABCD]... 1993: Rebranded to...CompTIA...2025: The membership association separated and became...GTIA')"
      ]
    ]
  }
] as const;
