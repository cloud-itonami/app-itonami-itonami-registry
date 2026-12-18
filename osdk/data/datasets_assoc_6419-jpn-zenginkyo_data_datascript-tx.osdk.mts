// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/6419-jpn-zenginkyo/data/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/6419-jpn-zenginkyo/data/datascript-tx.edn",
  "sourceSha256": "cede160f86b9bbf4b72b451ebc2e79da6be97ed96be4cd96d428173e8de2bf74",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "DataDatascriptTxEntry30"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":association-rule/addressee",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "addressee",
    "osdkProperty": "associationRuleAddressee",
    "occurrences": 6
  },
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
    "ednKey": ":association-rule/parameter-disposition",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "parameter-disposition",
    "osdkProperty": "associationRuleParameterDisposition",
    "occurrences": 6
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
    "objectApiName": "DataDatascriptTxEntry30",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-jpn-zenginkyo/data/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-jpn-zenginkyo/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-jpn-zenginkyo/data/datascript-tx.edn#item[0]",
      "associationRuleId": "zenginkyo.code-of-conduct",
      "associationRuleTitle": "Code of Conduct (倫理憲章)",
      "associationRuleAssociation": "zenginkyo",
      "associationRuleIsic": "6419",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":self-regulatory-code",
      "associationRuleUrl": "https://www.zenginkyo.or.jp/en/conduct/",
      "associationRuleUrlProvenance": ":official-association-site",
      "associationRuleEstablishedDate": "2005-11-22",
      "associationRuleLastRevisedDate": "2022-09-15",
      "associationRuleRetrievedAt": "2026-07-14",
      "associationRuleAddressee": ":member-bank",
      "associationRuleParameterDisposition": ":no-parameter",
      "associationRuleTopic": "[\":ethics\",\":member-conduct\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry30",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-jpn-zenginkyo/data/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-jpn-zenginkyo/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-jpn-zenginkyo/data/datascript-tx.edn#item[1]",
      "associationRuleId": "zenginkyo.agreements",
      "associationRuleTitle": "申し合わせ (Board-resolved Member-Bank Arrangements)",
      "associationRuleAssociation": "zenginkyo",
      "associationRuleIsic": "6419",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":self-regulatory-code",
      "associationRuleUrl": "https://www.zenginkyo.or.jp/agreement/",
      "associationRuleUrlProvenance": ":official-association-site",
      "associationRuleEstablishedDate": "",
      "associationRuleLastRevisedDate": "",
      "associationRuleRetrievedAt": "2026-07-14",
      "associationRuleAddressee": ":member-bank",
      "associationRuleParameterDisposition": ":no-parameter",
      "associationRuleTopic": "[\":consumer-protection\",\":fair-transaction\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry30",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-jpn-zenginkyo/data/datascript-tx.edn#item[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-jpn-zenginkyo/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-jpn-zenginkyo/data/datascript-tx.edn#item[2]",
      "associationRuleId": "zenginkyo.corporate-ib-unauthorized-withdrawal-response",
      "associationRuleTitle": "法人向けインターネット・バンキングに係る預金等の不正な払戻しへの対応について",
      "associationRuleAssociation": "zenginkyo",
      "associationRuleIsic": "6419",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":self-regulatory-code",
      "associationRuleUrl": "https://www.zenginkyo.or.jp/news/2014/n3344/",
      "associationRuleUrlProvenance": ":official-association-site",
      "associationRuleEstablishedDate": "2014-05-15",
      "associationRuleLastRevisedDate": "",
      "associationRuleRetrievedAt": "2026-07-29",
      "associationRuleAddressee": ":member-bank",
      "associationRuleParameterDisposition": ":delegates-to-adopter",
      "associationRuleTopic": "[\":corporate-internet-banking\",\":transfer-limit\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry30",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-jpn-zenginkyo/data/datascript-tx.edn#item[3]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-jpn-zenginkyo/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-jpn-zenginkyo/data/datascript-tx.edn#item[3]",
      "associationRuleId": "zenginkyo.corporate-ib-compensation",
      "associationRuleTitle": "法人向けインターネット・バンキングにおける預金等の不正な払戻しに関する補償の考え方について",
      "associationRuleAssociation": "zenginkyo",
      "associationRuleIsic": "6419",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":self-regulatory-code",
      "associationRuleUrl": "https://www.zenginkyo.or.jp/news/2014/n3349/",
      "associationRuleUrlProvenance": ":official-association-site",
      "associationRuleEstablishedDate": "2014-07-17",
      "associationRuleLastRevisedDate": "",
      "associationRuleRetrievedAt": "2026-07-29",
      "associationRuleAddressee": ":member-bank",
      "associationRuleParameterDisposition": ":conditions-liability-on-adopter-choice",
      "associationRuleTopic": "[\":corporate-internet-banking\",\":compensation\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry30",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-jpn-zenginkyo/data/datascript-tx.edn#item[4]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-jpn-zenginkyo/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-jpn-zenginkyo/data/datascript-tx.edn#item[4]",
      "associationRuleId": "zenginkyo.financial-crime-response",
      "associationRuleTitle": "金融犯罪への対応の徹底に係る申し合わせについて",
      "associationRuleAssociation": "zenginkyo",
      "associationRuleIsic": "6419",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":self-regulatory-code",
      "associationRuleUrl": "https://www.zenginkyo.or.jp/news/2024/n051001/",
      "associationRuleUrlProvenance": ":official-association-site",
      "associationRuleEstablishedDate": "2024-05-10",
      "associationRuleLastRevisedDate": "",
      "associationRuleRetrievedAt": "2026-07-29",
      "associationRuleAddressee": ":member-bank",
      "associationRuleParameterDisposition": ":no-parameter",
      "associationRuleTopic": "[\":financial-crime\",\":member-conduct\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry30",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-jpn-zenginkyo/data/datascript-tx.edn#item[5]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-jpn-zenginkyo/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-jpn-zenginkyo/data/datascript-tx.edn#item[5]",
      "associationRuleId": "zenginkyo.corporate-ib-fraud-alert",
      "associationRuleTitle": "法人向けインターネット・バンキングにおける不正送金にご注意！",
      "associationRuleAssociation": "zenginkyo",
      "associationRuleIsic": "6419",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":public-guidance",
      "associationRuleUrl": "https://www.zenginkyo.or.jp/topic/detail/nid/3563/",
      "associationRuleUrlProvenance": ":official-association-site",
      "associationRuleEstablishedDate": "",
      "associationRuleLastRevisedDate": "",
      "associationRuleRetrievedAt": "2026-07-29",
      "associationRuleAddressee": ":corporate-customer",
      "associationRuleParameterDisposition": ":delegates-to-adopter",
      "associationRuleTopic": "[\":corporate-internet-banking\",\":transfer-limit\"]"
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
            "zenginkyo.code-of-conduct"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Code of Conduct (倫理憲章)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "zenginkyo"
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
            "JPN"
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
            "https://www.zenginkyo.or.jp/en/conduct/"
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
            "2005-11-22"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "association-rule"
            },
            "2022-09-15"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-07-14"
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
                  "name": "ethics"
                },
                {
                  "$edn": "kw",
                  "name": "member-conduct"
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
            "zenginkyo.agreements"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "申し合わせ (Board-resolved Member-Bank Arrangements)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "zenginkyo"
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
            "JPN"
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
            "https://www.zenginkyo.or.jp/agreement/"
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
            "2026-07-14"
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
                  "name": "consumer-protection"
                },
                {
                  "$edn": "kw",
                  "name": "fair-transaction"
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
            "zenginkyo.corporate-ib-unauthorized-withdrawal-response"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "法人向けインターネット・バンキングに係る預金等の不正な払戻しへの対応について"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "zenginkyo"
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
            "JPN"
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
            "https://www.zenginkyo.or.jp/news/2014/n3344/"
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
            "2014-05-15"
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
              "name": "delegates-to-adopter"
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
                  "name": "corporate-internet-banking"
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
            "zenginkyo.corporate-ib-compensation"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "法人向けインターネット・バンキングにおける預金等の不正な払戻しに関する補償の考え方について"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "zenginkyo"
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
            "JPN"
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
            "https://www.zenginkyo.or.jp/news/2014/n3349/"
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
            "2014-07-17"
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
              "name": "conditions-liability-on-adopter-choice"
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
                  "name": "corporate-internet-banking"
                },
                {
                  "$edn": "kw",
                  "name": "compensation"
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
            "zenginkyo.financial-crime-response"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "金融犯罪への対応の徹底に係る申し合わせについて"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "zenginkyo"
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
            "JPN"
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
            "https://www.zenginkyo.or.jp/news/2024/n051001/"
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
            "2024-05-10"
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
                  "name": "financial-crime"
                },
                {
                  "$edn": "kw",
                  "name": "member-conduct"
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
            "zenginkyo.corporate-ib-fraud-alert"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "法人向けインターネット・バンキングにおける不正送金にご注意！"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "zenginkyo"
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
            "JPN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "public-guidance"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.zenginkyo.or.jp/topic/detail/nid/3563/"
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
              "name": "corporate-customer"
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
              "name": "delegates-to-adopter"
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
                  "name": "corporate-internet-banking"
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
