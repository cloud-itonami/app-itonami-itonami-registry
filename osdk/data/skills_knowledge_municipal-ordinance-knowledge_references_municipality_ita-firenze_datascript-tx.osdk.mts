// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/ita-firenze/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/ita-firenze/datascript-tx.edn",
  "sourceSha256": "eacedca4ed546c9fb73f2e8bebec8196861681ab3393871387361f51280ec530",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ItaFirenzeDatascriptTxEntry"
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
    "objectApiName": "ItaFirenzeDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/ita-firenze/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/ita-firenze/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/ita-firenze/datascript-tx.edn#item[0]",
      "ordinanceKind": ":ordinance",
      "ordinanceMunicipality": "firenze",
      "ordinanceRetrievedAt": "2026-07-17",
      "ordinanceCountry": "ITA",
      "ordinanceUrl": "https://ediliziaurbanistica.comune.fi.it/export/sites/ediliziaurbanistica/materiali/RegolamentoEdilizio_2025C00035.pdf",
      "ordinanceNumber": "Deliberazione Consiglio Comunale 2025/C/00035 del 10/06/2025",
      "ordinanceEnactedDate": "2025-06-10",
      "ordinanceUrlProvenance": ":official-comune-fi-it",
      "ordinanceTopic": "[\":building\",\":urban-planning\"]",
      "ordinanceTitle": "Regolamento Edilizio — Comune di Firenze",
      "ordinanceId": "firenze.regolamento-edilizio-2025"
    }
  },
  {
    "objectApiName": "ItaFirenzeDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/ita-firenze/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/ita-firenze/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/ita-firenze/datascript-tx.edn#item[1]",
      "ordinanceKind": ":ordinance",
      "ordinanceMunicipality": "firenze",
      "ordinanceRetrievedAt": "2026-07-17",
      "ordinanceCountry": "ITA",
      "ordinanceUrl": "https://amministrazionetrasparente.comune.firenze.it/system/files/2025-09/06092025_Regolamento%20del%20Consiglio%20Comunale_0.pdf",
      "ordinanceNumber": "Deliberazione del Consiglio comunale n. 60 del 26/10/2015, modificato con Del. n. 13 del 16/04/2018, Del. n. 52 del 29/10/2018, Del. n. 11 del 28/03/2022, Del. n. 5 del 06/03/2023 e Del. n. 55 del 2025",
      "ordinanceEnactedDate": "2015-10-26",
      "ordinanceUrlProvenance": ":official-comune-firenze-it",
      "ordinanceTopic": "[\":governance\",\":municipal-council\"]",
      "ordinanceTitle": "Regolamento del Consiglio Comunale",
      "ordinanceId": "firenze.regolamento-consiglio-comunale-2015"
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
              "name": "municipality",
              "ns": "ordinance"
            },
            "firenze"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "ordinance"
            },
            "2026-07-17"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "ordinance"
            },
            "ITA"
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "ordinance"
            },
            "https://ediliziaurbanistica.comune.fi.it/export/sites/ediliziaurbanistica/materiali/RegolamentoEdilizio_2025C00035.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "number",
              "ns": "ordinance"
            },
            "Deliberazione Consiglio Comunale 2025/C/00035 del 10/06/2025"
          ],
          [
            {
              "$edn": "kw",
              "name": "enacted-date",
              "ns": "ordinance"
            },
            "2025-06-10"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "official-comune-fi-it"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "ordinance"
            },
            {
              "$edn": "set",
              "items": [
                {
                  "$edn": "kw",
                  "name": "building"
                },
                {
                  "$edn": "kw",
                  "name": "urban-planning"
                }
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "ordinance"
            },
            "Regolamento Edilizio — Comune di Firenze"
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "ordinance"
            },
            "firenze.regolamento-edilizio-2025"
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
              "name": "municipality",
              "ns": "ordinance"
            },
            "firenze"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "ordinance"
            },
            "2026-07-17"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "ordinance"
            },
            "ITA"
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "ordinance"
            },
            "https://amministrazionetrasparente.comune.firenze.it/system/files/2025-09/06092025_Regolamento%20del%20Consiglio%20Comunale_0.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "number",
              "ns": "ordinance"
            },
            "Deliberazione del Consiglio comunale n. 60 del 26/10/2015, modificato con Del. n. 13 del 16/04/2018, Del. n. 52 del 29/10/2018, Del. n. 11 del 28/03/2022, Del. n. 5 del 06/03/2023 e Del. n. 55 del 2025"
          ],
          [
            {
              "$edn": "kw",
              "name": "enacted-date",
              "ns": "ordinance"
            },
            "2015-10-26"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "official-comune-firenze-it"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "ordinance"
            },
            {
              "$edn": "set",
              "items": [
                {
                  "$edn": "kw",
                  "name": "governance"
                },
                {
                  "$edn": "kw",
                  "name": "municipal-council"
                }
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "ordinance"
            },
            "Regolamento del Consiglio Comunale"
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "ordinance"
            },
            "firenze.regolamento-consiglio-comunale-2015"
          ]
        ],
        "defaultNs": "ordinance"
      }
    ]
  }
] as const;
