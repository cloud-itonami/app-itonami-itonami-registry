// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-chl-sofofa/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-chl-sofofa/organization.edn",
  "sourceSha256": "448baa9daf92a7baaa7fd1db3b8362be6e76528f417b59b2055f86d392be3b1b",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj9411ChlSofofaOrganizationRecord"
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
    "ednKey": ":sourced-from-current",
    "keyKind": "keyword",
    "localName": "sourced-from-current",
    "osdkProperty": "sourcedFromCurrent",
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
    "objectApiName": "Obj9411ChlSofofaOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/organization.edn#root",
      "nameEn": "Sociedad de Fomento Fabril (SOFOFA)",
      "abbreviation": "SOFOFA",
      "officialUrl": "https://www.sofofa.cl/",
      "wikidata": "Q6131011",
      "isic": "9411",
      "country": "CHL",
      "establishedDate": "1883-10-07",
      "headRoleNote": "institutional office title only (President); Chilean President Domingo Santa María's name, incidentally encountered as historical context for the founding date (not an office-holder of SOFOFA itself), is never persisted here",
      "sourcedFromCurrent": "re-verified 2026-09-24: sff.sofofa.cl answers HTTP 522, so the July history page below can no longer be read. SOFOFA's own 2018 Ethics Charter (https://www.sofofa.cl/wp-content/uploads/2025/04/Carta-de-Etica-de-la-Sociedad-de-Fomento-Fabril-2018.pdf) closes with 'Sociedad de Fomento Fabril Fundada en Santiago de Chile, el 7 de Octubre de 1883', which carries the same founding date; data/datascript-tx.edn cites it and scripts/verify-catalog.cljk --live re-reads it.",
      "sourcedFrom": "verified directly (WebFetch) 2026-07-18 -- SOFOFA's own official history page (https://sff.sofofa.cl/nosotros/que-es-sofofa/historia/) states verbatim: 'Fundada el 7 de octubre de 1883, bajo la presidencia de la República de don Domingo Santa María'. Independently corroborated by Memoria Chilena (memoriachilena.gob.cl, the Chilean National Library's own historical archive), directly read: 'Fundada en 1883 a instancias del presidente de la república Domingo Santa María, la Sociedad de Fomento Fabril tuvo en sus inicios un papel de órgano consultivo del Estado'. Also corroborated by Wikidata Q6131011's own inception statement (1883)."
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
        "Sociedad de Fomento Fabril (SOFOFA)"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "SOFOFA"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.sofofa.cl/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q6131011"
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
        "CHL"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1883-10-07"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (President); Chilean President Domingo Santa María's name, incidentally encountered as historical context for the founding date (not an office-holder of SOFOFA itself), is never persisted here"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from-current"
        },
        "re-verified 2026-09-24: sff.sofofa.cl answers HTTP 522, so the July history page below can no longer be read. SOFOFA's own 2018 Ethics Charter (https://www.sofofa.cl/wp-content/uploads/2025/04/Carta-de-Etica-de-la-Sociedad-de-Fomento-Fabril-2018.pdf) closes with 'Sociedad de Fomento Fabril Fundada en Santiago de Chile, el 7 de Octubre de 1883', which carries the same founding date; data/datascript-tx.edn cites it and scripts/verify-catalog.cljk --live re-reads it."
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "verified directly (WebFetch) 2026-07-18 -- SOFOFA's own official history page (https://sff.sofofa.cl/nosotros/que-es-sofofa/historia/) states verbatim: 'Fundada el 7 de octubre de 1883, bajo la presidencia de la República de don Domingo Santa María'. Independently corroborated by Memoria Chilena (memoriachilena.gob.cl, the Chilean National Library's own historical archive), directly read: 'Fundada en 1883 a instancias del presidente de la república Domingo Santa María, la Sociedad de Fomento Fabril tuvo en sus inicios un papel de órgano consultivo del Estado'. Also corroborated by Wikidata Q6131011's own inception statement (1883)."
      ]
    ]
  }
] as const;
