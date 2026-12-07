// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-deu-bdi/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-deu-bdi/organization.edn",
  "sourceSha256": "d9285b2c83ef47e0db2f5054eb9e9cdc3b0fa2f3ad1ded94120c7bc2bb79ea05",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj9411DeuBdiOrganizationRecord"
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
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "Obj9411DeuBdiOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/organization.edn#root",
      "nameEn": "BDI (Bundesverband der Deutschen Industrie / Federation of German Industries)",
      "abbreviation": "BDI",
      "officialUrl": "https://bdi.eu/",
      "isic": "9411",
      "country": "DEU",
      "establishedDate": "1949-10-19",
      "headRoleNote": "institutional office title only (President); personal names of current/former office-holders incidentally encountered but never persisted here",
      "sourcedFrom": "verified directly (WebFetch) 2026-07-18 -- bdi.eu's own official '/en/the-bdi/verbandsgeschichte' history page states verbatim: 'On 19 October 1949 representatives of 32 business associations and working groups founded the Ausschuss für Wirtschaftsfragen der industriellen Verbände' (BDI's direct predecessor, renamed to 'BDI' only weeks later without an exact date being given). Independently corroborated and extended by de.wikipedia.org, which additionally states 'Am 1. Juli 1949 stimmten die Vertreter der Militärregierung der Satzung einer solchen Vertretung zu' (on 1 July 1949 the Allied military government's representatives approved the statute for such a representation) -- a distinct, day-precise, earlier milestone not present on BDI's own page."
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
        "BDI (Bundesverband der Deutschen Industrie / Federation of German Industries)"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "BDI"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://bdi.eu/"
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
        "DEU"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1949-10-19"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (President); personal names of current/former office-holders incidentally encountered but never persisted here"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "verified directly (WebFetch) 2026-07-18 -- bdi.eu's own official '/en/the-bdi/verbandsgeschichte' history page states verbatim: 'On 19 October 1949 representatives of 32 business associations and working groups founded the Ausschuss für Wirtschaftsfragen der industriellen Verbände' (BDI's direct predecessor, renamed to 'BDI' only weeks later without an exact date being given). Independently corroborated and extended by de.wikipedia.org, which additionally states 'Am 1. Juli 1949 stimmten die Vertreter der Militärregierung der Satzung einer solchen Vertretung zu' (on 1 July 1949 the Allied military government's representatives approved the statute for such a representation) -- a distinct, day-precise, earlier milestone not present on BDI's own page."
      ]
    ]
  }
] as const;
