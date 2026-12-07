// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/chl-santiago/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/chl-santiago/organization.edn",
  "sourceSha256": "1d39db8d39e50c2296a1ad419816a33f32cf5df4bb863a358495105657bd0eb7",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ChlSantiagoOrganizationRecord"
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
    "objectApiName": "ChlSantiagoOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/chl-santiago/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/chl-santiago/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/chl-santiago/organization.edn#root",
      "nameEn": "Municipality of Santiago (Comuna de Santiago)",
      "nameLocal": "Municipalidad de Santiago",
      "officialUrl": "https://www.munistgo.cl/",
      "wikidata": "Q2887",
      "ordinanceDatabaseUrl": "https://documentos.munistgo.cl/category/decretos-y-ordenanzas/",
      "headRoleNote": "institutional office title only (Alcalde/Alcaldesa, and Concejo Municipal); personal names of current office-holders are intentionally NOT stored",
      "hq": "{\":line-en\":\"Santiago\",\":country\":\"chl\",\":kind\":\"capital\",\":provenance\":\"https://www.wikidata.org/wiki/Q2887\",\":last-verified\":\"2026-07-16\",\":sourcing\":\"authoritative\"}",
      "sourcedFrom": "verified directly (WebFetch) 2026-07-16 -- transparencia.munistgo.cl's PDF hit a TLS certificate error ('unable to verify the first certificate'), a new failure class for this family; both entries here instead cite documentos.munistgo.cl's own decretos-y-ordenanzas listing page, which rendered cleanly with explicit dates"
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
        "Municipality of Santiago (Comuna de Santiago)"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "Municipalidad de Santiago"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.munistgo.cl/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q2887"
      ],
      [
        {
          "$edn": "kw",
          "name": "ordinance-database-url"
        },
        "https://documentos.munistgo.cl/category/decretos-y-ordenanzas/"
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
              "Santiago"
            ],
            [
              {
                "$edn": "kw",
                "name": "country"
              },
              "chl"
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
              "https://www.wikidata.org/wiki/Q2887"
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
        "verified directly (WebFetch) 2026-07-16 -- transparencia.munistgo.cl's PDF hit a TLS certificate error ('unable to verify the first certificate'), a new failure class for this family; both entries here instead cite documentos.munistgo.cl's own decretos-y-ordenanzas listing page, which rendered cleanly with explicit dates"
      ]
    ]
  }
] as const;
