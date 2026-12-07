// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-zaf-busa/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-zaf-busa/organization.edn",
  "sourceSha256": "d34c909837de4cbf1a93bcd00c3ac7e8f18e99b61768cabb65f2307563e1fce6",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj9411ZafBusaOrganizationRecord"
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
    "objectApiName": "Obj9411ZafBusaOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-zaf-busa/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-zaf-busa/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-zaf-busa/organization.edn#root",
      "nameEn": "Business Unity South Africa (BUSA)",
      "abbreviation": "BUSA",
      "officialUrl": "https://www.busa.org.za/",
      "isic": "9411",
      "country": "ZAF",
      "establishedDate": "2003-10",
      "headRoleNote": "institutional office title only (CEO/President); personal names of current/former office-holders incidentally encountered but never persisted here",
      "sourcedFrom": "verified directly (WebFetch) 2026-07-17 -- busa.org.za's own 'About BUSA' page (https://www.busa.org.za/about-busa/), directly read, states verbatim: 'BUSA was formed in October 2003 and began operating in January 2004.' en.wikipedia.org's own article additionally states verbatim: 'BUSA was founded in October 2003, through a merger of Business South Africa and the South African Chamber of Business.' No dedicated Wikidata entry for BUSA itself was found (only for an individual office-holder, not persisted here)."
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
        "Business Unity South Africa (BUSA)"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "BUSA"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.busa.org.za/"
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
        "ZAF"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "2003-10"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (CEO/President); personal names of current/former office-holders incidentally encountered but never persisted here"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "verified directly (WebFetch) 2026-07-17 -- busa.org.za's own 'About BUSA' page (https://www.busa.org.za/about-busa/), directly read, states verbatim: 'BUSA was formed in October 2003 and began operating in January 2004.' en.wikipedia.org's own article additionally states verbatim: 'BUSA was founded in October 2003, through a merger of Business South Africa and the South African Chamber of Business.' No dedicated Wikidata entry for BUSA itself was found (only for an individual office-holder, not persisted here)."
      ]
    ]
  }
] as const;
