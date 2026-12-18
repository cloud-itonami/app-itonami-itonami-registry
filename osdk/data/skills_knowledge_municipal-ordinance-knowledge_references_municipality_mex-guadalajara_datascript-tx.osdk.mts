// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/mex-guadalajara/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/mex-guadalajara/datascript-tx.edn",
  "sourceSha256": "3b6cfe560eb09130586f985db5a9476c93df64b4527483874dd5c059dbd8473c",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "MexGuadalajaraDatascriptTxEntry"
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
    "occurrences": 1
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
    "objectApiName": "MexGuadalajaraDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/mex-guadalajara/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/mex-guadalajara/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/mex-guadalajara/datascript-tx.edn#item[0]",
      "ordinanceId": "guadalajara.codigo-gobierno-municipal",
      "ordinanceTitle": "Código de Gobierno Municipal de Guadalajara",
      "ordinanceMunicipality": "guadalajara",
      "ordinanceCountry": "MEX",
      "ordinanceKind": ":ordinance",
      "ordinanceUrl": "https://transparencia.guadalajara.gob.mx/sites/default/files/reglamentos/CodigoGobiernoMunicipalGuadalajara.pdf",
      "ordinanceUrlProvenance": ":official-guadalajara-gob-mx",
      "ordinanceRetrievedAt": "2026-07-16",
      "ordinanceTopic": "[\":governance\"]",
      "ordinanceEnactedDate": ""
    }
  },
  {
    "objectApiName": "MexGuadalajaraDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/mex-guadalajara/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/mex-guadalajara/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/mex-guadalajara/datascript-tx.edn#item[1]",
      "ordinanceId": "guadalajara.reglamento-ayuntamiento",
      "ordinanceTitle": "Reglamento del Ayuntamiento de Guadalajara",
      "ordinanceMunicipality": "guadalajara",
      "ordinanceCountry": "MEX",
      "ordinanceKind": ":ordinance",
      "ordinanceUrl": "http://imuvigdl.gob.mx/descargas/Leyes-y-Reglamentos/4-28-reg.ayuntamientoguadalajara_0.pdf",
      "ordinanceUrlProvenance": ":official-guadalajara-gob-mx",
      "ordinanceRetrievedAt": "2026-07-16",
      "ordinanceTopic": "[\":governance\"]",
      "ordinanceEnactedDate": "2010-01-01"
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
            "guadalajara.codigo-gobierno-municipal"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "ordinance"
            },
            "Código de Gobierno Municipal de Guadalajara"
          ],
          [
            {
              "$edn": "kw",
              "name": "municipality",
              "ns": "ordinance"
            },
            "guadalajara"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "ordinance"
            },
            "MEX"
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
              "name": "url",
              "ns": "ordinance"
            },
            "https://transparencia.guadalajara.gob.mx/sites/default/files/reglamentos/CodigoGobiernoMunicipalGuadalajara.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "official-guadalajara-gob-mx"
            }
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
            "guadalajara.reglamento-ayuntamiento"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "ordinance"
            },
            "Reglamento del Ayuntamiento de Guadalajara"
          ],
          [
            {
              "$edn": "kw",
              "name": "municipality",
              "ns": "ordinance"
            },
            "guadalajara"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "ordinance"
            },
            "MEX"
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
              "name": "url",
              "ns": "ordinance"
            },
            "http://imuvigdl.gob.mx/descargas/Leyes-y-Reglamentos/4-28-reg.ayuntamientoguadalajara_0.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "official-guadalajara-gob-mx"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "enacted-date",
              "ns": "ordinance"
            },
            "2010-01-01"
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
      }
    ]
  }
] as const;
