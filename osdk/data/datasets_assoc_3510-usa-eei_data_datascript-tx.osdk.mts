// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/3510-usa-eei/data/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/3510-usa-eei/data/datascript-tx.edn",
  "sourceSha256": "324d8f85d437e8820a44d33b2bd4c60be9ceb17d2834d408bf6a9d64a355fc41",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "DataDatascriptTxEntry10"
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
    "objectApiName": "DataDatascriptTxEntry10",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/3510-usa-eei/data/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/3510-usa-eei/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/3510-usa-eei/data/datascript-tx.edn#item[0]",
      "associationRuleId": "eei.mutual-assistance-agreement",
      "associationRuleTitle": "Edison Electric Institute Mutual Assistance Agreement",
      "associationRuleAssociation": "eei",
      "associationRuleIsic": "3510",
      "associationRuleCountry": "USA",
      "associationRuleKind": ":self-regulatory-code",
      "associationRuleUrl": "https://www.eei.org/-/media/Project/EEI/Documents/Issues-and-Policy/Reliability-and-Emergency-Response/MAAgreementGovPrinc.pdf",
      "associationRuleUrlProvenance": ":official-association-site",
      "associationRuleRetrievedAt": "2026-07-15",
      "associationRuleTopic": "[\":emergency-response\",\":mutual-aid\"]",
      "associationRuleEstablishedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry10",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/3510-usa-eei/data/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/3510-usa-eei/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/3510-usa-eei/data/datascript-tx.edn#item[1]",
      "associationRuleId": "eei.about-profile",
      "associationRuleTitle": "About EEI (organization profile)",
      "associationRuleAssociation": "eei",
      "associationRuleIsic": "3510",
      "associationRuleCountry": "USA",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.eei.org/en/about-eei/about",
      "associationRuleUrlProvenance": ":official-association-site",
      "associationRuleRetrievedAt": "2026-07-15",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleEstablishedDate": "1933"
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
            "eei.mutual-assistance-agreement"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Edison Electric Institute Mutual Assistance Agreement"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "eei"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "3510"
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
            "https://www.eei.org/-/media/Project/EEI/Documents/Issues-and-Policy/Reliability-and-Emergency-Response/MAAgreementGovPrinc.pdf"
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
            "2026-07-15"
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
                  "name": "emergency-response"
                },
                {
                  "$edn": "kw",
                  "name": "mutual-aid"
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
            "eei.about-profile"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "About EEI (organization profile)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "eei"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "3510"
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
            "https://www.eei.org/en/about-eei/about"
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
            "1933"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-07-15"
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
