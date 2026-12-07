// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-col-andi/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-col-andi/organization.edn",
  "sourceSha256": "940c68d670aeb095ad99bf06672dc1b6fcaf40ec6f59b52c3bed72816dd7fe97",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj9411ColAndiOrganizationRecord"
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
    "objectApiName": "Obj9411ColAndiOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-col-andi/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-col-andi/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-col-andi/organization.edn#root",
      "nameEn": "ANDI (Asociación Nacional de Empresarios de Colombia, historically Asociación Nacional de Industriales)",
      "abbreviation": "ANDI",
      "officialUrl": "https://www.andi.com.co/",
      "wikidata": "Q5641268",
      "isic": "9411",
      "country": "COL",
      "establishedDate": "1944-09-11",
      "headRoleNote": "institutional office title only (President); the founder's name (Cipriano Restrepo), incidentally encountered, is never persisted here",
      "sourcedFrom": "andi.com.co's own domain returned a 'socket hang up' connection failure on every page tried this tick (both the 'Quiénes Somos' page and a news article). Verified instead directly (WebFetch) against es.wikipedia.org's own article, which states verbatim: 'Fue fundada el 11 de septiembre de 1944 en Usaquén' -- the 11 September 1944 date is unanimous across every source checked (Wikipedia body text plus independent WebSearch results), though the article is internally inconsistent about the founding city (Usaquén vs Antioquia-region managers). Wikidata Q5641268's own inception statement lists '11 September 1994' (a 50-year discrepancy) with zero references -- checked, found unsupported, and rejected as an apparent data-entry error rather than used as corroboration."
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
        "ANDI (Asociación Nacional de Empresarios de Colombia, historically Asociación Nacional de Industriales)"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "ANDI"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.andi.com.co/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q5641268"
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
        "COL"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1944-09-11"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (President); the founder's name (Cipriano Restrepo), incidentally encountered, is never persisted here"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "andi.com.co's own domain returned a 'socket hang up' connection failure on every page tried this tick (both the 'Quiénes Somos' page and a news article). Verified instead directly (WebFetch) against es.wikipedia.org's own article, which states verbatim: 'Fue fundada el 11 de septiembre de 1944 en Usaquén' -- the 11 September 1944 date is unanimous across every source checked (Wikipedia body text plus independent WebSearch results), though the article is internally inconsistent about the founding city (Usaquén vs Antioquia-region managers). Wikidata Q5641268's own inception statement lists '11 September 1994' (a 50-year discrepancy) with zero references -- checked, found unsupported, and rejected as an apparent data-entry error rather than used as corroboration."
      ]
    ]
  }
] as const;
