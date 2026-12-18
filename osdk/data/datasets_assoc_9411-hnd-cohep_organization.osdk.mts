// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-hnd-cohep/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-hnd-cohep/organization.edn",
  "sourceSha256": "5160dc43abe1348cfa53bc2469e065d125448b8b23dc677be908ca3b90574b7a",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj9411HndCohepOrganizationRecord"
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
    "objectApiName": "Obj9411HndCohepOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/organization.edn#root",
      "nameEn": "COHEP (Consejo Hondureño de la Empresa Privada)",
      "abbreviation": "COHEP",
      "officialUrl": "https://www.cohep.org/",
      "isic": "9411",
      "country": "HND",
      "establishedDate": "1967",
      "headRoleNote": "institutional office title only (President); the Junta Directiva page names every officer, and none of those names are persisted here or in the catalog",
      "sourcedFrom": "verified directly against cohep.org 2026-09-06 (re-read; first read 2026-07-18). The Acerca page states verbatim: 'El Consejo Hondureño de la Empresa Privada, COHEP es una institución sin fines de lucro fundada en 1967' -- year-only precision. The Statutes page carries the full text of the statutes in force, whose article 1 is more precise: legal personality and statutes approved by Executive Resolution 99 of 5 May 1967. NOTE the site contradicts itself on the day: the membership page ('/nuestros-miembros/como-afiliarse/') dates the same Resolution 99 to 8 May 1967. :established-date is therefore held at year precision here, and BOTH dated readings are carried as separate cited entries in association.facts rather than one of them being chosen. es.wikipedia.org corroborates the 1967 founding year in its infobox ('Fundación: 1967') and supplies a day-level milestone the official pages do not: 'El 24 de julio de 2025 abrió una sede regional en San Pedro Sula'."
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
        "COHEP (Consejo Hondureño de la Empresa Privada)"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "COHEP"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.cohep.org/"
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
        "HND"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1967"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (President); the Junta Directiva page names every officer, and none of those names are persisted here or in the catalog"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "verified directly against cohep.org 2026-09-06 (re-read; first read 2026-07-18). The Acerca page states verbatim: 'El Consejo Hondureño de la Empresa Privada, COHEP es una institución sin fines de lucro fundada en 1967' -- year-only precision. The Statutes page carries the full text of the statutes in force, whose article 1 is more precise: legal personality and statutes approved by Executive Resolution 99 of 5 May 1967. NOTE the site contradicts itself on the day: the membership page ('/nuestros-miembros/como-afiliarse/') dates the same Resolution 99 to 8 May 1967. :established-date is therefore held at year precision here, and BOTH dated readings are carried as separate cited entries in association.facts rather than one of them being chosen. es.wikipedia.org corroborates the 1967 founding year in its infobox ('Fundación: 1967') and supplies a day-level milestone the official pages do not: 'El 24 de julio de 2025 abrió una sede regional en San Pedro Sula'."
      ]
    ]
  }
] as const;
