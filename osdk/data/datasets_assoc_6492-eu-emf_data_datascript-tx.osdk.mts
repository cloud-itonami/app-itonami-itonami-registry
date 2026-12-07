// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/6492-eu-emf/data/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/6492-eu-emf/data/datascript-tx.edn",
  "sourceSha256": "5cb6bf29ac07ce450f31fba454cf97b0a9b60eca469f50a089d598e56f6eab9c",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 7,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "DataDatascriptTxEntry35"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":association-rule/association",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "association",
    "osdkProperty": "associationRuleAssociation",
    "occurrences": 7
  },
  {
    "ednKey": ":association-rule/country",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "country",
    "osdkProperty": "associationRuleCountry",
    "occurrences": 7
  },
  {
    "ednKey": ":association-rule/edition-provenance",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "edition-provenance",
    "osdkProperty": "associationRuleEditionProvenance",
    "occurrences": 1
  },
  {
    "ednKey": ":association-rule/edition-url",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "edition-url",
    "osdkProperty": "associationRuleEditionUrl",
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
    "occurrences": 7
  },
  {
    "ednKey": ":association-rule/isic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "isic",
    "osdkProperty": "associationRuleIsic",
    "occurrences": 7
  },
  {
    "ednKey": ":association-rule/kind",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "kind",
    "osdkProperty": "associationRuleKind",
    "occurrences": 7
  },
  {
    "ednKey": ":association-rule/note",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "note",
    "osdkProperty": "associationRuleNote",
    "occurrences": 3
  },
  {
    "ednKey": ":association-rule/quote",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "quote",
    "osdkProperty": "associationRuleQuote",
    "occurrences": 2
  },
  {
    "ednKey": ":association-rule/retrieved-at",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "retrieved-at",
    "osdkProperty": "associationRuleRetrievedAt",
    "occurrences": 7
  },
  {
    "ednKey": ":association-rule/title",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "title",
    "osdkProperty": "associationRuleTitle",
    "occurrences": 7
  },
  {
    "ednKey": ":association-rule/topic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "topic",
    "osdkProperty": "associationRuleTopic",
    "occurrences": 7
  },
  {
    "ednKey": ":association-rule/url",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url",
    "osdkProperty": "associationRuleUrl",
    "occurrences": 7
  },
  {
    "ednKey": ":association-rule/url-provenance",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url-provenance",
    "osdkProperty": "associationRuleUrlProvenance",
    "occurrences": 7
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "DataDatascriptTxEntry35",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6492-eu-emf/data/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6492-eu-emf/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6492-eu-emf/data/datascript-tx.edn#item[0]",
      "associationRuleUrlProvenance": ":official-association-site",
      "associationRuleTopic": "[\":governance\",\":mortgage-lending\"]",
      "associationRuleCountry": "EU",
      "associationRuleEstablishedDate": "1967",
      "associationRuleId": "emf.identity-and-mandate",
      "associationRuleIsic": "6492",
      "associationRuleRetrievedAt": "2026-08-01",
      "associationRuleTitle": "About EMF — mandate of the European Mortgage Federation",
      "associationRuleAssociation": "emf",
      "associationRuleQuote": "Established in 1967, the European Mortgage Federation (EMF) is the voice of the European mortgage industry on the retail side of the business, representing the interests of mortgage lenders at European level.",
      "associationRuleKind": ":association-mandate",
      "associationRuleUrl": "https://hypo.org/about-emf",
      "associationRuleNote": "",
      "associationRuleEditionProvenance": "",
      "associationRuleEditionUrl": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry35",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6492-eu-emf/data/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6492-eu-emf/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6492-eu-emf/data/datascript-tx.edn#item[1]",
      "associationRuleUrlProvenance": ":official-association-site",
      "associationRuleTopic": "[\":governance\",\":membership\"]",
      "associationRuleCountry": "EU",
      "associationRuleEstablishedDate": "",
      "associationRuleId": "emf.full-membership-eligibility",
      "associationRuleIsic": "6492",
      "associationRuleRetrievedAt": "2026-08-01",
      "associationRuleTitle": "EMF full membership eligibility rule",
      "associationRuleAssociation": "emf",
      "associationRuleQuote": "Full membership is open to associations, groups and organisations which are either licensed or represent credit institutions licensed in the European Union (EU), the European Economic Area (EEA) or in a country that is in accession negotiations with the European Union.",
      "associationRuleKind": ":membership-rule",
      "associationRuleUrl": "https://hypo.org/emf",
      "associationRuleNote": "The fetched About page also stated \"the EMF has 13 Full Members across 11 EU Member States as well as a number of Observer Members.\" The member list itself (https://hypo.org/emf-members) was NOT fetched, so no member association is named in this catalog.",
      "associationRuleEditionProvenance": "",
      "associationRuleEditionUrl": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry35",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6492-eu-emf/data/datascript-tx.edn#item[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6492-eu-emf/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6492-eu-emf/data/datascript-tx.edn#item[2]",
      "associationRuleUrlProvenance": ":official-association-site-index",
      "associationRuleTopic": "[\":market-statistics\",\":mortgage-lending\"]",
      "associationRuleCountry": "EU",
      "associationRuleEstablishedDate": "",
      "associationRuleId": "emf.hypostat",
      "associationRuleIsic": "6492",
      "associationRuleRetrievedAt": "2026-08-01",
      "associationRuleTitle": "EMF Hypostat — flagship statistical publication on European mortgage markets",
      "associationRuleAssociation": "emf",
      "associationRuleQuote": "",
      "associationRuleKind": ":statistical-publication",
      "associationRuleUrl": "https://hypo.org/emf-hypostat",
      "associationRuleNote": "The 2025 edition URL resolved and downloaded (4 MB PDF) but its text could NOT be extracted in this session, so nothing is quoted from inside it — neither its coverage, its country count nor its figures.",
      "associationRuleEditionProvenance": ":official-association-site-file",
      "associationRuleEditionUrl": "https://hypo.org/sites/default/files/2025-09/EMF_Hypostat_2025.pdf"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry35",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6492-eu-emf/data/datascript-tx.edn#item[3]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6492-eu-emf/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6492-eu-emf/data/datascript-tx.edn#item[3]",
      "associationRuleUrlProvenance": ":official-association-site-index",
      "associationRuleTopic": "[\":market-statistics\",\":mortgage-lending\"]",
      "associationRuleCountry": "EU",
      "associationRuleEstablishedDate": "",
      "associationRuleId": "emf.quarterly-review",
      "associationRuleIsic": "6492",
      "associationRuleRetrievedAt": "2026-08-01",
      "associationRuleTitle": "EMF Quarterly Review of European Mortgage Markets",
      "associationRuleAssociation": "emf",
      "associationRuleQuote": "",
      "associationRuleKind": ":market-review",
      "associationRuleUrl": "https://hypo.org/quarterly-review",
      "associationRuleNote": "",
      "associationRuleEditionProvenance": "",
      "associationRuleEditionUrl": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry35",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6492-eu-emf/data/datascript-tx.edn#item[4]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6492-eu-emf/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6492-eu-emf/data/datascript-tx.edn#item[4]",
      "associationRuleUrlProvenance": ":official-association-site-index",
      "associationRuleTopic": "[\":advocacy\",\":regulation\"]",
      "associationRuleCountry": "EU",
      "associationRuleEstablishedDate": "",
      "associationRuleId": "emf.position-papers",
      "associationRuleIsic": "6492",
      "associationRuleRetrievedAt": "2026-08-01",
      "associationRuleTitle": "EMF-ECBC Position Papers",
      "associationRuleAssociation": "emf",
      "associationRuleQuote": "",
      "associationRuleKind": ":position-paper-series",
      "associationRuleUrl": "https://hypo.org/position-papers",
      "associationRuleNote": "",
      "associationRuleEditionProvenance": "",
      "associationRuleEditionUrl": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry35",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6492-eu-emf/data/datascript-tx.edn#item[5]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6492-eu-emf/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6492-eu-emf/data/datascript-tx.edn#item[5]",
      "associationRuleUrlProvenance": ":official-association-site-index",
      "associationRuleTopic": "[\":covered-bonds\",\":funding\"]",
      "associationRuleCountry": "EU",
      "associationRuleEstablishedDate": "",
      "associationRuleId": "ecbc.fact-book",
      "associationRuleIsic": "6492",
      "associationRuleRetrievedAt": "2026-08-01",
      "associationRuleTitle": "ECBC Fact Book & Statistics (European Covered Bond Council)",
      "associationRuleAssociation": "emf",
      "associationRuleQuote": "",
      "associationRuleKind": ":statistical-publication",
      "associationRuleUrl": "https://hypo.org/ecbc-fact-book",
      "associationRuleNote": "Covered-bond funding is the wholesale side of the same mortgage lending this family's ISIC 6492 covers; it is catalogued here because the EMF and the ECBC are co-located and jointly published, not because covered bonds are a retail mortgage instrument.",
      "associationRuleEditionProvenance": "",
      "associationRuleEditionUrl": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry35",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6492-eu-emf/data/datascript-tx.edn#item[6]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6492-eu-emf/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6492-eu-emf/data/datascript-tx.edn#item[6]",
      "associationRuleUrlProvenance": ":official-association-site-index",
      "associationRuleTopic": "[\":covered-bonds\",\":regulation\",\":equivalence\"]",
      "associationRuleCountry": "EU",
      "associationRuleEstablishedDate": "",
      "associationRuleId": "ecbc.global-concept-note-third-country-equivalence",
      "associationRuleIsic": "6492",
      "associationRuleRetrievedAt": "2026-08-01",
      "associationRuleTitle": "ECBC Global Concept Note on Third Country Equivalence for Covered Bonds",
      "associationRuleAssociation": "emf",
      "associationRuleQuote": "",
      "associationRuleKind": ":industry-concept-note",
      "associationRuleUrl": "https://hypo.org/ecbc-global-concept-note-third-country-equivalence-covered-bonds",
      "associationRuleNote": "",
      "associationRuleEditionProvenance": "",
      "associationRuleEditionUrl": ""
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
              "name": "mortgage-lending"
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "country",
          "ns": "association-rule"
        },
        "EU"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date",
          "ns": "association-rule"
        },
        "1967"
      ],
      [
        {
          "$edn": "kw",
          "name": "id",
          "ns": "association-rule"
        },
        "emf.identity-and-mandate"
      ],
      [
        {
          "$edn": "kw",
          "name": "isic",
          "ns": "association-rule"
        },
        "6492"
      ],
      [
        {
          "$edn": "kw",
          "name": "retrieved-at",
          "ns": "association-rule"
        },
        "2026-08-01"
      ],
      [
        {
          "$edn": "kw",
          "name": "title",
          "ns": "association-rule"
        },
        "About EMF — mandate of the European Mortgage Federation"
      ],
      [
        {
          "$edn": "kw",
          "name": "association",
          "ns": "association-rule"
        },
        "emf"
      ],
      [
        {
          "$edn": "kw",
          "name": "quote",
          "ns": "association-rule"
        },
        "Established in 1967, the European Mortgage Federation (EMF) is the voice of the European mortgage industry on the retail side of the business, representing the interests of mortgage lenders at European level."
      ],
      [
        {
          "$edn": "kw",
          "name": "kind",
          "ns": "association-rule"
        },
        {
          "$edn": "kw",
          "name": "association-mandate"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "url",
          "ns": "association-rule"
        },
        "https://hypo.org/about-emf"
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
              "name": "membership"
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "country",
          "ns": "association-rule"
        },
        "EU"
      ],
      [
        {
          "$edn": "kw",
          "name": "note",
          "ns": "association-rule"
        },
        "The fetched About page also stated \"the EMF has 13 Full Members across 11 EU Member States as well as a number of Observer Members.\" The member list itself (https://hypo.org/emf-members) was NOT fetched, so no member association is named in this catalog."
      ],
      [
        {
          "$edn": "kw",
          "name": "id",
          "ns": "association-rule"
        },
        "emf.full-membership-eligibility"
      ],
      [
        {
          "$edn": "kw",
          "name": "isic",
          "ns": "association-rule"
        },
        "6492"
      ],
      [
        {
          "$edn": "kw",
          "name": "retrieved-at",
          "ns": "association-rule"
        },
        "2026-08-01"
      ],
      [
        {
          "$edn": "kw",
          "name": "title",
          "ns": "association-rule"
        },
        "EMF full membership eligibility rule"
      ],
      [
        {
          "$edn": "kw",
          "name": "association",
          "ns": "association-rule"
        },
        "emf"
      ],
      [
        {
          "$edn": "kw",
          "name": "quote",
          "ns": "association-rule"
        },
        "Full membership is open to associations, groups and organisations which are either licensed or represent credit institutions licensed in the European Union (EU), the European Economic Area (EEA) or in a country that is in accession negotiations with the European Union."
      ],
      [
        {
          "$edn": "kw",
          "name": "kind",
          "ns": "association-rule"
        },
        {
          "$edn": "kw",
          "name": "membership-rule"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "url",
          "ns": "association-rule"
        },
        "https://hypo.org/emf"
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
          "name": "url-provenance",
          "ns": "association-rule"
        },
        {
          "$edn": "kw",
          "name": "official-association-site-index"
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
              "name": "market-statistics"
            },
            {
              "$edn": "kw",
              "name": "mortgage-lending"
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "country",
          "ns": "association-rule"
        },
        "EU"
      ],
      [
        {
          "$edn": "kw",
          "name": "edition-provenance",
          "ns": "association-rule"
        },
        {
          "$edn": "kw",
          "name": "official-association-site-file"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "note",
          "ns": "association-rule"
        },
        "The 2025 edition URL resolved and downloaded (4 MB PDF) but its text could NOT be extracted in this session, so nothing is quoted from inside it — neither its coverage, its country count nor its figures."
      ],
      [
        {
          "$edn": "kw",
          "name": "id",
          "ns": "association-rule"
        },
        "emf.hypostat"
      ],
      [
        {
          "$edn": "kw",
          "name": "isic",
          "ns": "association-rule"
        },
        "6492"
      ],
      [
        {
          "$edn": "kw",
          "name": "retrieved-at",
          "ns": "association-rule"
        },
        "2026-08-01"
      ],
      [
        {
          "$edn": "kw",
          "name": "title",
          "ns": "association-rule"
        },
        "EMF Hypostat — flagship statistical publication on European mortgage markets"
      ],
      [
        {
          "$edn": "kw",
          "name": "association",
          "ns": "association-rule"
        },
        "emf"
      ],
      [
        {
          "$edn": "kw",
          "name": "edition-url",
          "ns": "association-rule"
        },
        "https://hypo.org/sites/default/files/2025-09/EMF_Hypostat_2025.pdf"
      ],
      [
        {
          "$edn": "kw",
          "name": "kind",
          "ns": "association-rule"
        },
        {
          "$edn": "kw",
          "name": "statistical-publication"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "url",
          "ns": "association-rule"
        },
        "https://hypo.org/emf-hypostat"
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
          "name": "url-provenance",
          "ns": "association-rule"
        },
        {
          "$edn": "kw",
          "name": "official-association-site-index"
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
              "name": "market-statistics"
            },
            {
              "$edn": "kw",
              "name": "mortgage-lending"
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "country",
          "ns": "association-rule"
        },
        "EU"
      ],
      [
        {
          "$edn": "kw",
          "name": "id",
          "ns": "association-rule"
        },
        "emf.quarterly-review"
      ],
      [
        {
          "$edn": "kw",
          "name": "isic",
          "ns": "association-rule"
        },
        "6492"
      ],
      [
        {
          "$edn": "kw",
          "name": "retrieved-at",
          "ns": "association-rule"
        },
        "2026-08-01"
      ],
      [
        {
          "$edn": "kw",
          "name": "title",
          "ns": "association-rule"
        },
        "EMF Quarterly Review of European Mortgage Markets"
      ],
      [
        {
          "$edn": "kw",
          "name": "association",
          "ns": "association-rule"
        },
        "emf"
      ],
      [
        {
          "$edn": "kw",
          "name": "kind",
          "ns": "association-rule"
        },
        {
          "$edn": "kw",
          "name": "market-review"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "url",
          "ns": "association-rule"
        },
        "https://hypo.org/quarterly-review"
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
          "name": "url-provenance",
          "ns": "association-rule"
        },
        {
          "$edn": "kw",
          "name": "official-association-site-index"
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
              "name": "advocacy"
            },
            {
              "$edn": "kw",
              "name": "regulation"
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "country",
          "ns": "association-rule"
        },
        "EU"
      ],
      [
        {
          "$edn": "kw",
          "name": "id",
          "ns": "association-rule"
        },
        "emf.position-papers"
      ],
      [
        {
          "$edn": "kw",
          "name": "isic",
          "ns": "association-rule"
        },
        "6492"
      ],
      [
        {
          "$edn": "kw",
          "name": "retrieved-at",
          "ns": "association-rule"
        },
        "2026-08-01"
      ],
      [
        {
          "$edn": "kw",
          "name": "title",
          "ns": "association-rule"
        },
        "EMF-ECBC Position Papers"
      ],
      [
        {
          "$edn": "kw",
          "name": "association",
          "ns": "association-rule"
        },
        "emf"
      ],
      [
        {
          "$edn": "kw",
          "name": "kind",
          "ns": "association-rule"
        },
        {
          "$edn": "kw",
          "name": "position-paper-series"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "url",
          "ns": "association-rule"
        },
        "https://hypo.org/position-papers"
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
          "name": "url-provenance",
          "ns": "association-rule"
        },
        {
          "$edn": "kw",
          "name": "official-association-site-index"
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
              "name": "covered-bonds"
            },
            {
              "$edn": "kw",
              "name": "funding"
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "country",
          "ns": "association-rule"
        },
        "EU"
      ],
      [
        {
          "$edn": "kw",
          "name": "note",
          "ns": "association-rule"
        },
        "Covered-bond funding is the wholesale side of the same mortgage lending this family's ISIC 6492 covers; it is catalogued here because the EMF and the ECBC are co-located and jointly published, not because covered bonds are a retail mortgage instrument."
      ],
      [
        {
          "$edn": "kw",
          "name": "id",
          "ns": "association-rule"
        },
        "ecbc.fact-book"
      ],
      [
        {
          "$edn": "kw",
          "name": "isic",
          "ns": "association-rule"
        },
        "6492"
      ],
      [
        {
          "$edn": "kw",
          "name": "retrieved-at",
          "ns": "association-rule"
        },
        "2026-08-01"
      ],
      [
        {
          "$edn": "kw",
          "name": "title",
          "ns": "association-rule"
        },
        "ECBC Fact Book & Statistics (European Covered Bond Council)"
      ],
      [
        {
          "$edn": "kw",
          "name": "association",
          "ns": "association-rule"
        },
        "emf"
      ],
      [
        {
          "$edn": "kw",
          "name": "kind",
          "ns": "association-rule"
        },
        {
          "$edn": "kw",
          "name": "statistical-publication"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "url",
          "ns": "association-rule"
        },
        "https://hypo.org/ecbc-fact-book"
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
          "name": "url-provenance",
          "ns": "association-rule"
        },
        {
          "$edn": "kw",
          "name": "official-association-site-index"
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
              "name": "covered-bonds"
            },
            {
              "$edn": "kw",
              "name": "regulation"
            },
            {
              "$edn": "kw",
              "name": "equivalence"
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "country",
          "ns": "association-rule"
        },
        "EU"
      ],
      [
        {
          "$edn": "kw",
          "name": "id",
          "ns": "association-rule"
        },
        "ecbc.global-concept-note-third-country-equivalence"
      ],
      [
        {
          "$edn": "kw",
          "name": "isic",
          "ns": "association-rule"
        },
        "6492"
      ],
      [
        {
          "$edn": "kw",
          "name": "retrieved-at",
          "ns": "association-rule"
        },
        "2026-08-01"
      ],
      [
        {
          "$edn": "kw",
          "name": "title",
          "ns": "association-rule"
        },
        "ECBC Global Concept Note on Third Country Equivalence for Covered Bonds"
      ],
      [
        {
          "$edn": "kw",
          "name": "association",
          "ns": "association-rule"
        },
        "emf"
      ],
      [
        {
          "$edn": "kw",
          "name": "kind",
          "ns": "association-rule"
        },
        {
          "$edn": "kw",
          "name": "industry-concept-note"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "url",
          "ns": "association-rule"
        },
        "https://hypo.org/ecbc-global-concept-note-third-country-equivalence-covered-bonds"
      ]
    ],
    "defaultNs": "association-rule"
  }
] as const;
