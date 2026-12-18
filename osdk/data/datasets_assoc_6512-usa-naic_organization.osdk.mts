// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/6512-usa-naic/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/6512-usa-naic/organization.edn",
  "sourceSha256": "9aab2a9a8e621ffb3580490f4bcf141621f9c9f18f403527d354a177445d7bb8",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj6512UsaNaicOrganizationRecord"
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
    "ednKey": ":official-url",
    "keyKind": "keyword",
    "localName": "official-url",
    "osdkProperty": "officialUrl",
    "occurrences": 1
  },
  {
    "ednKey": ":official-url-content",
    "keyKind": "keyword",
    "localName": "official-url-content",
    "osdkProperty": "officialUrlContent",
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
    "objectApiName": "Obj6512UsaNaicOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6512-usa-naic/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6512-usa-naic/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6512-usa-naic/organization.edn#root",
      "nameEn": "National Association of Insurance Commissioners",
      "abbreviation": "NAIC",
      "legalForm": "non-governmental standard-setting organization governed by state insurance commissioners (NOT itself a regulator; produces model laws for state adoption, distinct from FINRA-style direct SROs)",
      "officialUrl": "https://www.naic.org/",
      "officialUrlContent": "https://content.naic.org/",
      "wikidata": "Q6970687",
      "isic": "6512",
      "country": "USA",
      "establishedDate": "1871",
      "headRoleNote": "institutional office title only; personal names of current office-holders are intentionally NOT stored",
      "sourcedFrom": "verified directly (WebFetch/WebSearch, including source PDF text extraction) 2026-07-14"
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
        "National Association of Insurance Commissioners"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "NAIC"
      ],
      [
        {
          "$edn": "kw",
          "name": "legal-form"
        },
        "non-governmental standard-setting organization governed by state insurance commissioners (NOT itself a regulator; produces model laws for state adoption, distinct from FINRA-style direct SROs)"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.naic.org/"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url-content"
        },
        "https://content.naic.org/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q6970687"
      ],
      [
        {
          "$edn": "kw",
          "name": "isic"
        },
        "6512"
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
        "1871"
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
        "verified directly (WebFetch/WebSearch, including source PDF text extraction) 2026-07-14"
      ]
    ]
  }
] as const;
