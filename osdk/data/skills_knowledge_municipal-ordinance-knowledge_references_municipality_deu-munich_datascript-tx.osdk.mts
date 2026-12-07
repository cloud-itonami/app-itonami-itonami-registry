// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/deu-munich/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/deu-munich/datascript-tx.edn",
  "sourceSha256": "4052c9bb09550cafca6a4893ec26417753c9c38f174e3c33c506c7b859666266",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "DeuMunichDatascriptTxEntry"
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
    "objectApiName": "DeuMunichDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/deu-munich/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/deu-munich/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/deu-munich/datascript-tx.edn#item[0]",
      "ordinanceKind": ":ordinance",
      "ordinanceMunicipality": "munich",
      "ordinanceRetrievedAt": "2026-07-17",
      "ordinanceCountry": "DEU",
      "ordinanceUrl": "https://stadt.muenchen.de/rathaus/stadtrecht/vorschrift/810/version1/0.html",
      "ordinanceNumber": "Stadtrecht Nr. 810; vom 15. Juni 2012 (MüABl. S. 197, bekanntgemacht 10.07.2012)",
      "ordinanceEnactedDate": "2012-06-15",
      "ordinanceUrlProvenance": ":official-stadt-muenchen-de",
      "ordinanceTopic": "[\":public-space\",\":parks\"]",
      "ordinanceTitle": "Satzung über die Benutzung der städtischen öffentlichen Grünanlagen (Grünanlagensatzung)",
      "ordinanceId": "munich.gruenanlagensatzung-2012",
      "ordinanceLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DeuMunichDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/deu-munich/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/deu-munich/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/deu-munich/datascript-tx.edn#item[1]",
      "ordinanceKind": ":ordinance",
      "ordinanceMunicipality": "munich",
      "ordinanceRetrievedAt": "2026-07-17",
      "ordinanceCountry": "DEU",
      "ordinanceUrl": "https://stadt.muenchen.de/rathaus/stadtrecht/vorschrift/240/version3/0.html",
      "ordinanceNumber": "Stadtrecht Nr. 240; vom 4. Dezember 1979 (MüABl. S. 278, bekanntgemacht 20.12.1979)",
      "ordinanceEnactedDate": "1979-12-04",
      "ordinanceUrlProvenance": ":official-stadt-muenchen-de",
      "ordinanceTopic": "[\":public-space\",\":sanitation\"]",
      "ordinanceTitle": "Satzung über die Straßenreinigung der Landeshauptstadt München (Straßenreinigungssatzung)",
      "ordinanceId": "munich.strassenreinigungssatzung-1979",
      "ordinanceLastRevisedDate": "2019-04-24"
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
            "munich"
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
            "DEU"
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "ordinance"
            },
            "https://stadt.muenchen.de/rathaus/stadtrecht/vorschrift/810/version1/0.html"
          ],
          [
            {
              "$edn": "kw",
              "name": "number",
              "ns": "ordinance"
            },
            "Stadtrecht Nr. 810; vom 15. Juni 2012 (MüABl. S. 197, bekanntgemacht 10.07.2012)"
          ],
          [
            {
              "$edn": "kw",
              "name": "enacted-date",
              "ns": "ordinance"
            },
            "2012-06-15"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "official-stadt-muenchen-de"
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
                  "name": "public-space"
                },
                {
                  "$edn": "kw",
                  "name": "parks"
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
            "Satzung über die Benutzung der städtischen öffentlichen Grünanlagen (Grünanlagensatzung)"
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "ordinance"
            },
            "munich.gruenanlagensatzung-2012"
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
            "munich"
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
            "DEU"
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "ordinance"
            },
            "https://stadt.muenchen.de/rathaus/stadtrecht/vorschrift/240/version3/0.html"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "ordinance"
            },
            "2019-04-24"
          ],
          [
            {
              "$edn": "kw",
              "name": "number",
              "ns": "ordinance"
            },
            "Stadtrecht Nr. 240; vom 4. Dezember 1979 (MüABl. S. 278, bekanntgemacht 20.12.1979)"
          ],
          [
            {
              "$edn": "kw",
              "name": "enacted-date",
              "ns": "ordinance"
            },
            "1979-12-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "official-stadt-muenchen-de"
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
                  "name": "public-space"
                },
                {
                  "$edn": "kw",
                  "name": "sanitation"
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
            "Satzung über die Straßenreinigung der Landeshauptstadt München (Straßenreinigungssatzung)"
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "ordinance"
            },
            "munich.strassenreinigungssatzung-1979"
          ]
        ],
        "defaultNs": "ordinance"
      }
    ]
  }
] as const;
