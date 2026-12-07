// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/fin-helsinki/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/fin-helsinki/datascript-tx.edn",
  "sourceSha256": "716267fdac19335848f4ba3b647a886669a874b02721fe47c73849eec9f4a4b1",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "FinHelsinkiDatascriptTxEntry"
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
    "ednKey": ":ordinance/last-revised-date",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "last-revised-date",
    "osdkProperty": "ordinanceLastRevisedDate",
    "occurrences": 1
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
    "objectApiName": "FinHelsinkiDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/fin-helsinki/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/fin-helsinki/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/fin-helsinki/datascript-tx.edn#item[0]",
      "ordinanceId": "helsinki.environmental-protection-regulations",
      "ordinanceTitle": "Environmental Protection Regulations of the City of Helsinki",
      "ordinanceMunicipality": "helsinki",
      "ordinanceCountry": "FIN",
      "ordinanceKind": ":ordinance",
      "ordinanceUrl": "https://www.hel.fi/en/urban-environment-and-traffic/protection-of-the-environment-and-nature/prevention-of-environmental-hazards/environmental-protection-regulations",
      "ordinanceUrlProvenance": ":official-hel-fi",
      "ordinanceEnactedDate": "2018-07-15",
      "ordinanceLastRevisedDate": "2026-05-15",
      "ordinanceRetrievedAt": "2026-07-15",
      "ordinanceTopic": "[\":environment\"]"
    }
  },
  {
    "objectApiName": "FinHelsinkiDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/fin-helsinki/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/fin-helsinki/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/fin-helsinki/datascript-tx.edn#item[1]",
      "ordinanceId": "helsinki.administrative-regulations-rules-of-operation",
      "ordinanceTitle": "Administrative Regulations and Rules of Operation of the City of Helsinki",
      "ordinanceMunicipality": "helsinki",
      "ordinanceCountry": "FIN",
      "ordinanceKind": ":ordinance",
      "ordinanceUrl": "https://www.hel.fi/en/decision-making/city-organization/the-administrative-regulations-and-rules-of-operation",
      "ordinanceUrlProvenance": ":official-hel-fi",
      "ordinanceEnactedDate": "2017-06-01",
      "ordinanceLastRevisedDate": "",
      "ordinanceRetrievedAt": "2026-07-15",
      "ordinanceTopic": "[\":governance\"]"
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
            "helsinki.environmental-protection-regulations"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "ordinance"
            },
            "Environmental Protection Regulations of the City of Helsinki"
          ],
          [
            {
              "$edn": "kw",
              "name": "municipality",
              "ns": "ordinance"
            },
            "helsinki"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "ordinance"
            },
            "FIN"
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
            "https://www.hel.fi/en/urban-environment-and-traffic/protection-of-the-environment-and-nature/prevention-of-environmental-hazards/environmental-protection-regulations"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "official-hel-fi"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "enacted-date",
              "ns": "ordinance"
            },
            "2018-07-15"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "ordinance"
            },
            "2026-05-15"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "ordinance"
            },
            "2026-07-15"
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
                  "name": "environment"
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
            "helsinki.administrative-regulations-rules-of-operation"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "ordinance"
            },
            "Administrative Regulations and Rules of Operation of the City of Helsinki"
          ],
          [
            {
              "$edn": "kw",
              "name": "municipality",
              "ns": "ordinance"
            },
            "helsinki"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "ordinance"
            },
            "FIN"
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
            "https://www.hel.fi/en/decision-making/city-organization/the-administrative-regulations-and-rules-of-operation"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "official-hel-fi"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "enacted-date",
              "ns": "ordinance"
            },
            "2017-06-01"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "ordinance"
            },
            "2026-07-15"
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
