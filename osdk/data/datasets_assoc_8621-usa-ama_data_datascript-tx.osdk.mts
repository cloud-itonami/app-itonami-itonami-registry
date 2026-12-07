// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/8621-usa-ama/data/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/8621-usa-ama/data/datascript-tx.edn",
  "sourceSha256": "9de0a5ecd8c967f7b2d4619e150c3faf26f9aeeb4ce3e9e09bb9768cc368f371",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "DataDatascriptTxEntry45"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":association-rule/association",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "association",
    "osdkProperty": "associationRuleAssociation",
    "occurrences": 6
  },
  {
    "ednKey": ":association-rule/country",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "country",
    "osdkProperty": "associationRuleCountry",
    "occurrences": 6
  },
  {
    "ednKey": ":association-rule/established-date",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "established-date",
    "osdkProperty": "associationRuleEstablishedDate",
    "occurrences": 4
  },
  {
    "ednKey": ":association-rule/id",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "id",
    "osdkProperty": "associationRuleId",
    "occurrences": 6
  },
  {
    "ednKey": ":association-rule/isic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "isic",
    "osdkProperty": "associationRuleIsic",
    "occurrences": 6
  },
  {
    "ednKey": ":association-rule/kind",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "kind",
    "osdkProperty": "associationRuleKind",
    "occurrences": 6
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
    "occurrences": 6
  },
  {
    "ednKey": ":association-rule/title",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "title",
    "osdkProperty": "associationRuleTitle",
    "occurrences": 6
  },
  {
    "ednKey": ":association-rule/topic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "topic",
    "osdkProperty": "associationRuleTopic",
    "occurrences": 6
  },
  {
    "ednKey": ":association-rule/url",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url",
    "osdkProperty": "associationRuleUrl",
    "occurrences": 6
  },
  {
    "ednKey": ":association-rule/url-provenance",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url-provenance",
    "osdkProperty": "associationRuleUrlProvenance",
    "occurrences": 6
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "DataDatascriptTxEntry45",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/8621-usa-ama/data/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/8621-usa-ama/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/8621-usa-ama/data/datascript-tx.edn#item[0]",
      "associationRuleId": "ama.ama-history",
      "associationRuleTitle": "AMA History",
      "associationRuleAssociation": "ama",
      "associationRuleIsic": "8621",
      "associationRuleCountry": "USA",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.ama-assn.org/about/ama-history/ama-history",
      "associationRuleUrlProvenance": ":official-association-site",
      "associationRuleEstablishedDate": "1847",
      "associationRuleRetrievedAt": "2026-07-16",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry45",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/8621-usa-ama/data/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/8621-usa-ama/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/8621-usa-ama/data/datascript-tx.edn#item[1]",
      "associationRuleId": "ama.code-of-medical-ethics",
      "associationRuleTitle": "Code of Medical Ethics",
      "associationRuleAssociation": "ama",
      "associationRuleIsic": "8621",
      "associationRuleCountry": "USA",
      "associationRuleKind": ":self-regulatory-code",
      "associationRuleUrl": "https://www.ama-assn.org/about/ethics/why-does-medical-profession-need-code-ethics",
      "associationRuleUrlProvenance": ":official-association-site",
      "associationRuleEstablishedDate": "1847",
      "associationRuleRetrievedAt": "2026-07-16",
      "associationRuleTopic": "[\":ethics\",\":medical-ethics\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry45",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/8621-usa-ama/data/datascript-tx.edn#item[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/8621-usa-ama/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/8621-usa-ama/data/datascript-tx.edn#item[2]",
      "associationRuleId": "ama.principles-of-medical-ethics",
      "associationRuleTitle": "AMA Principles of Medical Ethics",
      "associationRuleAssociation": "ama",
      "associationRuleIsic": "8621",
      "associationRuleCountry": "USA",
      "associationRuleKind": ":self-regulatory-code",
      "associationRuleUrl": "https://code-medical-ethics.ama-assn.org/principles",
      "associationRuleUrlProvenance": ":official-association-site",
      "associationRuleEstablishedDate": "1957-06",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":ethics\",\":governance\"]",
      "associationRuleLastRevisedDate": "2001-06"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry45",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/8621-usa-ama/data/datascript-tx.edn#item[3]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/8621-usa-ama/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/8621-usa-ama/data/datascript-tx.edn#item[3]",
      "associationRuleId": "ama.declaration-of-professional-responsibility",
      "associationRuleTitle": "AMA Declaration of Professional Responsibility",
      "associationRuleAssociation": "ama",
      "associationRuleIsic": "8621",
      "associationRuleCountry": "USA",
      "associationRuleKind": ":self-regulatory-code",
      "associationRuleUrl": "https://www.ama-assn.org/delivering-care/ethics/ama-declaration-professional-responsibility",
      "associationRuleUrlProvenance": ":official-association-site",
      "associationRuleEstablishedDate": "2001-12-04",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":ethics\",\":professional-responsibility\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry45",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/8621-usa-ama/data/datascript-tx.edn#item[4]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/8621-usa-ama/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/8621-usa-ama/data/datascript-tx.edn#item[4]",
      "associationRuleId": "ama.council-ethical-judicial-affairs",
      "associationRuleTitle": "Council on Ethical & Judicial Affairs (CEJA)",
      "associationRuleAssociation": "ama",
      "associationRuleIsic": "8621",
      "associationRuleCountry": "USA",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.ama-assn.org/councils/council-ethical-judicial-affairs",
      "associationRuleUrlProvenance": ":official-association-site",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\",\":ethics\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry45",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/8621-usa-ama/data/datascript-tx.edn#item[5]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/8621-usa-ama/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/8621-usa-ama/data/datascript-tx.edn#item[5]",
      "associationRuleId": "ama.cpt",
      "associationRuleTitle": "CPT® (Current Procedural Terminology)",
      "associationRuleAssociation": "ama",
      "associationRuleIsic": "8621",
      "associationRuleCountry": "USA",
      "associationRuleKind": ":professional-standard",
      "associationRuleUrl": "https://www.ama-assn.org/practice-management/cpt",
      "associationRuleUrlProvenance": ":official-association-site",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":coding\",\":professional-standard\"]",
      "associationRuleLastRevisedDate": ""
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
            "ama.ama-history"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "AMA History"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ama"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "8621"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "USA"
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
            "https://www.ama-assn.org/about/ama-history/ama-history"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-association-site"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1847"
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
            "ama.code-of-medical-ethics"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Code of Medical Ethics"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ama"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "8621"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "USA"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "self-regulatory-code"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.ama-assn.org/about/ethics/why-does-medical-profession-need-code-ethics"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-association-site"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1847"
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
                  "name": "ethics"
                },
                {
                  "$edn": "kw",
                  "name": "medical-ethics"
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
            "ama.principles-of-medical-ethics"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "AMA Principles of Medical Ethics"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ama"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "8621"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "USA"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "self-regulatory-code"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://code-medical-ethics.ama-assn.org/principles"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-association-site"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1957-06"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "association-rule"
            },
            "2001-06"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-10"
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
                  "name": "ethics"
                },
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
            "ama.declaration-of-professional-responsibility"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "AMA Declaration of Professional Responsibility"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ama"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "8621"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "USA"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "self-regulatory-code"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.ama-assn.org/delivering-care/ethics/ama-declaration-professional-responsibility"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-association-site"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2001-12-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-10"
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
                  "name": "ethics"
                },
                {
                  "$edn": "kw",
                  "name": "professional-responsibility"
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
            "ama.council-ethical-judicial-affairs"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Council on Ethical & Judicial Affairs (CEJA)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ama"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "8621"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "USA"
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
            "https://www.ama-assn.org/councils/council-ethical-judicial-affairs"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-association-site"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-10"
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
                },
                {
                  "$edn": "kw",
                  "name": "ethics"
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
            "ama.cpt"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CPT® (Current Procedural Terminology)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ama"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "8621"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "USA"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "professional-standard"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.ama-assn.org/practice-management/cpt"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-association-site"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-10"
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
                  "name": "coding"
                },
                {
                  "$edn": "kw",
                  "name": "professional-standard"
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
