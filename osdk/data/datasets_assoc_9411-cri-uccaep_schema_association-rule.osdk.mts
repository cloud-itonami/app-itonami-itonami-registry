// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-cri-uccaep/schema/association-rule.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-cri-uccaep/schema/association-rule.edn",
  "sourceSha256": "2a5b8591ee970d2f1c99dacb32c1e984432603032b29ffa6143e3080b58872ef",
  "artifactKind": "schema",
  "schemaKind": "datascript-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "AssociationRuleRecord53"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":association-rule/association",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "association",
    "osdkProperty": "associationRuleAssociation",
    "occurrences": 1
  },
  {
    "ednKey": ":association-rule/country",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "country",
    "osdkProperty": "associationRuleCountry",
    "occurrences": 1
  },
  {
    "ednKey": ":association-rule/date-derivation",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "date-derivation",
    "osdkProperty": "associationRuleDateDerivation",
    "occurrences": 1
  },
  {
    "ednKey": ":association-rule/date-precision",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "date-precision",
    "osdkProperty": "associationRuleDatePrecision",
    "occurrences": 1
  },
  {
    "ednKey": ":association-rule/date-unknown-because",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "date-unknown-because",
    "osdkProperty": "associationRuleDateUnknownBecause",
    "occurrences": 1
  },
  {
    "ednKey": ":association-rule/established-date",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "established-date",
    "osdkProperty": "associationRuleEstablishedDate",
    "occurrences": 1
  },
  {
    "ednKey": ":association-rule/id",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "id",
    "osdkProperty": "associationRuleId",
    "occurrences": 1
  },
  {
    "ednKey": ":association-rule/isic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "isic",
    "osdkProperty": "associationRuleIsic",
    "occurrences": 1
  },
  {
    "ednKey": ":association-rule/kind",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "kind",
    "osdkProperty": "associationRuleKind",
    "occurrences": 1
  },
  {
    "ednKey": ":association-rule/last-revised-date",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "last-revised-date",
    "osdkProperty": "associationRuleLastRevisedDate",
    "occurrences": 1
  },
  {
    "ednKey": ":association-rule/retrieved-at",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "retrieved-at",
    "osdkProperty": "associationRuleRetrievedAt",
    "occurrences": 1
  },
  {
    "ednKey": ":association-rule/source-article",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "source-article",
    "osdkProperty": "associationRuleSourceArticle",
    "occurrences": 1
  },
  {
    "ednKey": ":association-rule/source-quote",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "source-quote",
    "osdkProperty": "associationRuleSourceQuote",
    "occurrences": 1
  },
  {
    "ednKey": ":association-rule/title",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "title",
    "osdkProperty": "associationRuleTitle",
    "occurrences": 1
  },
  {
    "ednKey": ":association-rule/topic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "topic",
    "osdkProperty": "associationRuleTopic",
    "occurrences": 1
  },
  {
    "ednKey": ":association-rule/url",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url",
    "osdkProperty": "associationRuleUrl",
    "occurrences": 1
  },
  {
    "ednKey": ":association-rule/url-provenance",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url-provenance",
    "osdkProperty": "associationRuleUrlProvenance",
    "occurrences": 1
  },
  {
    "ednKey": ":db/cardinality",
    "keyKind": "keyword",
    "namespace": "db",
    "localName": "cardinality",
    "osdkProperty": "dbCardinality",
    "occurrences": 1
  },
  {
    "ednKey": ":db/index",
    "keyKind": "keyword",
    "namespace": "db",
    "localName": "index",
    "osdkProperty": "dbIndex",
    "occurrences": 9
  },
  {
    "ednKey": ":db/unique",
    "keyKind": "keyword",
    "namespace": "db",
    "localName": "unique",
    "osdkProperty": "dbUnique",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "AssociationRuleRecord53",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/schema/association-rule.edn#datascript:association-rule",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/schema/association-rule.edn",
      "title": "association-rule (16 attributes)"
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
          "ns": "association-rule",
          "name": "id"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "unique"
              },
              {
                "$edn": "kw",
                "ns": "db.unique",
                "name": "identity"
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "association-rule",
          "name": "title"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "association-rule",
          "name": "association"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "association-rule",
          "name": "isic"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "association-rule",
          "name": "country"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "association-rule",
          "name": "kind"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "association-rule",
          "name": "url"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "association-rule",
          "name": "url-provenance"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "association-rule",
          "name": "source-article"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "association-rule",
          "name": "source-quote"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "association-rule",
          "name": "established-date"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "association-rule",
          "name": "last-revised-date"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "association-rule",
          "name": "date-precision"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "association-rule",
          "name": "date-unknown-because"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "association-rule",
          "name": "date-derivation"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "association-rule",
          "name": "retrieved-at"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "association-rule",
          "name": "topic"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "cardinality"
              },
              {
                "$edn": "kw",
                "ns": "db.cardinality",
                "name": "many"
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ]
    ]
  }
] as const;
