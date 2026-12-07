// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/col-bogota/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/col-bogota/organization.edn",
  "sourceSha256": "81c50a6d91d57514ebc2298bddd41f6ef7d4fef7fe0afca19d508f85b9498aff",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ColBogotaOrganizationRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":country",
    "keyKind": "keyword",
    "localName": "country",
    "osdkProperty": "country",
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
    "ednKey": ":hq",
    "keyKind": "keyword",
    "localName": "hq",
    "osdkProperty": "hq",
    "occurrences": 1
  },
  {
    "ednKey": ":kind",
    "keyKind": "keyword",
    "localName": "kind",
    "osdkProperty": "kind",
    "occurrences": 1
  },
  {
    "ednKey": ":last-verified",
    "keyKind": "keyword",
    "localName": "last-verified",
    "osdkProperty": "lastVerified",
    "occurrences": 1
  },
  {
    "ednKey": ":line-en",
    "keyKind": "keyword",
    "localName": "line-en",
    "osdkProperty": "lineEn",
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
    "ednKey": ":name-local",
    "keyKind": "keyword",
    "localName": "name-local",
    "osdkProperty": "nameLocal",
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
    "ednKey": ":ordinance-database-url",
    "keyKind": "keyword",
    "localName": "ordinance-database-url",
    "osdkProperty": "ordinanceDatabaseUrl",
    "occurrences": 1
  },
  {
    "ednKey": ":provenance",
    "keyKind": "keyword",
    "localName": "provenance",
    "osdkProperty": "provenance",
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
    "ednKey": ":sourcing",
    "keyKind": "keyword",
    "localName": "sourcing",
    "osdkProperty": "sourcing",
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
    "objectApiName": "ColBogotaOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/col-bogota/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/col-bogota/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/col-bogota/organization.edn#root",
      "nameEn": "Bogotá, D.C. (Capital District)",
      "nameLocal": "Bogotá, Distrito Capital",
      "officialUrl": "https://bogota.gov.co/",
      "wikidata": "Q2841",
      "ordinanceDatabaseUrl": "https://secretariageneral.gov.co/transparencia-y-acceso-la-informacion-publica/normativa-aplicable/acuerdos",
      "headRoleNote": "institutional office title only (Alcalde/Alcaldesa Mayor, and Concejo Distrital); personal names of current office-holders are intentionally NOT stored",
      "hq": "{\":line-en\":\"Bogotá\",\":country\":\"col\",\":kind\":\"capital\",\":provenance\":\"https://www.wikidata.org/wiki/Q2841\",\":last-verified\":\"2026-07-16\",\":sourcing\":\"authoritative\"}",
      "sourcedFrom": "verified directly (WebFetch) 2026-07-16 -- alcaldiabogota.gov.co (the usual first-choice normative portal, also used unsuccessfully at country level in an earlier tick) was unreachable (connect ECONNREFUSED); cdmx.gob.mx (Mexico City, attempted first this tick) was unreachable across three subdomains on the same IP before pivoting to Bogotá. Both entries here instead cite secretariageneral.gov.co's own 'acuerdos' listing page, which rendered cleanly with explicit issued/published dates"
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
        "Bogotá, D.C. (Capital District)"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "Bogotá, Distrito Capital"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://bogota.gov.co/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q2841"
      ],
      [
        {
          "$edn": "kw",
          "name": "ordinance-database-url"
        },
        "https://secretariageneral.gov.co/transparencia-y-acceso-la-informacion-publica/normativa-aplicable/acuerdos"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (Alcalde/Alcaldesa Mayor, and Concejo Distrital); personal names of current office-holders are intentionally NOT stored"
      ],
      [
        {
          "$edn": "kw",
          "name": "hq"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "line-en"
              },
              "Bogotá"
            ],
            [
              {
                "$edn": "kw",
                "name": "country"
              },
              "col"
            ],
            [
              {
                "$edn": "kw",
                "name": "kind"
              },
              "capital"
            ],
            [
              {
                "$edn": "kw",
                "name": "provenance"
              },
              "https://www.wikidata.org/wiki/Q2841"
            ],
            [
              {
                "$edn": "kw",
                "name": "last-verified"
              },
              "2026-07-16"
            ],
            [
              {
                "$edn": "kw",
                "name": "sourcing"
              },
              "authoritative"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "verified directly (WebFetch) 2026-07-16 -- alcaldiabogota.gov.co (the usual first-choice normative portal, also used unsuccessfully at country level in an earlier tick) was unreachable (connect ECONNREFUSED); cdmx.gob.mx (Mexico City, attempted first this tick) was unreachable across three subdomains on the same IP before pivoting to Bogotá. Both entries here instead cite secretariageneral.gov.co's own 'acuerdos' listing page, which rendered cleanly with explicit issued/published dates"
      ]
    ]
  }
] as const;
