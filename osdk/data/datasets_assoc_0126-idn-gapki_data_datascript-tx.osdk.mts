// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/0126-idn-gapki/data/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/0126-idn-gapki/data/datascript-tx.edn",
  "sourceSha256": "41d314809b1fe24e42ef014789a8b7beb0b8131dc57401a1a48aa25192162ba0",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "DataDatascriptTxEntry"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":association-rule/association",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "association",
    "osdkProperty": "associationRuleAssociation",
    "occurrences": 2
  },
  {
    "ednKey": ":association-rule/country",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "country",
    "osdkProperty": "associationRuleCountry",
    "occurrences": 2
  },
  {
    "ednKey": ":association-rule/established-date",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "established-date",
    "osdkProperty": "associationRuleEstablishedDate",
    "occurrences": 2
  },
  {
    "ednKey": ":association-rule/id",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "id",
    "osdkProperty": "associationRuleId",
    "occurrences": 2
  },
  {
    "ednKey": ":association-rule/isic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "isic",
    "osdkProperty": "associationRuleIsic",
    "occurrences": 2
  },
  {
    "ednKey": ":association-rule/kind",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "kind",
    "osdkProperty": "associationRuleKind",
    "occurrences": 2
  },
  {
    "ednKey": ":association-rule/retrieved-at",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "retrieved-at",
    "osdkProperty": "associationRuleRetrievedAt",
    "occurrences": 2
  },
  {
    "ednKey": ":association-rule/title",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "title",
    "osdkProperty": "associationRuleTitle",
    "occurrences": 2
  },
  {
    "ednKey": ":association-rule/topic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "topic",
    "osdkProperty": "associationRuleTopic",
    "occurrences": 2
  },
  {
    "ednKey": ":association-rule/url",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url",
    "osdkProperty": "associationRuleUrl",
    "occurrences": 2
  },
  {
    "ednKey": ":association-rule/url-provenance",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url-provenance",
    "osdkProperty": "associationRuleUrlProvenance",
    "occurrences": 2
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/0126-idn-gapki/data/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/0126-idn-gapki/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/0126-idn-gapki/data/datascript-tx.edn#item[0]",
      "associationRuleId": "gapki.founding-1981",
      "associationRuleTitle": "GAPKI founding (GAPKI History)",
      "associationRuleAssociation": "gapki",
      "associationRuleIsic": "0126",
      "associationRuleCountry": "IDN",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://gapki.id/en/gapki-history/",
      "associationRuleUrlProvenance": ":official-gapki-id",
      "associationRuleEstablishedDate": "1981-02-27",
      "associationRuleRetrievedAt": "2026-07-16",
      "associationRuleTopic": "[\":governance\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/0126-idn-gapki/data/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/0126-idn-gapki/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/0126-idn-gapki/data/datascript-tx.edn#item[1]",
      "associationRuleId": "gapki.45-tahun-gapki-book-2026",
      "associationRuleTitle": "'45 Tahun GAPKI untuk Negeri' history book presented at 45th anniversary",
      "associationRuleAssociation": "gapki",
      "associationRuleIsic": "0126",
      "associationRuleCountry": "IDN",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://gapki.id/en/news/2026/05/05/gapki-releases-palm-history-book-recounting-ris-catch-up-with-malaysia/",
      "associationRuleUrlProvenance": ":official-gapki-id",
      "associationRuleEstablishedDate": "2026-04-29",
      "associationRuleRetrievedAt": "2026-07-16",
      "associationRuleTopic": "[\":governance\"]"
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
              "ns": "association-rule"
            },
            "gapki.founding-1981"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "GAPKI founding (GAPKI History)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "gapki"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "0126"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "IDN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "governance-program"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://gapki.id/en/gapki-history/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-gapki-id"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1981-02-27"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-07-16"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "association-rule"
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
        "defaultNs": "association-rule"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "association-rule"
            },
            "gapki.45-tahun-gapki-book-2026"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "'45 Tahun GAPKI untuk Negeri' history book presented at 45th anniversary"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "gapki"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "0126"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "IDN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "governance-program"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://gapki.id/en/news/2026/05/05/gapki-releases-palm-history-book-recounting-ris-catch-up-with-malaysia/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-gapki-id"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2026-04-29"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-07-16"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "association-rule"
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
        "defaultNs": "association-rule"
      }
    ]
  }
] as const;
