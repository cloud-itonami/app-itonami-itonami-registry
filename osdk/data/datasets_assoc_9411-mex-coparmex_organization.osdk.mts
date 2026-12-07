// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-mex-coparmex/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-mex-coparmex/organization.edn",
  "sourceSha256": "833890e41839a77d1d9b37ad3d42ef71b8ccb6ac3c57d248481b0a18b6d2c86e",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj9411MexCoparmexOrganizationRecord"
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
    "objectApiName": "Obj9411MexCoparmexOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/organization.edn#root",
      "nameEn": "Confederación Patronal de la República Mexicana (COPARMEX)",
      "abbreviation": "COPARMEX",
      "officialUrl": "https://coparmex.org.mx/",
      "wikidata": "Q2996731",
      "isic": "9411",
      "country": "MEX",
      "establishedDate": "1929-09-26",
      "headRoleNote": "institutional office title only (President); the founder's name (Luis G. Sada), incidentally encountered on coparmex.org.mx's own History page, is never persisted here",
      "sourcedFrom": "verified directly (WebFetch) 2026-07-17 -- coparmex.org.mx's own 'Nuestra Historia' page (https://coparmex.org.mx/nuestra-historia/), directly read, states verbatim: 'Coparmex nace en la Ciudad de México el 26 de septiembre de 1929 por iniciativa del industrial regiomontano Don Luis G. Sada' and 'Coparmex inicia trabajos como observador electoral' (1989). No dedicated Wikidata inception statement exists for COPARMEX (Q2996731 has a 'start time' property, but it is attached to the organization's Facebook-username field dated 2012, not the actual founding) -- noted transparently rather than misused as corroboration."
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
        "Confederación Patronal de la República Mexicana (COPARMEX)"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "COPARMEX"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://coparmex.org.mx/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q2996731"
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
        "MEX"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1929-09-26"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (President); the founder's name (Luis G. Sada), incidentally encountered on coparmex.org.mx's own History page, is never persisted here"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "verified directly (WebFetch) 2026-07-17 -- coparmex.org.mx's own 'Nuestra Historia' page (https://coparmex.org.mx/nuestra-historia/), directly read, states verbatim: 'Coparmex nace en la Ciudad de México el 26 de septiembre de 1929 por iniciativa del industrial regiomontano Don Luis G. Sada' and 'Coparmex inicia trabajos como observador electoral' (1989). No dedicated Wikidata inception statement exists for COPARMEX (Q2996731 has a 'start time' property, but it is attached to the organization's Facebook-username field dated 2012, not the actual founding) -- noted transparently rather than misused as corroboration."
      ]
    ]
  }
] as const;
