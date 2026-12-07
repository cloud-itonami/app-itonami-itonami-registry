// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-can-chamber/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-can-chamber/organization.edn",
  "sourceSha256": "5e76b38cf568c4f5395bf311cc857fbc33b9edac08cdbb477b77f7c884158cb5",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj9411CanChamberOrganizationRecord"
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
    "objectApiName": "Obj9411CanChamberOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/organization.edn#root",
      "nameEn": "Canadian Chamber of Commerce",
      "abbreviation": "CCC",
      "officialUrl": "https://chamber.ca/",
      "wikidata": "Q132656646",
      "isic": "9411",
      "country": "CAN",
      "establishedDate": "1925",
      "headRoleNote": "institutional office title only (President/CEO); personal names of current/former office-holders (e.g. the first President, S.B. Gundy, incidentally encountered on chamber.ca's own History page) incidentally encountered but never persisted here",
      "sourcedFrom": "verified directly (WebFetch) 2026-07-17 -- chamber.ca's own 'History' page (https://chamber.ca/about/history/), directly read, states verbatim: 'At a national conference in Winnipeg, business leaders resolved to create a unified voice for Canadian commerce' (1925) and 'First Annual Meeting held in Saint John, New Brunswick. The organization became the Canadian Board of Trade' (1926). The 1925 date is independently corroborated by Wikidata Q132656646's own 'inception' statement, read directly."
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
        "Canadian Chamber of Commerce"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "CCC"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://chamber.ca/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q132656646"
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
        "CAN"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1925"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (President/CEO); personal names of current/former office-holders (e.g. the first President, S.B. Gundy, incidentally encountered on chamber.ca's own History page) incidentally encountered but never persisted here"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "verified directly (WebFetch) 2026-07-17 -- chamber.ca's own 'History' page (https://chamber.ca/about/history/), directly read, states verbatim: 'At a national conference in Winnipeg, business leaders resolved to create a unified voice for Canadian commerce' (1925) and 'First Annual Meeting held in Saint John, New Brunswick. The organization became the Canadian Board of Trade' (1926). The 1925 date is independently corroborated by Wikidata Q132656646's own 'inception' statement, read directly."
      ]
    ]
  }
] as const;
