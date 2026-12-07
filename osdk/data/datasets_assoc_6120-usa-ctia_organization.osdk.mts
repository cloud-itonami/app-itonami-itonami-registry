// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/6120-usa-ctia/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/6120-usa-ctia/organization.edn",
  "sourceSha256": "5e68647b3993483b9aab748f4a163c411ec50985fa9a0bb482efa5bef078cdba",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj6120UsaCtiaOrganizationRecord"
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
    "objectApiName": "Obj6120UsaCtiaOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6120-usa-ctia/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6120-usa-ctia/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6120-usa-ctia/organization.edn#root",
      "nameEn": "CTIA - The Wireless Association",
      "nameLocal": "CTIA",
      "abbreviation": "CTIA",
      "legalForm": "501(c)(6) nonprofit trade association",
      "officialUrl": "https://www.ctia.org/",
      "wikidata": "Q5014574",
      "isic": "6120",
      "country": "USA",
      "establishedDate": "1984",
      "headRoleNote": "institutional office title only; personal names of current office-holders are intentionally NOT stored",
      "sourcedFrom": "verified directly (WebFetch/WebSearch, including source PDF text extraction) 2026-07-15 -- www.ctia.org itself failed WebFetch with a TLS certificate error, so both entries cite api.ctia.org (the same organization's document-hosting subdomain, which rendered/downloaded cleanly) instead; established-date corroborated via multiple independent WebSearch sources (Wikipedia, Zippia), not a primary CTIA page"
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
        "CTIA - The Wireless Association"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "CTIA"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "CTIA"
      ],
      [
        {
          "$edn": "kw",
          "name": "legal-form"
        },
        "501(c)(6) nonprofit trade association"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.ctia.org/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q5014574"
      ],
      [
        {
          "$edn": "kw",
          "name": "isic"
        },
        "6120"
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
        "1984"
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
        "verified directly (WebFetch/WebSearch, including source PDF text extraction) 2026-07-15 -- www.ctia.org itself failed WebFetch with a TLS certificate error, so both entries cite api.ctia.org (the same organization's document-hosting subdomain, which rendered/downloaded cleanly) instead; established-date corroborated via multiple independent WebSearch sources (Wikipedia, Zippia), not a primary CTIA page"
      ]
    ]
  }
] as const;
