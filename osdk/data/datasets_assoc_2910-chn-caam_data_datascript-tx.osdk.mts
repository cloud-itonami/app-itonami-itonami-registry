// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/2910-chn-caam/data/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/2910-chn-caam/data/datascript-tx.edn",
  "sourceSha256": "4c85415d0f3067430cb3d2bd1d05de64aceb8f1bae2835b39192d22d6973f15a",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "DataDatascriptTxEntry7"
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
    "occurrences": 1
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
    "ednKey": ":association-rule/last-revised-date",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "last-revised-date",
    "osdkProperty": "associationRuleLastRevisedDate",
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
    "objectApiName": "DataDatascriptTxEntry7",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/2910-chn-caam/data/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/2910-chn-caam/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/2910-chn-caam/data/datascript-tx.edn#item[0]",
      "associationRuleId": "caam.about-organization",
      "associationRuleTitle": "中国汽车工业协会简介 (About CAAM, organization profile)",
      "associationRuleAssociation": "caam",
      "associationRuleIsic": "2910",
      "associationRuleCountry": "CHN",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "http://www.caam.org.cn/chn/2/cate_7/con_5223237.html",
      "associationRuleUrlProvenance": ":official-association-site",
      "associationRuleEstablishedDate": "1990-01-01",
      "associationRuleLastRevisedDate": "2023-06-12",
      "associationRuleRetrievedAt": "2026-07-27",
      "associationRuleTopic": "[\":governance\",\":standards\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry7",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/2910-chn-caam/data/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/2910-chn-caam/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/2910-chn-caam/data/datascript-tx.edn#item[1]",
      "associationRuleId": "caam.industry-self-discipline-scope",
      "associationRuleTitle": "行业自律 (industry self-discipline), one of CAAM's twelve stated 业务范围",
      "associationRuleAssociation": "caam",
      "associationRuleIsic": "2910",
      "associationRuleCountry": "CHN",
      "associationRuleKind": ":self-regulatory-mandate",
      "associationRuleUrl": "http://www.caam.org.cn/chn/2/cate_7/con_5223237.html",
      "associationRuleUrlProvenance": ":official-association-site",
      "associationRuleEstablishedDate": "",
      "associationRuleLastRevisedDate": "2023-06-12",
      "associationRuleRetrievedAt": "2026-07-27",
      "associationRuleTopic": "[\":self-discipline\"]"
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
            "caam.about-organization"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "中国汽车工业协会简介 (About CAAM, organization profile)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "caam"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "2910"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "CHN"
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
            "http://www.caam.org.cn/chn/2/cate_7/con_5223237.html"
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
            "1990-01-01"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "association-rule"
            },
            "2023-06-12"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-07-27"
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
                  "name": "standards"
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
            "caam.industry-self-discipline-scope"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "行业自律 (industry self-discipline), one of CAAM's twelve stated 业务范围"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "caam"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "2910"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "CHN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "self-regulatory-mandate"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "http://www.caam.org.cn/chn/2/cate_7/con_5223237.html"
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
              "name": "last-revised-date",
              "ns": "association-rule"
            },
            "2023-06-12"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-07-27"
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
                  "name": "self-discipline"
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
