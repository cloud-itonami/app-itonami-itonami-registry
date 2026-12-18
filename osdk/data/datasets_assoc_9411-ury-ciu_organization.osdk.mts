// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-ury-ciu/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-ury-ciu/organization.edn",
  "sourceSha256": "eeb0de203ed861f78a3cd917c7ec093eae0bf5dec1fb7b645201816e12eefbc0",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj9411UryCiuOrganizationRecord"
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
    "objectApiName": "Obj9411UryCiuOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/organization.edn#root",
      "nameEn": "Cámara de Industrias del Uruguay (CIU)",
      "abbreviation": "CIU",
      "officialUrl": "https://www.ciu.com.uy/",
      "isic": "9411",
      "country": "URY",
      "establishedDate": "1898-11-12",
      "headRoleNote": "institutional office title only (President); personal names of current/former office-holders incidentally encountered but never persisted here",
      "sourcedFrom": "verified directly (WebFetch) 2026-07-18 -- ciu.com.uy's own official 'Qué es la CIU?' page states verbatim: 'Nuestra constitución se remonta al 12 de noviembre de 1898 con el objetivo de promover el desarrollo industrial del país'. Independently corroborated by the Uruguayan Parliament's own library catalog (pmb.parlamento.gub.uy), directly read: 'Cámara de Industrias del Uruguay : fundada el 12 de noviembre de 1898'. No Wikidata entry exists for CIU, no Spanish Wikipedia article exists (404), and CIU's own older historia.html page has gone dead (404) -- only this one precisely dateable fact could be verified despite checking five distinct sources."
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
        "Cámara de Industrias del Uruguay (CIU)"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "CIU"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.ciu.com.uy/"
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
        "URY"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1898-11-12"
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
        "verified directly (WebFetch) 2026-07-18 -- ciu.com.uy's own official 'Qué es la CIU?' page states verbatim: 'Nuestra constitución se remonta al 12 de noviembre de 1898 con el objetivo de promover el desarrollo industrial del país'. Independently corroborated by the Uruguayan Parliament's own library catalog (pmb.parlamento.gub.uy), directly read: 'Cámara de Industrias del Uruguay : fundada el 12 de noviembre de 1898'. No Wikidata entry exists for CIU, no Spanish Wikipedia article exists (404), and CIU's own older historia.html page has gone dead (404) -- only this one precisely dateable fact could be verified despite checking five distinct sources."
      ]
    ]
  }
] as const;
