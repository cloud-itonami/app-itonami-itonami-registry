// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-pan-conep/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-pan-conep/organization.edn",
  "sourceSha256": "26007bed52ca8ad7b2bc59f6b1d3bed91ea51a61d469c3a1ca389de914fd32ab",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj9411PanConepOrganizationRecord"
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
    "objectApiName": "Obj9411PanConepOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pan-conep/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pan-conep/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pan-conep/organization.edn#root",
      "nameEn": "Consejo Nacional de la Empresa Privada (CoNEP)",
      "abbreviation": "CoNEP",
      "officialUrl": "https://conep.org.pa/",
      "isic": "9411",
      "country": "PAN",
      "establishedDate": "1964-07-03",
      "headRoleNote": "institutional office title only (President); personal names of current/former office-holders are published by conep.org.pa but are never persisted here",
      "sourcedFrom": "re-measured 2026-08-31 -- conep.org.pa now answers HTTP 200 (it returned 403 Forbidden on every attempt on 2026-07-18, which is why this file previously carried month precision). Its own Estatutos, approved 24 November 2021 and published at https://conep.org.pa/estatutos/ and https://conep.org.pa/wp-content/uploads/2026/04/estatutos_conep_completo.pdf, state in article 1: 'El Consejo Nacional de la Empresa Privada (CoNEP), fundado en la ciudad de Panama, Republica de Panama, el 3 de julio de 1964, constituye una asociacion civil sin fines lucrativos o politicos, constituida de conformidad con el ordinal 5o., del Articulo 64 del Codigo Civil.' That is the primary source at DAY precision and it supersedes the month-precision 1964-07 reading taken from ceib.info while the site was blocked; ceib.info's independently-read entry ('En julio de 1964, en la ciudad de Panama, aparecio el Consejo Nacional de la Empresa Privada') remains consistent with it. No Wikipedia article exists for CoNEP. The quoted span is checked against the live document by scripts/verify-catalog.cljs --live."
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
        "Consejo Nacional de la Empresa Privada (CoNEP)"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "CoNEP"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://conep.org.pa/"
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
        "PAN"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1964-07-03"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (President); personal names of current/former office-holders are published by conep.org.pa but are never persisted here"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "re-measured 2026-08-31 -- conep.org.pa now answers HTTP 200 (it returned 403 Forbidden on every attempt on 2026-07-18, which is why this file previously carried month precision). Its own Estatutos, approved 24 November 2021 and published at https://conep.org.pa/estatutos/ and https://conep.org.pa/wp-content/uploads/2026/04/estatutos_conep_completo.pdf, state in article 1: 'El Consejo Nacional de la Empresa Privada (CoNEP), fundado en la ciudad de Panama, Republica de Panama, el 3 de julio de 1964, constituye una asociacion civil sin fines lucrativos o politicos, constituida de conformidad con el ordinal 5o., del Articulo 64 del Codigo Civil.' That is the primary source at DAY precision and it supersedes the month-precision 1964-07 reading taken from ceib.info while the site was blocked; ceib.info's independently-read entry ('En julio de 1964, en la ciudad de Panama, aparecio el Consejo Nacional de la Empresa Privada') remains consistent with it. No Wikipedia article exists for CoNEP. The quoted span is checked against the live document by scripts/verify-catalog.cljs --live."
      ]
    ]
  }
] as const;
