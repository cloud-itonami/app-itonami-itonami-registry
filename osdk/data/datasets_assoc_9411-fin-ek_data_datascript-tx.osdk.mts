// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-fin-ek/data/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-fin-ek/data/datascript-tx.edn",
  "sourceSha256": "89ffce9dab56bde0d6087e227f74042d9d4bb20872165c53d14443ef399baa77",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "DataDatascriptTxEntry59"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":association-rule/association",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "association",
    "osdkProperty": "associationRuleAssociation",
    "occurrences": 10
  },
  {
    "ednKey": ":association-rule/country",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "country",
    "osdkProperty": "associationRuleCountry",
    "occurrences": 10
  },
  {
    "ednKey": ":association-rule/date-precision",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "date-precision",
    "osdkProperty": "associationRuleDatePrecision",
    "occurrences": 3
  },
  {
    "ednKey": ":association-rule/date-unknown-because",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "date-unknown-because",
    "osdkProperty": "associationRuleDateUnknownBecause",
    "occurrences": 7
  },
  {
    "ednKey": ":association-rule/established-date",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "established-date",
    "osdkProperty": "associationRuleEstablishedDate",
    "occurrences": 3
  },
  {
    "ednKey": ":association-rule/id",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "id",
    "osdkProperty": "associationRuleId",
    "occurrences": 10
  },
  {
    "ednKey": ":association-rule/isic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "isic",
    "osdkProperty": "associationRuleIsic",
    "occurrences": 10
  },
  {
    "ednKey": ":association-rule/kind",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "kind",
    "osdkProperty": "associationRuleKind",
    "occurrences": 10
  },
  {
    "ednKey": ":association-rule/retrieved-at",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "retrieved-at",
    "osdkProperty": "associationRuleRetrievedAt",
    "occurrences": 10
  },
  {
    "ednKey": ":association-rule/source-article",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "source-article",
    "osdkProperty": "associationRuleSourceArticle",
    "occurrences": 10
  },
  {
    "ednKey": ":association-rule/source-quote",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "source-quote",
    "osdkProperty": "associationRuleSourceQuote",
    "occurrences": 10
  },
  {
    "ednKey": ":association-rule/title",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "title",
    "osdkProperty": "associationRuleTitle",
    "occurrences": 10
  },
  {
    "ednKey": ":association-rule/topic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "topic",
    "osdkProperty": "associationRuleTopic",
    "occurrences": 10
  },
  {
    "ednKey": ":association-rule/url",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url",
    "osdkProperty": "associationRuleUrl",
    "occurrences": 10
  },
  {
    "ednKey": ":association-rule/url-provenance",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url-provenance",
    "osdkProperty": "associationRuleUrlProvenance",
    "occurrences": 10
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "DataDatascriptTxEntry59",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fin-ek/data/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fin-ek/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fin-ek/data/datascript-tx.edn#item[0]",
      "associationRuleId": "ek.predecessor-1907-general-employers-confederation",
      "associationRuleTitle": "The General Employers' Confederation of Finland, EK's earliest predecessor, established 1907",
      "associationRuleAssociation": "ek",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "FIN",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://en.wikipedia.org/wiki/Confederation_of_Finnish_Industries",
      "associationRuleUrlProvenance": ":wikipedia-corroborated",
      "associationRuleSourceArticle": "Confederation of Finnish Industries",
      "associationRuleSourceQuote": "dates back to 1907",
      "associationRuleEstablishedDate": "1907",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry59",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fin-ek/data/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fin-ek/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fin-ek/data/datascript-tx.edn#item[1]",
      "associationRuleId": "ek.founding-2005-pt-tt-merger",
      "associationRuleTitle": "EK began operations at the start of 2005, formed by the merger of Palvelutyonantajat (PT) and Teollisuuden ja Tyonantajain Keskusliitto (TT)",
      "associationRuleAssociation": "ek",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "FIN",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://fi.wikipedia.org/wiki/Elinkeinoel%C3%A4m%C3%A4n_keskusliitto",
      "associationRuleUrlProvenance": ":wikipedia-corroborated",
      "associationRuleSourceArticle": "Elinkeinoelaman keskusliitto",
      "associationRuleSourceQuote": "vuoden 2005 alussa",
      "associationRuleEstablishedDate": "2005",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry59",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fin-ek/data/datascript-tx.edn#item[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fin-ek/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fin-ek/data/datascript-tx.edn#item[2]",
      "associationRuleId": "ek.scale-17-associations-15000-companies",
      "associationRuleTitle": "EK represents 17 sectoral member associations, over 15 000 member companies and some 900 000 employees",
      "associationRuleAssociation": "ek",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "FIN",
      "associationRuleKind": ":membership-rule",
      "associationRuleUrl": "https://ek.fi/tietoa-meista/mika-on-ek/",
      "associationRuleUrlProvenance": ":official-ek-fi",
      "associationRuleSourceArticle": "Mika on EK?",
      "associationRuleSourceQuote": "15 000 jäsenyritystä",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":membership\"]",
      "associationRuleDateUnknownBecause": ":page-states-standing-figures-without-dating-them"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry59",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fin-ek/data/datascript-tx.edn#item[3]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fin-ek/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fin-ek/data/datascript-tx.edn#item[3]",
      "associationRuleId": "ek.member-association-roster",
      "associationRuleTitle": "EK's member associations are named on its own roster page, each a registered association (ry)",
      "associationRuleAssociation": "ek",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "FIN",
      "associationRuleKind": ":membership-rule",
      "associationRuleUrl": "https://ek.fi/tietoa-meista/organisaatio/ekn-jasenliitot/",
      "associationRuleUrlProvenance": ":official-ek-fi",
      "associationRuleSourceArticle": "EK:n jasenliitot",
      "associationRuleSourceQuote": "Teknologiateollisuus ry",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":membership\"]",
      "associationRuleDateUnknownBecause": ":page-is-a-standing-roster"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry59",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fin-ek/data/datascript-tx.edn#item[4]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fin-ek/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fin-ek/data/datascript-tx.edn#item[4]",
      "associationRuleId": "ek.governance-edustajisto-125-highest-authority",
      "associationRuleTitle": "Highest decision-making power in EK is exercised by a 125-member representative assembly (edustajisto)",
      "associationRuleAssociation": "ek",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "FIN",
      "associationRuleKind": ":constitutive-instrument",
      "associationRuleUrl": "https://ek.fi/tietoa-meista/organisaatio/",
      "associationRuleUrlProvenance": ":official-ek-fi",
      "associationRuleSourceArticle": "Organisaatio",
      "associationRuleSourceQuote": "125-henkinen edustajisto",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":governance\",\":corporate-form\"]",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry59",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fin-ek/data/datascript-tx.edn#item[5]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fin-ek/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fin-ek/data/datascript-tx.edn#item[5]",
      "associationRuleId": "ek.yrittajavaltuuskunta-advisory-body",
      "associationRuleTitle": "EK's Entrepreneur Council, chosen annually and made up of about a hundred leading entrepreneurs, is an advisory body",
      "associationRuleAssociation": "ek",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "FIN",
      "associationRuleKind": ":constitutive-instrument",
      "associationRuleUrl": "https://ek.fi/tietoa-meista/organisaatio/yrittajavaltuuskunta/",
      "associationRuleUrlProvenance": ":official-ek-fi",
      "associationRuleSourceArticle": "Yrittajavaltuuskunta",
      "associationRuleSourceQuote": "eturivin yrittäjästä",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry59",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fin-ek/data/datascript-tx.edn#item[6]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fin-ek/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fin-ek/data/datascript-tx.edn#item[6]",
      "associationRuleId": "ek.strategy-market-economy-responsibility-entrepreneurship",
      "associationRuleTitle": "EK states that it acts on the principles of market economy, responsibility and entrepreneurship",
      "associationRuleAssociation": "ek",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "FIN",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://ek.fi/tietoa-meista/ekn-strategia-tehtavana-menestyva-suomi/",
      "associationRuleUrlProvenance": ":official-ek-fi",
      "associationRuleSourceArticle": "EK:n strategia",
      "associationRuleSourceQuote": "vastuullisuuden ja yrittäjyyden",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ":page-does-not-date-the-strategy"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry59",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fin-ek/data/datascript-tx.edn#item[7]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fin-ek/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fin-ek/data/datascript-tx.edn#item[7]",
      "associationRuleId": "ek.brussels-office-since-1974",
      "associationRuleTitle": "EK has had its own office in Brussels since 1974",
      "associationRuleAssociation": "ek",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "FIN",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://ek.fi/tietoa-meista/mika-on-ek/mika-on-ek/",
      "associationRuleUrlProvenance": ":official-ek-fi",
      "associationRuleSourceArticle": "Mita EK tekee?",
      "associationRuleSourceQuote": "toimisto Brysselissä vuodesta 1974",
      "associationRuleEstablishedDate": "1974",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry59",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fin-ek/data/datascript-tx.edn#item[8]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fin-ek/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fin-ek/data/datascript-tx.edn#item[8]",
      "associationRuleId": "ek.eu-transparency-register-number",
      "associationRuleTitle": "EK is entered in the EU institutions' Transparency Register under number 1274604847-34",
      "associationRuleAssociation": "ek",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "FIN",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://ek.fi/en/about-us/ek-in-brussels/",
      "associationRuleUrlProvenance": ":official-ek-fi",
      "associationRuleSourceArticle": "EK in Brussels",
      "associationRuleSourceQuote": "REG number is: 1274604847-34",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-registration"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry59",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fin-ek/data/datascript-tx.edn#item[9]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fin-ek/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fin-ek/data/datascript-tx.edn#item[9]",
      "associationRuleId": "ek.businesseurope-member-federation",
      "associationRuleTitle": "EK is BusinessEurope's Finnish member federation",
      "associationRuleAssociation": "ek",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "FIN",
      "associationRuleKind": ":membership-rule",
      "associationRuleUrl": "https://www.businesseurope.eu/member/confederation-of-finnish-industries-ek/",
      "associationRuleUrlProvenance": ":official-businesseurope-eu",
      "associationRuleSourceArticle": "Confederation of Finnish Industries - EK",
      "associationRuleSourceQuote": "Confederation of Finnish Industries",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":membership\"]",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-membership"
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
            "ek.predecessor-1907-general-employers-confederation"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The General Employers' Confederation of Finland, EK's earliest predecessor, established 1907"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ek"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "9411"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "FIN"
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
            "https://en.wikipedia.org/wiki/Confederation_of_Finnish_Industries"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "wikipedia-corroborated"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Confederation of Finnish Industries"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "dates back to 1907"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1907"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-precision",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "year"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-11"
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
            "ek.founding-2005-pt-tt-merger"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "EK began operations at the start of 2005, formed by the merger of Palvelutyonantajat (PT) and Teollisuuden ja Tyonantajain Keskusliitto (TT)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ek"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "9411"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "FIN"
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
            "https://fi.wikipedia.org/wiki/Elinkeinoel%C3%A4m%C3%A4n_keskusliitto"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "wikipedia-corroborated"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Elinkeinoelaman keskusliitto"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "vuoden 2005 alussa"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2005"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-precision",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "year"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-11"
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
            "ek.scale-17-associations-15000-companies"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "EK represents 17 sectoral member associations, over 15 000 member companies and some 900 000 employees"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ek"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "9411"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "FIN"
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
            "https://ek.fi/tietoa-meista/mika-on-ek/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-ek-fi"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Mika on EK?"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "15 000 jäsenyritystä"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-states-standing-figures-without-dating-them"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-11"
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
                  "name": "membership"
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
            "ek.member-association-roster"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "EK's member associations are named on its own roster page, each a registered association (ry)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ek"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "9411"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "FIN"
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
            "https://ek.fi/tietoa-meista/organisaatio/ekn-jasenliitot/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-ek-fi"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "EK:n jasenliitot"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Teknologiateollisuus ry"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-is-a-standing-roster"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-11"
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
                  "name": "membership"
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
            "ek.governance-edustajisto-125-highest-authority"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Highest decision-making power in EK is exercised by a 125-member representative assembly (edustajisto)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ek"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "9411"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "FIN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "constitutive-instrument"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://ek.fi/tietoa-meista/organisaatio/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-ek-fi"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Organisaatio"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "125-henkinen edustajisto"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-states-a-standing-arrangement"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-11"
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
                  "name": "corporate-form"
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
            "ek.yrittajavaltuuskunta-advisory-body"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "EK's Entrepreneur Council, chosen annually and made up of about a hundred leading entrepreneurs, is an advisory body"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ek"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "9411"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "FIN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "constitutive-instrument"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://ek.fi/tietoa-meista/organisaatio/yrittajavaltuuskunta/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-ek-fi"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Yrittajavaltuuskunta"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "eturivin yrittäjästä"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-states-a-standing-arrangement"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-11"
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
            "ek.strategy-market-economy-responsibility-entrepreneurship"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "EK states that it acts on the principles of market economy, responsibility and entrepreneurship"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ek"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "9411"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "FIN"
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
            "https://ek.fi/tietoa-meista/ekn-strategia-tehtavana-menestyva-suomi/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-ek-fi"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "EK:n strategia"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "vastuullisuuden ja yrittäjyyden"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-does-not-date-the-strategy"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-11"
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
            "ek.brussels-office-since-1974"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "EK has had its own office in Brussels since 1974"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ek"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "9411"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "FIN"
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
            "https://ek.fi/tietoa-meista/mika-on-ek/mika-on-ek/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-ek-fi"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Mita EK tekee?"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "toimisto Brysselissä vuodesta 1974"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1974"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-precision",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "year"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-11"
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
            "ek.eu-transparency-register-number"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "EK is entered in the EU institutions' Transparency Register under number 1274604847-34"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ek"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "9411"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "FIN"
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
            "https://ek.fi/en/about-us/ek-in-brussels/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-ek-fi"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "EK in Brussels"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "REG number is: 1274604847-34"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-states-a-standing-registration"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-11"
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
            "ek.businesseurope-member-federation"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "EK is BusinessEurope's Finnish member federation"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ek"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "9411"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "FIN"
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
            "https://www.businesseurope.eu/member/confederation-of-finnish-industries-ek/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-businesseurope-eu"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Confederation of Finnish Industries - EK"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Confederation of Finnish Industries"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-states-a-standing-membership"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-11"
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
                  "name": "membership"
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
