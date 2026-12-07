// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/2910-gbr-smmt/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/2910-gbr-smmt/organization.edn",
  "sourceSha256": "d593c30b51954d51bb20ad74a4cd277e8dd1b4bc9f63b0502a021be4fe3a0cd9",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj2910GbrSmmtOrganizationRecord"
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
    "objectApiName": "Obj2910GbrSmmtOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/2910-gbr-smmt/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/2910-gbr-smmt/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/2910-gbr-smmt/organization.edn#root",
      "nameEn": "Society of Motor Manufacturers and Traders",
      "abbreviation": "SMMT",
      "officialUrl": "https://www.smmt.co.uk/",
      "wikidata": "Q7552564",
      "isic": "2910",
      "country": "GBR",
      "establishedDate": "1902-07-22",
      "headRoleNote": "institutional office title only (President / Chief Executive); personal names of current office-holders are intentionally NOT stored (the About page names both incumbents, read only to confirm the governance-structure description, never persisted here)",
      "sourcedFrom": "verified directly (WebFetch) 2026-07-16 -- SMMT's own History page states plainly: 'On 22 July 1902 the Society of Motor Manufacturers and Traders (SMMT) was created'"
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
        "Society of Motor Manufacturers and Traders"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "SMMT"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.smmt.co.uk/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q7552564"
      ],
      [
        {
          "$edn": "kw",
          "name": "isic"
        },
        "2910"
      ],
      [
        {
          "$edn": "kw",
          "name": "country"
        },
        "GBR"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1902-07-22"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (President / Chief Executive); personal names of current office-holders are intentionally NOT stored (the About page names both incumbents, read only to confirm the governance-structure description, never persisted here)"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "verified directly (WebFetch) 2026-07-16 -- SMMT's own History page states plainly: 'On 22 July 1902 the Society of Motor Manufacturers and Traders (SMMT) was created'"
      ]
    ]
  }
] as const;
