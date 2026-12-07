// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/ecu-quito/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/ecu-quito/datascript-tx.edn",
  "sourceSha256": "3706853111364708298e9794469e959b8cf47e51d9480daf28ed6b1b4328b3df",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "EcuQuitoDatascriptTxEntry"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":ordinance/country",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "country",
    "osdkProperty": "ordinanceCountry",
    "occurrences": 2
  },
  {
    "ednKey": ":ordinance/enacted-date",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "enacted-date",
    "osdkProperty": "ordinanceEnactedDate",
    "occurrences": 2
  },
  {
    "ednKey": ":ordinance/id",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "id",
    "osdkProperty": "ordinanceId",
    "occurrences": 2
  },
  {
    "ednKey": ":ordinance/kind",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "kind",
    "osdkProperty": "ordinanceKind",
    "occurrences": 2
  },
  {
    "ednKey": ":ordinance/municipality",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "municipality",
    "osdkProperty": "ordinanceMunicipality",
    "occurrences": 2
  },
  {
    "ednKey": ":ordinance/number",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "number",
    "osdkProperty": "ordinanceNumber",
    "occurrences": 2
  },
  {
    "ednKey": ":ordinance/retrieved-at",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "retrieved-at",
    "osdkProperty": "ordinanceRetrievedAt",
    "occurrences": 2
  },
  {
    "ednKey": ":ordinance/title",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "title",
    "osdkProperty": "ordinanceTitle",
    "occurrences": 2
  },
  {
    "ednKey": ":ordinance/topic",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "topic",
    "osdkProperty": "ordinanceTopic",
    "occurrences": 2
  },
  {
    "ednKey": ":ordinance/url",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "url",
    "osdkProperty": "ordinanceUrl",
    "occurrences": 2
  },
  {
    "ednKey": ":ordinance/url-provenance",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "url-provenance",
    "osdkProperty": "ordinanceUrlProvenance",
    "occurrences": 2
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "EcuQuitoDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/ecu-quito/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/ecu-quito/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/ecu-quito/datascript-tx.edn#item[0]",
      "ordinanceId": "quito.codigo-municipal-ordenanza-072-2024",
      "ordinanceTitle": "Código Municipal para el Distrito Metropolitano de Quito (Ordenanza Metropolitana N.º 072-2024)",
      "ordinanceMunicipality": "quito",
      "ordinanceCountry": "ECU",
      "ordinanceKind": ":ordinance",
      "ordinanceNumber": "Ordenanza Metropolitana N.º 072-2024",
      "ordinanceUrl": "https://www.gob.ec/regulaciones/codigo-municipal-distrito-metropolitano-quito-ordenanza-metropolitana-no-072-2024",
      "ordinanceUrlProvenance": ":official-gob-ec",
      "ordinanceEnactedDate": "2024-05-30",
      "ordinanceRetrievedAt": "2026-07-16",
      "ordinanceTopic": "[\":governance\"]"
    }
  },
  {
    "objectApiName": "EcuQuitoDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/ecu-quito/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/ecu-quito/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/ecu-quito/datascript-tx.edn#item[1]",
      "ordinanceId": "quito.ordenanza-090-2025-tasas-residuos",
      "ordinanceTitle": "Ordenanza Metropolitana N.º 090-2025 (Tasas por Servicios Complementarios en la Gestión Integral de Residuos)",
      "ordinanceMunicipality": "quito",
      "ordinanceCountry": "ECU",
      "ordinanceKind": ":ordinance",
      "ordinanceNumber": "Ordenanza Metropolitana N.º 090-2025",
      "ordinanceUrl": "https://www.gob.ec/regulaciones/ordenanza-metropolitana-no-090-2025",
      "ordinanceUrlProvenance": ":official-gob-ec",
      "ordinanceEnactedDate": "2025-04-09",
      "ordinanceRetrievedAt": "2026-07-16",
      "ordinanceTopic": "[\":waste-management\",\":environment\"]"
    }
  }
] as const;

export const CANONICAL_EDN_FORMS = [
  {
    "$edn": "vec",
    "items": [
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "ordinance"
            },
            "quito.codigo-municipal-ordenanza-072-2024"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "ordinance"
            },
            "Código Municipal para el Distrito Metropolitano de Quito (Ordenanza Metropolitana N.º 072-2024)"
          ],
          [
            {
              "$edn": "kw",
              "name": "municipality",
              "ns": "ordinance"
            },
            "quito"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "ordinance"
            },
            "ECU"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "ordinance"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "number",
              "ns": "ordinance"
            },
            "Ordenanza Metropolitana N.º 072-2024"
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "ordinance"
            },
            "https://www.gob.ec/regulaciones/codigo-municipal-distrito-metropolitano-quito-ordenanza-metropolitana-no-072-2024"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "official-gob-ec"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "enacted-date",
              "ns": "ordinance"
            },
            "2024-05-30"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "ordinance"
            },
            "2026-07-16"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "ordinance"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "name": "governance"
                }
              ]
            }
          ]
        ],
        "defaultNs": "ordinance"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "ordinance"
            },
            "quito.ordenanza-090-2025-tasas-residuos"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "ordinance"
            },
            "Ordenanza Metropolitana N.º 090-2025 (Tasas por Servicios Complementarios en la Gestión Integral de Residuos)"
          ],
          [
            {
              "$edn": "kw",
              "name": "municipality",
              "ns": "ordinance"
            },
            "quito"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "ordinance"
            },
            "ECU"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "ordinance"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "number",
              "ns": "ordinance"
            },
            "Ordenanza Metropolitana N.º 090-2025"
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "ordinance"
            },
            "https://www.gob.ec/regulaciones/ordenanza-metropolitana-no-090-2025"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "official-gob-ec"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "enacted-date",
              "ns": "ordinance"
            },
            "2025-04-09"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "ordinance"
            },
            "2026-07-16"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "ordinance"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "name": "waste-management"
                },
                {
                  "$edn": "kw",
                  "name": "environment"
                }
              ]
            }
          ]
        ],
        "defaultNs": "ordinance"
      }
    ]
  }
] as const;
