// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/6419-are-ubf/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/6419-are-ubf/organization.edn",
  "sourceSha256": "020667ea6932e0332f05d14a523f1cd61b026d574cbdd3436336c33ee5a2a97b",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj6419AreUbfOrganizationRecord"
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
    "objectApiName": "Obj6419AreUbfOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-are-ubf/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-are-ubf/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-are-ubf/organization.edn#root",
      "nameEn": "UAE Banks Federation",
      "abbreviation": "UBF",
      "officialUrl": "https://www.ubf.ae/",
      "isic": "6419",
      "country": "ARE",
      "establishedDate": "1982",
      "headRoleNote": "institutional office title only (Chairman); personal names of current office-holders are intentionally NOT stored (the org's own homepage names its sitting Chairman -- read only to confirm the governance-structure description, never persisted here)",
      "sourcedFrom": "verified directly (WebFetch) 2026-07-16 -- ubf.ae's own homepage states plainly: 'Established in 1982, UAE Banks Federation (UBF) is the sole representative body of the member banks and financial institutions operating in the UAE.' No Wikidata Q-id was found for this organization specifically (only for related entities like the Central Bank of the UAE) -- :wikidata is deliberately omitted rather than guessed"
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
        "UAE Banks Federation"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "UBF"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.ubf.ae/"
      ],
      [
        {
          "$edn": "kw",
          "name": "isic"
        },
        "6419"
      ],
      [
        {
          "$edn": "kw",
          "name": "country"
        },
        "ARE"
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
        "institutional office title only (Chairman); personal names of current office-holders are intentionally NOT stored (the org's own homepage names its sitting Chairman -- read only to confirm the governance-structure description, never persisted here)"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "verified directly (WebFetch) 2026-07-16 -- ubf.ae's own homepage states plainly: 'Established in 1982, UAE Banks Federation (UBF) is the sole representative body of the member banks and financial institutions operating in the UAE.' No Wikidata Q-id was found for this organization specifically (only for related entities like the Central Bank of the UAE) -- :wikidata is deliberately omitted rather than guessed"
      ]
    ]
  }
] as const;
