// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/cri-san-jose/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/cri-san-jose/organization.edn",
  "sourceSha256": "c25373ef2ad4b84962a775199fc5d9703f62a9360fad6fe66ac43ff77943d85f",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "CriSanJoseOrganizationRecord"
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
    "objectApiName": "CriSanJoseOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/cri-san-jose/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/cri-san-jose/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/cri-san-jose/organization.edn#root",
      "nameEn": "Municipality of San José (Cantón Central)",
      "nameLocal": "Municipalidad de San José",
      "officialUrl": "https://www.msj.go.cr/",
      "wikidata": "Q3070",
      "ordinanceDatabaseUrl": "https://pgrweb.go.cr/scij/",
      "headRoleNote": "institutional office title only (Alcalde/Alcaldesa, and Concejo Municipal); personal names of current office-holders are intentionally NOT stored",
      "hq": "{\":line-en\":\"San José\",\":country\":\"cri\",\":kind\":\"capital\",\":provenance\":\"https://www.wikidata.org/wiki/Q3070\",\":last-verified\":\"2026-07-16\",\":sourcing\":\"authoritative\"}",
      "sourcedFrom": "verified directly (WebFetch) 2026-07-16 -- msj.go.cr (the municipality's own domain) was entirely unreachable (connect ECONNREFUSED 196.40.1.83:443); both entries instead cite pgrweb.go.cr (SCIJ, the national Sistema Costarricense de Información Jurídica, which also indexes municipal/cantonal regulations), which rendered fully"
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
        "Municipality of San José (Cantón Central)"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "Municipalidad de San José"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.msj.go.cr/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q3070"
      ],
      [
        {
          "$edn": "kw",
          "name": "ordinance-database-url"
        },
        "https://pgrweb.go.cr/scij/"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (Alcalde/Alcaldesa, and Concejo Municipal); personal names of current office-holders are intentionally NOT stored"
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
              "San José"
            ],
            [
              {
                "$edn": "kw",
                "name": "country"
              },
              "cri"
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
              "https://www.wikidata.org/wiki/Q3070"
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
        "verified directly (WebFetch) 2026-07-16 -- msj.go.cr (the municipality's own domain) was entirely unreachable (connect ECONNREFUSED 196.40.1.83:443); both entries instead cite pgrweb.go.cr (SCIJ, the national Sistema Costarricense de Información Jurídica, which also indexes municipal/cantonal regulations), which rendered fully"
      ]
    ]
  }
] as const;
