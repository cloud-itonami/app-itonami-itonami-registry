// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-gtm-cacif/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-gtm-cacif/organization.edn",
  "sourceSha256": "f6cfee8c0c9140e2f82f93a687daf006f89398d2465cea9fbd2f2a7a0c24f33b",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj9411GtmCacifOrganizationRecord"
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
    "objectApiName": "Obj9411GtmCacifOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/organization.edn#root",
      "nameEn": "CACIF (Comité Coordinador de Asociaciones Agrícolas, Comerciales, Industriales y Financieras)",
      "abbreviation": "CACIF",
      "officialUrl": "https://cacif.org.gt/",
      "isic": "9411",
      "country": "GTM",
      "establishedDate": "1957",
      "headRoleNote": "institutional office title only (President); personal names of current/former office-holders incidentally encountered but never persisted here",
      "sourcedFrom": "verified 2026-07-18 -- cacif.org.gt itself returned HTTP 403 Forbidden on every direct WebFetch attempt (both '/quienes-somos/' and '/quienes-somos/nuestra-historia/'), so its own history page could NOT be directly read. Instead, two independent secondary sources were directly read: a Scribd document ('Historia de CACIF') states verbatim 'El CACIF se estableció en 1957 como el Comité Coordinador de Asociaciones Agrícolas, Comerciales, Industriales y Financieras' (year-only precision); and an independent Guatemalan historical-almanac blog (biogt.blogspot.com, 'Efemérides Guatemala, Abril') states verbatim '24 de Abril de 1961. Fueron aprobados los estatutos del Comité Coordinador de Asociaciones Agrícolas, Comerciales, Industriales y Financieras (CACIF)' (day-precise). A commonly-repeated claim of a '16 January 1957' first-meeting date surfaced only in aggregated web-search summaries, never in a page this tick could directly read (hoyhistoriagt.org redirected to unrelated content about a New Mexico magazine; cacif.org.gt itself is blocked) -- so that specific day-level claim is deliberately NOT used in this catalog."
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
        "CACIF (Comité Coordinador de Asociaciones Agrícolas, Comerciales, Industriales y Financieras)"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "CACIF"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://cacif.org.gt/"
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
        "GTM"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1957"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (President); personal names of current/former office-holders incidentally encountered but never persisted here"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "verified 2026-07-18 -- cacif.org.gt itself returned HTTP 403 Forbidden on every direct WebFetch attempt (both '/quienes-somos/' and '/quienes-somos/nuestra-historia/'), so its own history page could NOT be directly read. Instead, two independent secondary sources were directly read: a Scribd document ('Historia de CACIF') states verbatim 'El CACIF se estableció en 1957 como el Comité Coordinador de Asociaciones Agrícolas, Comerciales, Industriales y Financieras' (year-only precision); and an independent Guatemalan historical-almanac blog (biogt.blogspot.com, 'Efemérides Guatemala, Abril') states verbatim '24 de Abril de 1961. Fueron aprobados los estatutos del Comité Coordinador de Asociaciones Agrícolas, Comerciales, Industriales y Financieras (CACIF)' (day-precise). A commonly-repeated claim of a '16 January 1957' first-meeting date surfaced only in aggregated web-search summaries, never in a page this tick could directly read (hoyhistoriagt.org redirected to unrelated content about a New Mexico magazine; cacif.org.gt itself is blocked) -- so that specific day-level claim is deliberately NOT used in this catalog."
      ]
    ]
  }
] as const;
