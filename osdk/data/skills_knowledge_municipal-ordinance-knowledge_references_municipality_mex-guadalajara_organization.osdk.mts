// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/mex-guadalajara/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/mex-guadalajara/organization.edn",
  "sourceSha256": "4e92b7f1664b2b4d6f18b04ffe46a7542bcf338ef2645ff6056bf74ae0f9eebf",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "MexGuadalajaraOrganizationRecord"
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
    "objectApiName": "MexGuadalajaraOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/mex-guadalajara/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/mex-guadalajara/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/mex-guadalajara/organization.edn#root",
      "nameEn": "City of Guadalajara",
      "nameLocal": "Municipio de Guadalajara",
      "officialUrl": "https://www.guadalajara.gob.mx/",
      "wikidata": "Q9022",
      "ordinanceDatabaseUrl": "https://transparencia.guadalajara.gob.mx/Losreglamentosfederalesestatalesymunicipales",
      "headRoleNote": "institutional office title only (Presidente/Presidenta Municipal, and Ayuntamiento); personal names of current or past office-holders are intentionally NOT stored",
      "hq": "{\":line-en\":\"Guadalajara\",\":country\":\"mex\",\":kind\":\"second-largest city (not national capital; Mexico City is)\",\":provenance\":\"https://www.wikidata.org/wiki/Q9022\",\":last-verified\":\"2026-07-16\",\":sourcing\":\"authoritative\"}",
      "sourcedFrom": "verified directly (WebFetch/Read of saved PDFs) 2026-07-16 -- Mexico City (cdmx.gob.mx) was abandoned in an earlier tick after its entire hosting cluster proved unreachable; Guadalajara's official PDFs rendered cleanly instead"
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
        "City of Guadalajara"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "Municipio de Guadalajara"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.guadalajara.gob.mx/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q9022"
      ],
      [
        {
          "$edn": "kw",
          "name": "ordinance-database-url"
        },
        "https://transparencia.guadalajara.gob.mx/Losreglamentosfederalesestatalesymunicipales"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (Presidente/Presidenta Municipal, and Ayuntamiento); personal names of current or past office-holders are intentionally NOT stored"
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
              "Guadalajara"
            ],
            [
              {
                "$edn": "kw",
                "name": "country"
              },
              "mex"
            ],
            [
              {
                "$edn": "kw",
                "name": "kind"
              },
              "second-largest city (not national capital; Mexico City is)"
            ],
            [
              {
                "$edn": "kw",
                "name": "provenance"
              },
              "https://www.wikidata.org/wiki/Q9022"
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
        "verified directly (WebFetch/Read of saved PDFs) 2026-07-16 -- Mexico City (cdmx.gob.mx) was abandoned in an earlier tick after its entire hosting cluster proved unreachable; Guadalajara's official PDFs rendered cleanly instead"
      ]
    ]
  }
] as const;
