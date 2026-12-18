// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-arg-uia/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-arg-uia/organization.edn",
  "sourceSha256": "d3b8052fbff4c6c3ab6f5f57e1a2bf46a167cc3dc64cb84883c7fa1a6f8ce4cd",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj9411ArgUiaOrganizationRecord"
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
    "ednKey": ":name-en",
    "keyKind": "keyword",
    "localName": "name-en",
    "osdkProperty": "nameEn",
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
    "objectApiName": "Obj9411ArgUiaOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/organization.edn#root",
      "nameEn": "Unión Industrial Argentina (UIA, Argentine Industrial Union)",
      "abbreviation": "UIA",
      "officialUrl": "https://www.uia.org.ar/",
      "wikidata": "Q4789403",
      "isic": "9411",
      "country": "ARG",
      "establishedDate": "1887-02-07",
      "headRoleNote": "institutional office title only (President); the first president's name (Antonino/Antonio Cambaceres), incidentally encountered on multiple pages, is never persisted here",
      "sourcedFrom": "verified directly (WebFetch) 2026-07-17 -- uia.org.ar's own official '130 años' article states verbatim 'Un lunes 7 de febrero de 1887 ... se dio origen a la Unión Industrial Argentina', independently corroborated by Argentina's national government site (argentina.gob.ar), es.wikipedia.org, and Wikidata Q4789403's own inception statement (which itself cites argentina.gob.ar). A separate uia.org.ar page's claim that a predecessor organization was founded in '1785' was checked, found historically implausible (predates Argentina's 1816 independence, contradicts secondary sources placing it circa 1875), and was NOT used -- rejected as an apparent source error rather than propagated."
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
        "Unión Industrial Argentina (UIA, Argentine Industrial Union)"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "UIA"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.uia.org.ar/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q4789403"
      ],
      [
        {
          "$edn": "kw",
          "name": "isic"
        },
        "9411"
      ],
      [
        {
          "$edn": "kw",
          "name": "country"
        },
        "ARG"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1887-02-07"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (President); the first president's name (Antonino/Antonio Cambaceres), incidentally encountered on multiple pages, is never persisted here"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "verified directly (WebFetch) 2026-07-17 -- uia.org.ar's own official '130 años' article states verbatim 'Un lunes 7 de febrero de 1887 ... se dio origen a la Unión Industrial Argentina', independently corroborated by Argentina's national government site (argentina.gob.ar), es.wikipedia.org, and Wikidata Q4789403's own inception statement (which itself cites argentina.gob.ar). A separate uia.org.ar page's claim that a predecessor organization was founded in '1785' was checked, found historically implausible (predates Argentina's 1816 independence, contradicts secondary sources placing it circa 1875), and was NOT used -- rejected as an apparent source error rather than propagated."
      ]
    ]
  }
] as const;
