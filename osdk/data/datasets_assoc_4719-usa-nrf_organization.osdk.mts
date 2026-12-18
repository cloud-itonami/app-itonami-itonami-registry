// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/4719-usa-nrf/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/4719-usa-nrf/organization.edn",
  "sourceSha256": "7707d35be9430cdc24a690aa2e647cfd110b9261d272215cddb8dff0cabe7f7b",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj4719UsaNrfOrganizationRecord"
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
    "objectApiName": "Obj4719UsaNrfOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/4719-usa-nrf/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/4719-usa-nrf/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/4719-usa-nrf/organization.edn#root",
      "nameEn": "National Retail Federation",
      "nameLocal": "National Retail Federation",
      "abbreviation": "NRF",
      "legalForm": "trade association",
      "officialUrl": "https://nrf.com/",
      "wikidata": "Q6978097",
      "isic": "4719",
      "country": "USA",
      "establishedDate": "1911",
      "headRoleNote": "institutional office title only; personal names of current office-holders are intentionally NOT stored",
      "sourcedFrom": "verified directly (WebFetch/WebSearch) 2026-07-15 -- founding year (1911, as the National Retail Dry Goods Association, later merged/renamed) is WebSearch/Wikipedia-corroborated; NRF's own About Us page only states 'over a century' without an exact year"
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
        "National Retail Federation"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "National Retail Federation"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "NRF"
      ],
      [
        {
          "$edn": "kw",
          "name": "legal-form"
        },
        "trade association"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://nrf.com/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q6978097"
      ],
      [
        {
          "$edn": "kw",
          "name": "isic"
        },
        "4719"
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
        "1911"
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
        "verified directly (WebFetch/WebSearch) 2026-07-15 -- founding year (1911, as the National Retail Dry Goods Association, later merged/renamed) is WebSearch/Wikipedia-corroborated; NRF's own About Us page only states 'over a century' without an exact year"
      ]
    ]
  }
] as const;
