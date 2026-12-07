// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/6419-phl-bap/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/6419-phl-bap/organization.edn",
  "sourceSha256": "6d14761580ddefb56e7deae681ead744ef74afcc5e0ddcf1dec005353d2fda9a",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj6419PhlBapOrganizationRecord"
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
    "objectApiName": "Obj6419PhlBapOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-phl-bap/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-phl-bap/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-phl-bap/organization.edn#root",
      "nameEn": "Bankers Association of the Philippines",
      "abbreviation": "BAP",
      "officialUrl": "https://bap.org.ph/",
      "isic": "6419",
      "country": "PHL",
      "establishedDate": "1949-03-29",
      "headRoleNote": "institutional office title only (President); personal names of current/former office-holders are intentionally NOT stored",
      "sourcedFrom": "verified directly (WebFetch) 2026-07-16 -- bap.org.ph's own aboutus.html page states: 'Established on March 29, 1949, the BAP was created to frame rules and regulations in cooperation with the Central Bank...' and separately 'The BAP was officially incorporated as a duly Securities and Exchange Commission (SEC)-registered corporate entity on August 24, 1964.' A WebSearch synthesis had initially conflated two conflicting founding years (1947 vs 1949) -- the org's own primary-source page resolved this in favor of 1949. No Wikidata Q-id was found for BAP specifically -- :wikidata deliberately omitted rather than guessed"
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
        "Bankers Association of the Philippines"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "BAP"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://bap.org.ph/"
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
        "PHL"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1949-03-29"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (President); personal names of current/former office-holders are intentionally NOT stored"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "verified directly (WebFetch) 2026-07-16 -- bap.org.ph's own aboutus.html page states: 'Established on March 29, 1949, the BAP was created to frame rules and regulations in cooperation with the Central Bank...' and separately 'The BAP was officially incorporated as a duly Securities and Exchange Commission (SEC)-registered corporate entity on August 24, 1964.' A WebSearch synthesis had initially conflated two conflicting founding years (1947 vs 1949) -- the org's own primary-source page resolved this in favor of 1949. No Wikidata Q-id was found for BAP specifically -- :wikidata deliberately omitted rather than guessed"
      ]
    ]
  }
] as const;
