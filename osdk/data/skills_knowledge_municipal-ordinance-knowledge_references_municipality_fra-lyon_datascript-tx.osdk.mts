// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/fra-lyon/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/fra-lyon/datascript-tx.edn",
  "sourceSha256": "c922c2a73ee2c0838a4d7194be6db94cea5afa9e47ea5eca1340e191c8b91111",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "FraLyonDatascriptTxEntry"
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
    "objectApiName": "FraLyonDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/fra-lyon/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/fra-lyon/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/fra-lyon/datascript-tx.edn#item[0]",
      "ordinanceId": "lyon.deliberation-2021-1164-logements-sociaux",
      "ordinanceTitle": "Approbation de la politique d'attribution des logements sociaux (Délibération 2021/1164)",
      "ordinanceMunicipality": "lyon",
      "ordinanceCountry": "FRA",
      "ordinanceKind": ":ordinance",
      "ordinanceNumber": "Délibération N.º 2021/1164",
      "ordinanceUrl": "https://lyon.fr/blob?op=202109%2Fdelib%2F20211164.pdf",
      "ordinanceUrlProvenance": ":official-lyon-fr",
      "ordinanceEnactedDate": "2021-09-30",
      "ordinanceRetrievedAt": "2026-07-16",
      "ordinanceTopic": "[\":housing\"]"
    }
  },
  {
    "objectApiName": "FraLyonDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/fra-lyon/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/fra-lyon/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/fra-lyon/datascript-tx.edn#item[1]",
      "ordinanceId": "lyon.deliberation-2021-725-teletravail",
      "ordinanceTitle": "Mise en oeuvre du dispositif pérenne de télétravail à la Ville de Lyon (Délibération 2021/725)",
      "ordinanceMunicipality": "lyon",
      "ordinanceCountry": "FRA",
      "ordinanceKind": ":ordinance",
      "ordinanceNumber": "Délibération N.º 2021/725",
      "ordinanceUrl": "https://www.lyon.fr/blob?op=202105%2Fdelib%2F20210725.pdf",
      "ordinanceUrlProvenance": ":official-lyon-fr",
      "ordinanceEnactedDate": "2021-05-27",
      "ordinanceRetrievedAt": "2026-07-16",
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
            "lyon.deliberation-2021-1164-logements-sociaux"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "ordinance"
            },
            "Approbation de la politique d'attribution des logements sociaux (Délibération 2021/1164)"
          ],
          [
            {
              "$edn": "kw",
              "name": "municipality",
              "ns": "ordinance"
            },
            "lyon"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "ordinance"
            },
            "FRA"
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
            "Délibération N.º 2021/1164"
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "ordinance"
            },
            "https://lyon.fr/blob?op=202109%2Fdelib%2F20211164.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "official-lyon-fr"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "enacted-date",
              "ns": "ordinance"
            },
            "2021-09-30"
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
                  "name": "housing"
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
            "lyon.deliberation-2021-725-teletravail"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "ordinance"
            },
            "Mise en oeuvre du dispositif pérenne de télétravail à la Ville de Lyon (Délibération 2021/725)"
          ],
          [
            {
              "$edn": "kw",
              "name": "municipality",
              "ns": "ordinance"
            },
            "lyon"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "ordinance"
            },
            "FRA"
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
            "Délibération N.º 2021/725"
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "ordinance"
            },
            "https://www.lyon.fr/blob?op=202105%2Fdelib%2F20210725.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "official-lyon-fr"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "enacted-date",
              "ns": "ordinance"
            },
            "2021-05-27"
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
