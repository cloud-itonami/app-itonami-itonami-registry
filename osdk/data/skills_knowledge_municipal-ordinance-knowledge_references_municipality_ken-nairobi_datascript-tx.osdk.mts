// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/ken-nairobi/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/ken-nairobi/datascript-tx.edn",
  "sourceSha256": "9008c75cde622671bc979ca8cb202b473c2c82265666c33654ef51b63a87b645",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "KenNairobiDatascriptTxEntry"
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
    "objectApiName": "KenNairobiDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/ken-nairobi/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/ken-nairobi/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/ken-nairobi/datascript-tx.edn#item[0]",
      "ordinanceId": "nairobi.solid-waste-management-act-2015",
      "ordinanceTitle": "Nairobi City County Solid Waste Management Act, 2015",
      "ordinanceMunicipality": "nairobi",
      "ordinanceCountry": "KEN",
      "ordinanceKind": ":ordinance",
      "ordinanceNumber": "No. 5 of 2015",
      "ordinanceUrl": "https://www.ecolex.org/details/legislation/nairobi-city-county-solid-waste-management-act-no-5-of-2015-lex-faoc162337/",
      "ordinanceUrlProvenance": ":official-ecolex-mirror",
      "ordinanceEnactedDate": "2015-10-22",
      "ordinanceRetrievedAt": "2026-07-16",
      "ordinanceTopic": "[\":waste-management\",\":environment\"]"
    }
  },
  {
    "objectApiName": "KenNairobiDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/ken-nairobi/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/ken-nairobi/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/ken-nairobi/datascript-tx.edn#item[1]",
      "ordinanceId": "nairobi.finance-act-2023",
      "ordinanceTitle": "The Nairobi City County Finance Act, 2023",
      "ordinanceMunicipality": "nairobi",
      "ordinanceCountry": "KEN",
      "ordinanceKind": ":ordinance",
      "ordinanceNumber": "No. 4 of 2023",
      "ordinanceUrl": "https://nairobiassembly.go.ke/ncca/wp-content/uploads/act/2023/The-Nairobi-City-County-Finance-Act-2023.pdf",
      "ordinanceUrlProvenance": ":official-nairobiassembly-go-ke",
      "ordinanceEnactedDate": "2023-10-13",
      "ordinanceRetrievedAt": "2026-07-16",
      "ordinanceTopic": "[\":taxation\"]"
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
            "nairobi.solid-waste-management-act-2015"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "ordinance"
            },
            "Nairobi City County Solid Waste Management Act, 2015"
          ],
          [
            {
              "$edn": "kw",
              "name": "municipality",
              "ns": "ordinance"
            },
            "nairobi"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "ordinance"
            },
            "KEN"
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
            "No. 5 of 2015"
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "ordinance"
            },
            "https://www.ecolex.org/details/legislation/nairobi-city-county-solid-waste-management-act-no-5-of-2015-lex-faoc162337/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "official-ecolex-mirror"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "enacted-date",
              "ns": "ordinance"
            },
            "2015-10-22"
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
            "nairobi.finance-act-2023"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "ordinance"
            },
            "The Nairobi City County Finance Act, 2023"
          ],
          [
            {
              "$edn": "kw",
              "name": "municipality",
              "ns": "ordinance"
            },
            "nairobi"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "ordinance"
            },
            "KEN"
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
            "No. 4 of 2023"
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "ordinance"
            },
            "https://nairobiassembly.go.ke/ncca/wp-content/uploads/act/2023/The-Nairobi-City-County-Finance-Act-2023.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "official-nairobiassembly-go-ke"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "enacted-date",
              "ns": "ordinance"
            },
            "2023-10-13"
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
                  "name": "taxation"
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
