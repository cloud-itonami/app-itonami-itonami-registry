// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-bel-feb/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-bel-feb/organization.edn",
  "sourceSha256": "81f30e2d188fc3c102eeed861c8fefc82f3f45b6259522f6b86f796313f44a5b",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj9411BelFebOrganizationRecord"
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
    "objectApiName": "Obj9411BelFebOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bel-feb/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bel-feb/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bel-feb/organization.edn#root",
      "nameEn": "Federation of Enterprises in Belgium (FEB/VBO)",
      "abbreviation": "FEB/VBO",
      "officialUrl": "https://www.vbo-feb.be/",
      "wikidata": "Q3091635",
      "isic": "9411",
      "country": "BEL",
      "establishedDate": "1973",
      "headRoleNote": "institutional office title only (President/CEO); personal names of current/former office-holders incidentally encountered but never persisted here",
      "sourcedFrom": "verified directly (WebFetch) 2026-07-17 -- vbo-feb.be's own 'about-us' and 'who-we-are' pages render successfully but do not surface founding-history text on the pages checked. fr.wikipedia.org's own article, directly read, states verbatim: 'Le Comité Central du Travail Industriel, fondé en 1895' (earliest predecessor) and 'En 1973, la Fédération des entreprises de Belgique (FEB) est créée'. en.wikipedia.org corroborates the 1973 merger. The 1973 date is independently corroborated by Wikidata Q3091635's own inception statement."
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
        "Federation of Enterprises in Belgium (FEB/VBO)"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "FEB/VBO"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.vbo-feb.be/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q3091635"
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
        "BEL"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1973"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (President/CEO); personal names of current/former office-holders incidentally encountered but never persisted here"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "verified directly (WebFetch) 2026-07-17 -- vbo-feb.be's own 'about-us' and 'who-we-are' pages render successfully but do not surface founding-history text on the pages checked. fr.wikipedia.org's own article, directly read, states verbatim: 'Le Comité Central du Travail Industriel, fondé en 1895' (earliest predecessor) and 'En 1973, la Fédération des entreprises de Belgique (FEB) est créée'. en.wikipedia.org corroborates the 1973 merger. The 1973 date is independently corroborated by Wikidata Q3091635's own inception statement."
      ]
    ]
  }
] as const;
