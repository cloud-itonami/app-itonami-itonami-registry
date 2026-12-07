// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-pol-lewiatan/data/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-pol-lewiatan/data/datascript-tx.edn",
  "sourceSha256": "a34f0a2f6309fb67807fee6552b72fd1230272613a03a22aa25b1125a4d1c688",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "DataDatascriptTxEntry74"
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
    "occurrences": 8
  },
  {
    "ednKey": ":association-rule/date-unknown-because",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "date-unknown-because",
    "osdkProperty": "associationRuleDateUnknownBecause",
    "occurrences": 2
  },
  {
    "ednKey": ":association-rule/established-date",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "established-date",
    "osdkProperty": "associationRuleEstablishedDate",
    "occurrences": 8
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
    "objectApiName": "DataDatascriptTxEntry74",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pol-lewiatan/data/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pol-lewiatan/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pol-lewiatan/data/datascript-tx.edn#item[0]",
      "associationRuleId": "lewiatan.centralny-zwiazek-founding-1919-12-15",
      "associationRuleTitle": "Centralny Związek Polskiego Przemysłu, Górnictwa, Handlu i Finansów (Lewiatan's pre-war predecessor) founded 15 December 1919",
      "associationRuleAssociation": "lewiatan",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "POL",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://lewiatan.org/100-lat-lewiatana/",
      "associationRuleUrlProvenance": ":official-lewiatan-org",
      "associationRuleSourceArticle": "100 lat Lewiatana",
      "associationRuleSourceQuote": "15 grudnia został powołany do życia Centralny Związek Polskiego Przemysłu, Górnictwa, Handlu i Finansów.",
      "associationRuleEstablishedDate": "1919-12-15",
      "associationRuleDatePrecision": ":day",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry74",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pol-lewiatan/data/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pol-lewiatan/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pol-lewiatan/data/datascript-tx.edn#item[1]",
      "associationRuleId": "lewiatan.tradition-adopted-2004-10-28",
      "associationRuleTitle": "Polska Konfederacja Pracodawców Prywatnych took over the pre-war Centralny Związek's tradition and adopted the 'Lewiatan' name on 28 October 2004",
      "associationRuleAssociation": "lewiatan",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "POL",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://lewiatan.org/100-lat-lewiatana/",
      "associationRuleUrlProvenance": ":official-lewiatan-org",
      "associationRuleSourceArticle": "100 lat Lewiatana",
      "associationRuleSourceQuote": "28 października 2004 r. Polska Konfederacja Pracodawców Prywatnych przejęła tradycję przedwojennego Centralnego Związku",
      "associationRuleEstablishedDate": "2004-10-28",
      "associationRuleDatePrecision": ":day",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry74",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pol-lewiatan/data/datascript-tx.edn#item[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pol-lewiatan/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pol-lewiatan/data/datascript-tx.edn#item[2]",
      "associationRuleId": "lewiatan.przeglad-gospodarczy-first-issue-1920-04-01",
      "associationRuleTitle": "First issue of the Związek's own biweekly Przegląd Gospodarczy appeared 1 April 1920",
      "associationRuleAssociation": "lewiatan",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "POL",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://lewiatan.org/100-lat-lewiatana/",
      "associationRuleUrlProvenance": ":official-lewiatan-org",
      "associationRuleSourceArticle": "100 lat Lewiatana",
      "associationRuleSourceQuote": "1 kwietnia 1920 wyszedł pierwszy numer organu Związku, dwutygodnika „Przegląd Gospodarczy”.",
      "associationRuleEstablishedDate": "1920-04-01",
      "associationRuleDatePrecision": ":day",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":publications\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry74",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pol-lewiatan/data/datascript-tx.edn#item[3]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pol-lewiatan/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pol-lewiatan/data/datascript-tx.edn#item[3]",
      "associationRuleId": "lewiatan.name-shortened-2015",
      "associationRuleTitle": "Organisation's name shortened in 2015 to today's Konfederacja Lewiatan",
      "associationRuleAssociation": "lewiatan",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "POL",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://lewiatan.org/100-lat-lewiatana/",
      "associationRuleUrlProvenance": ":official-lewiatan-org",
      "associationRuleSourceArticle": "100 lat Lewiatana",
      "associationRuleSourceQuote": "W 2015 roku nazwę organizacji skrócono i dzisiaj jest znana jako Konfederacja Lewiatan.",
      "associationRuleEstablishedDate": "2015",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry74",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pol-lewiatan/data/datascript-tx.edn#item[4]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pol-lewiatan/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pol-lewiatan/data/datascript-tx.edn#item[4]",
      "associationRuleId": "lewiatan.wierzbicki-award-since-2004",
      "associationRuleTitle": "Lewiatan has awarded the annual Nagroda im. Andrzeja Wierzbickiego to entrepreneurs since 2004",
      "associationRuleAssociation": "lewiatan",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "POL",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://lewiatan.org/100-lat-lewiatana/",
      "associationRuleUrlProvenance": ":official-lewiatan-org",
      "associationRuleSourceArticle": "100 lat Lewiatana",
      "associationRuleSourceQuote": "Od 2004 r. Lewiatan przyznaje doroczną Nagrodę im. Andrzeja Wierzbickiego",
      "associationRuleEstablishedDate": "2004",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":awards\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry74",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pol-lewiatan/data/datascript-tx.edn#item[5]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pol-lewiatan/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pol-lewiatan/data/datascript-tx.edn#item[5]",
      "associationRuleId": "lewiatan.businesseurope-member-since-2002",
      "associationRuleTitle": "Lewiatan has been Poland's only employers' organisation in BusinessEurope since 2002",
      "associationRuleAssociation": "lewiatan",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "POL",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://lewiatan.org/businesseurope/",
      "associationRuleUrlProvenance": ":official-lewiatan-org",
      "associationRuleSourceArticle": "BusinessEurope",
      "associationRuleSourceQuote": "Konfederacja Lewiatan jako jedyna polska organizacja pracodawców jest członkiem BusinessEurope od 2002 roku",
      "associationRuleEstablishedDate": "2002",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":european-representation\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry74",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pol-lewiatan/data/datascript-tx.edn#item[6]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pol-lewiatan/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pol-lewiatan/data/datascript-tx.edn#item[6]",
      "associationRuleId": "lewiatan.brussels-office-since-2001",
      "associationRuleTitle": "Lewiatan has maintained a permanent Brussels office since 2001, as the only representative Polish employers' organisation to do so",
      "associationRuleAssociation": "lewiatan",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "POL",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://lewiatan.org/lewiatan-w-brukseli/",
      "associationRuleUrlProvenance": ":official-lewiatan-org",
      "associationRuleSourceArticle": "Lewiatan w Brukseli",
      "associationRuleSourceQuote": "Jako jedyna reprezentatywna organizacja pracodawców z Polski posiadamy na stałe biuro w Brukseli, które działa od 2001 roku.",
      "associationRuleEstablishedDate": "2001",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":european-representation\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry74",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pol-lewiatan/data/datascript-tx.edn#item[7]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pol-lewiatan/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pol-lewiatan/data/datascript-tx.edn#item[7]",
      "associationRuleId": "lewiatan.business-at-oecd-member-since-2023",
      "associationRuleTitle": "Lewiatan has been a member of Business at OECD (BIAC) since 2023",
      "associationRuleAssociation": "lewiatan",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "POL",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://lewiatan.org/business-at-oecd-biac/",
      "associationRuleUrlProvenance": ":official-lewiatan-org",
      "associationRuleSourceArticle": "Business at OECD (BIAC)",
      "associationRuleSourceQuote": "Od 2023 roku Konfederacja Lewiatan jest jej członkiem",
      "associationRuleEstablishedDate": "2023",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":international-representation\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry74",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pol-lewiatan/data/datascript-tx.edn#item[8]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pol-lewiatan/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pol-lewiatan/data/datascript-tx.edn#item[8]",
      "associationRuleId": "lewiatan.social-dialogue-council-participant",
      "associationRuleTitle": "Lewiatan takes part in the Rada Dialogu Społecznego as a representative employers' organisation",
      "associationRuleAssociation": "lewiatan",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "POL",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://lewiatan.org/rada-dialogu-spolecznego/",
      "associationRuleUrlProvenance": ":official-lewiatan-org",
      "associationRuleSourceArticle": "Rada Dialogu Społecznego",
      "associationRuleSourceQuote": "Konfederacja Lewiatan uczestniczy w pracach RDS jako reprezentatywna organizacja pracodawców.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":social-dialogue\"]",
      "associationRuleDateUnknownBecause": ":page-states-no-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry74",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pol-lewiatan/data/datascript-tx.edn#item[9]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pol-lewiatan/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pol-lewiatan/data/datascript-tx.edn#item[9]",
      "associationRuleId": "lewiatan.businesseurope-direct-member-federation",
      "associationRuleTitle": "BusinessEurope's own member directory lists Polish Confederation Lewiatan among the national business federations that are its direct members",
      "associationRuleAssociation": "lewiatan",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "POL",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.businesseurope.eu/member/polish-confederation-lewiatan/",
      "associationRuleUrlProvenance": ":official-businesseurope-eu",
      "associationRuleSourceArticle": "Member – Poland: Polish Confederation Lewiatan",
      "associationRuleSourceQuote": "We speak for enterprises of all sizes in 36 European countries whose national business federations are our direct members.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":european-representation\"]",
      "associationRuleDateUnknownBecause": ":page-states-no-date"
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
            "lewiatan.centralny-zwiazek-founding-1919-12-15"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Centralny Związek Polskiego Przemysłu, Górnictwa, Handlu i Finansów (Lewiatan's pre-war predecessor) founded 15 December 1919"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "lewiatan"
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
            "POL"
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
            "https://lewiatan.org/100-lat-lewiatana/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-lewiatan-org"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "100 lat Lewiatana"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "15 grudnia został powołany do życia Centralny Związek Polskiego Przemysłu, Górnictwa, Handlu i Finansów."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1919-12-15"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-precision",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "day"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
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
            "lewiatan.tradition-adopted-2004-10-28"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Polska Konfederacja Pracodawców Prywatnych took over the pre-war Centralny Związek's tradition and adopted the 'Lewiatan' name on 28 October 2004"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "lewiatan"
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
            "POL"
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
            "https://lewiatan.org/100-lat-lewiatana/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-lewiatan-org"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "100 lat Lewiatana"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "28 października 2004 r. Polska Konfederacja Pracodawców Prywatnych przejęła tradycję przedwojennego Centralnego Związku"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2004-10-28"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-precision",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "day"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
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
            "lewiatan.przeglad-gospodarczy-first-issue-1920-04-01"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "First issue of the Związek's own biweekly Przegląd Gospodarczy appeared 1 April 1920"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "lewiatan"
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
            "POL"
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
            "https://lewiatan.org/100-lat-lewiatana/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-lewiatan-org"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "100 lat Lewiatana"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "1 kwietnia 1920 wyszedł pierwszy numer organu Związku, dwutygodnika „Przegląd Gospodarczy”."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1920-04-01"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-precision",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "day"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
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
                  "name": "publications"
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
            "lewiatan.name-shortened-2015"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Organisation's name shortened in 2015 to today's Konfederacja Lewiatan"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "lewiatan"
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
            "POL"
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
            "https://lewiatan.org/100-lat-lewiatana/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-lewiatan-org"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "100 lat Lewiatana"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "W 2015 roku nazwę organizacji skrócono i dzisiaj jest znana jako Konfederacja Lewiatan."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2015"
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
            "2026-09-06"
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
            "lewiatan.wierzbicki-award-since-2004"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Lewiatan has awarded the annual Nagroda im. Andrzeja Wierzbickiego to entrepreneurs since 2004"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "lewiatan"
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
            "POL"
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
            "https://lewiatan.org/100-lat-lewiatana/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-lewiatan-org"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "100 lat Lewiatana"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Od 2004 r. Lewiatan przyznaje doroczną Nagrodę im. Andrzeja Wierzbickiego"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2004"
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
            "2026-09-06"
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
                  "name": "awards"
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
            "lewiatan.businesseurope-member-since-2002"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Lewiatan has been Poland's only employers' organisation in BusinessEurope since 2002"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "lewiatan"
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
            "POL"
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
            "https://lewiatan.org/businesseurope/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-lewiatan-org"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "BusinessEurope"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Konfederacja Lewiatan jako jedyna polska organizacja pracodawców jest członkiem BusinessEurope od 2002 roku"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2002"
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
            "2026-09-06"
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
                  "name": "european-representation"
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
            "lewiatan.brussels-office-since-2001"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Lewiatan has maintained a permanent Brussels office since 2001, as the only representative Polish employers' organisation to do so"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "lewiatan"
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
            "POL"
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
            "https://lewiatan.org/lewiatan-w-brukseli/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-lewiatan-org"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Lewiatan w Brukseli"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Jako jedyna reprezentatywna organizacja pracodawców z Polski posiadamy na stałe biuro w Brukseli, które działa od 2001 roku."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2001"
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
            "2026-09-06"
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
                  "name": "european-representation"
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
            "lewiatan.business-at-oecd-member-since-2023"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Lewiatan has been a member of Business at OECD (BIAC) since 2023"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "lewiatan"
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
            "POL"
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
            "https://lewiatan.org/business-at-oecd-biac/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-lewiatan-org"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Business at OECD (BIAC)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Od 2023 roku Konfederacja Lewiatan jest jej członkiem"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2023"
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
            "2026-09-06"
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
                  "name": "international-representation"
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
            "lewiatan.social-dialogue-council-participant"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Lewiatan takes part in the Rada Dialogu Społecznego as a representative employers' organisation"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "lewiatan"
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
            "POL"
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
            "https://lewiatan.org/rada-dialogu-spolecznego/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-lewiatan-org"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Rada Dialogu Społecznego"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Konfederacja Lewiatan uczestniczy w pracach RDS jako reprezentatywna organizacja pracodawców."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-states-no-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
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
                  "name": "social-dialogue"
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
            "lewiatan.businesseurope-direct-member-federation"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "BusinessEurope's own member directory lists Polish Confederation Lewiatan among the national business federations that are its direct members"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "lewiatan"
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
            "POL"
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
            "https://www.businesseurope.eu/member/polish-confederation-lewiatan/"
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
            "Member – Poland: Polish Confederation Lewiatan"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "We speak for enterprises of all sizes in 36 European countries whose national business federations are our direct members."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-states-no-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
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
                  "name": "european-representation"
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
