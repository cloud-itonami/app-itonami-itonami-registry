// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/6419-aus-aba/data/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/6419-aus-aba/data/datascript-tx.edn",
  "sourceSha256": "8b5a9d2ab80b084f37fca28a3e4eab802363eb57927804e6006e7136b02d1740",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "DataDatascriptTxEntry25"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":association-rule/addressee",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "addressee",
    "osdkProperty": "associationRuleAddressee",
    "occurrences": 3
  },
  {
    "ednKey": ":association-rule/association",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "association",
    "osdkProperty": "associationRuleAssociation",
    "occurrences": 3
  },
  {
    "ednKey": ":association-rule/country",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "country",
    "osdkProperty": "associationRuleCountry",
    "occurrences": 3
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
    "occurrences": 3
  },
  {
    "ednKey": ":association-rule/isic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "isic",
    "osdkProperty": "associationRuleIsic",
    "occurrences": 3
  },
  {
    "ednKey": ":association-rule/kind",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "kind",
    "osdkProperty": "associationRuleKind",
    "occurrences": 3
  },
  {
    "ednKey": ":association-rule/parameter-disposition",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "parameter-disposition",
    "osdkProperty": "associationRuleParameterDisposition",
    "occurrences": 3
  },
  {
    "ednKey": ":association-rule/retrieved-at",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "retrieved-at",
    "osdkProperty": "associationRuleRetrievedAt",
    "occurrences": 3
  },
  {
    "ednKey": ":association-rule/title",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "title",
    "osdkProperty": "associationRuleTitle",
    "occurrences": 3
  },
  {
    "ednKey": ":association-rule/topic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "topic",
    "osdkProperty": "associationRuleTopic",
    "occurrences": 3
  },
  {
    "ednKey": ":association-rule/url",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url",
    "osdkProperty": "associationRuleUrl",
    "occurrences": 3
  },
  {
    "ednKey": ":association-rule/url-provenance",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url-provenance",
    "osdkProperty": "associationRuleUrlProvenance",
    "occurrences": 3
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "DataDatascriptTxEntry25",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-aus-aba/data/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-aus-aba/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-aus-aba/data/datascript-tx.edn#item[0]",
      "associationRuleId": "aba.1985-restructure",
      "associationRuleTitle": "1985 restructure -- formation of the modern ABA (The ABA)",
      "associationRuleAssociation": "aba",
      "associationRuleIsic": "6419",
      "associationRuleCountry": "AUS",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.ausbanking.org.au/about-us/the-aba/",
      "associationRuleUrlProvenance": ":official-ausbanking-org-au",
      "associationRuleEstablishedDate": "1985",
      "associationRuleRetrievedAt": "2026-07-16",
      "associationRuleAddressee": ":member-bank",
      "associationRuleParameterDisposition": ":no-parameter",
      "associationRuleTopic": "[\":governance\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry25",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-aus-aba/data/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-aus-aba/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-aus-aba/data/datascript-tx.edn#item[1]",
      "associationRuleId": "aba.1997-mission-refocus",
      "associationRuleTitle": "1997 mission refocus toward advocacy (The ABA)",
      "associationRuleAssociation": "aba",
      "associationRuleIsic": "6419",
      "associationRuleCountry": "AUS",
      "associationRuleKind": ":policy-position",
      "associationRuleUrl": "https://www.ausbanking.org.au/about-us/the-aba/",
      "associationRuleUrlProvenance": ":official-ausbanking-org-au",
      "associationRuleEstablishedDate": "1997",
      "associationRuleRetrievedAt": "2026-07-16",
      "associationRuleAddressee": ":member-bank",
      "associationRuleParameterDisposition": ":no-parameter",
      "associationRuleTopic": "[\":governance\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry25",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-aus-aba/data/datascript-tx.edn#item[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-aus-aba/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-aus-aba/data/datascript-tx.edn#item[2]",
      "associationRuleId": "aba.scam-safe-accord",
      "associationRuleTitle": "Scam-Safe Accord (Keeping Australia Scam Safe)",
      "associationRuleAssociation": "aba",
      "associationRuleIsic": "6419",
      "associationRuleCountry": "AUS",
      "associationRuleKind": ":self-regulatory-code",
      "associationRuleUrl": "https://www.ausbanking.org.au/scam-safe-accord/",
      "associationRuleUrlProvenance": ":official-ausbanking-org-au",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-07-29",
      "associationRuleAddressee": ":member-bank",
      "associationRuleParameterDisposition": ":mandates-control-not-number",
      "associationRuleTopic": "[\":financial-crime\",\":transfer-limit\"]"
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
            "aba.1985-restructure"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "1985 restructure -- formation of the modern ABA (The ABA)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "aba"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "6419"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "AUS"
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
            "https://www.ausbanking.org.au/about-us/the-aba/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-ausbanking-org-au"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1985"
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
              "name": "addressee",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "member-bank"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "parameter-disposition",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "no-parameter"
            }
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
            "aba.1997-mission-refocus"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "1997 mission refocus toward advocacy (The ABA)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "aba"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "6419"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "AUS"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "policy-position"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.ausbanking.org.au/about-us/the-aba/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-ausbanking-org-au"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1997"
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
              "name": "addressee",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "member-bank"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "parameter-disposition",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "no-parameter"
            }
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
            "aba.scam-safe-accord"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Scam-Safe Accord (Keeping Australia Scam Safe)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "aba"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "6419"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "AUS"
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
            "https://www.ausbanking.org.au/scam-safe-accord/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-ausbanking-org-au"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-07-29"
          ],
          [
            {
              "$edn": "kw",
              "name": "addressee",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "member-bank"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "parameter-disposition",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "mandates-control-not-number"
            }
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
                  "name": "financial-crime"
                },
                {
                  "$edn": "kw",
                  "name": "transfer-limit"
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
