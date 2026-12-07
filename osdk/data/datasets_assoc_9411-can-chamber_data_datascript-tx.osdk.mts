// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-can-chamber/data/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-can-chamber/data/datascript-tx.edn",
  "sourceSha256": "48d40be163c4c6bf6f0f23940aab0c708b32a522d056ddf83381352c87c21fc2",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "DataDatascriptTxEntry50"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":association-rule/association",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "association",
    "osdkProperty": "associationRuleAssociation",
    "occurrences": 18
  },
  {
    "ednKey": ":association-rule/country",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "country",
    "osdkProperty": "associationRuleCountry",
    "occurrences": 18
  },
  {
    "ednKey": ":association-rule/date-precision",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "date-precision",
    "osdkProperty": "associationRuleDatePrecision",
    "occurrences": 14
  },
  {
    "ednKey": ":association-rule/date-unknown-because",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "date-unknown-because",
    "osdkProperty": "associationRuleDateUnknownBecause",
    "occurrences": 4
  },
  {
    "ednKey": ":association-rule/established-date",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "established-date",
    "osdkProperty": "associationRuleEstablishedDate",
    "occurrences": 12
  },
  {
    "ednKey": ":association-rule/id",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "id",
    "osdkProperty": "associationRuleId",
    "occurrences": 18
  },
  {
    "ednKey": ":association-rule/isic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "isic",
    "osdkProperty": "associationRuleIsic",
    "occurrences": 18
  },
  {
    "ednKey": ":association-rule/kind",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "kind",
    "osdkProperty": "associationRuleKind",
    "occurrences": 18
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
    "occurrences": 18
  },
  {
    "ednKey": ":association-rule/source-article",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "source-article",
    "osdkProperty": "associationRuleSourceArticle",
    "occurrences": 18
  },
  {
    "ednKey": ":association-rule/source-quote",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "source-quote",
    "osdkProperty": "associationRuleSourceQuote",
    "occurrences": 18
  },
  {
    "ednKey": ":association-rule/title",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "title",
    "osdkProperty": "associationRuleTitle",
    "occurrences": 18
  },
  {
    "ednKey": ":association-rule/topic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "topic",
    "osdkProperty": "associationRuleTopic",
    "occurrences": 18
  },
  {
    "ednKey": ":association-rule/url",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url",
    "osdkProperty": "associationRuleUrl",
    "occurrences": 18
  },
  {
    "ednKey": ":association-rule/url-provenance",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url-provenance",
    "osdkProperty": "associationRuleUrlProvenance",
    "occurrences": 18
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "DataDatascriptTxEntry50",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn#item[0]",
      "associationRuleId": "canadianchamber.founding-1925-winnipeg",
      "associationRuleTitle": "At a national conference in Winnipeg, business leaders resolved to create a unified voice for Canadian commerce, founding what became the Canadian Chamber of Commerce",
      "associationRuleAssociation": "canadianchamber",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CAN",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://chamber.ca/about/history/",
      "associationRuleUrlProvenance": ":official-chamber-ca",
      "associationRuleSourceArticle": "History (100 Years of Impact, Influence and Insight timeline)",
      "associationRuleSourceQuote": "1925 At a national conference in Winnipeg, business leaders resolved to create a unified voice for Canadian commerce.",
      "associationRuleEstablishedDate": "1925",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\",\":history\"]",
      "associationRuleLastRevisedDate": "",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry50",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn#item[1]",
      "associationRuleId": "canadianchamber.first-agm-1926-board-of-trade",
      "associationRuleTitle": "The First Annual Meeting was held in Saint John, New Brunswick, where the organization became the Canadian Board of Trade",
      "associationRuleAssociation": "canadianchamber",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CAN",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://chamber.ca/about/history/",
      "associationRuleUrlProvenance": ":official-chamber-ca",
      "associationRuleSourceArticle": "History (100 Years of Impact, Influence and Insight timeline)",
      "associationRuleSourceQuote": "1926 First Annual Meeting held in Saint John, New Brunswick. The organization became the Canadian Board of Trade",
      "associationRuleEstablishedDate": "1926",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\",\":history\"]",
      "associationRuleLastRevisedDate": "",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry50",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn#item[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn#item[2]",
      "associationRuleId": "canadianchamber.permanent-name-1927",
      "associationRuleTitle": "The permanent name Canadian Chamber of Commerce was chosen in 1927",
      "associationRuleAssociation": "canadianchamber",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CAN",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://chamber.ca/about/history/",
      "associationRuleUrlProvenance": ":official-chamber-ca",
      "associationRuleSourceArticle": "History (100 Years of Impact, Influence and Insight timeline)",
      "associationRuleSourceQuote": "1927 Permanent name chosen: Canadian Chamber of Commerce.",
      "associationRuleEstablishedDate": "1927",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\",\":history\"]",
      "associationRuleLastRevisedDate": "",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry50",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn#item[3]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn#item[3]",
      "associationRuleId": "canadianchamber.incorporation-1929-letters-patent",
      "associationRuleTitle": "Incorporated under the Companies Act by letters patent issued by the Secretary of State of Canada on 12 January 1929",
      "associationRuleAssociation": "canadianchamber",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CAN",
      "associationRuleKind": ":constitution",
      "associationRuleUrl": "https://chamber.ca/about/governance/",
      "associationRuleUrlProvenance": ":official-chamber-ca",
      "associationRuleSourceArticle": "Governance",
      "associationRuleSourceQuote": "We were incorporated under the Companies Act by letters patent issued by the Secretary of State of Canada on January 12, 1929.",
      "associationRuleEstablishedDate": "1929-01-12",
      "associationRuleDatePrecision": ":day",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\",\":constitution\"]",
      "associationRuleLastRevisedDate": "",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry50",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn#item[4]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn#item[4]",
      "associationRuleId": "canadianchamber.first-trade-mission-1929",
      "associationRuleTitle": "In 1929 the organization was officially incorporated and launched its first international trade mission",
      "associationRuleAssociation": "canadianchamber",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CAN",
      "associationRuleKind": ":international-affiliation",
      "associationRuleUrl": "https://chamber.ca/about/history/",
      "associationRuleUrlProvenance": ":official-chamber-ca",
      "associationRuleSourceArticle": "History (100 Years of Impact, Influence and Insight timeline)",
      "associationRuleSourceQuote": "1929 Officially incorporated and launched the first international trade mission.",
      "associationRuleEstablishedDate": "1929",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":history\",\":international\"]",
      "associationRuleLastRevisedDate": "",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry50",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn#item[5]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn#item[5]",
      "associationRuleId": "canadianchamber.supplementary-letters-patent-1997",
      "associationRuleTitle": "Supplementary letters patent were issued in 1948, 1958, 1971, 1973 and, most recently, on 22 July 1997",
      "associationRuleAssociation": "canadianchamber",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CAN",
      "associationRuleKind": ":constitution",
      "associationRuleUrl": "https://chamber.ca/about/governance/",
      "associationRuleUrlProvenance": ":official-chamber-ca",
      "associationRuleSourceArticle": "Governance",
      "associationRuleSourceQuote": "Supplementary letters patent were issued by the Secretary of State of Canada on June 18, 1948, on January 24, 1958, on February 19, 1971, on October 31, 1973 and on July 22, 1997.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": ":day",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\",\":constitution\"]",
      "associationRuleLastRevisedDate": "1997-07-22",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry50",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn#item[6]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn#item[6]",
      "associationRuleId": "canadianchamber.continued-under-cnca-2014",
      "associationRuleTitle": "Since 28 January 2014 the Chamber has been continued under, and is governed by, the Canada Not-for-profit Corporations Act",
      "associationRuleAssociation": "canadianchamber",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CAN",
      "associationRuleKind": ":constitution",
      "associationRuleUrl": "https://chamber.ca/about/governance/",
      "associationRuleUrlProvenance": ":official-chamber-ca",
      "associationRuleSourceArticle": "Governance",
      "associationRuleSourceQuote": "As of January 28, 2014, we were continued under and are currently governed by the Canada Not-for-profit Corporations Act.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": ":day",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\",\":constitution\",\":statute\"]",
      "associationRuleLastRevisedDate": "2014-01-28",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry50",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn#item[7]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn#item[7]",
      "associationRuleId": "canadianchamber.bilingual-name-1958",
      "associationRuleTitle": "The bilingual name The Canadian Chamber of Commerce / La Chambre de commerce du Canada was adopted in 1958",
      "associationRuleAssociation": "canadianchamber",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CAN",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://chamber.ca/about/history/",
      "associationRuleUrlProvenance": ":official-chamber-ca",
      "associationRuleSourceArticle": "History (100 Years of Impact, Influence and Insight timeline)",
      "associationRuleSourceQuote": "1958 Adopted bilingual name: The Canadian Chamber of Commerce",
      "associationRuleEstablishedDate": "1958",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\",\":history\"]",
      "associationRuleLastRevisedDate": "",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry50",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn#item[8]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn#item[8]",
      "associationRuleId": "canadianchamber.ata-carnet-issuing-1972",
      "associationRuleTitle": "The Chamber began issuing ATA Carnets to support Canadian exporters in 1972",
      "associationRuleAssociation": "canadianchamber",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CAN",
      "associationRuleKind": ":trade-facilitation-service",
      "associationRuleUrl": "https://chamber.ca/about/history/",
      "associationRuleUrlProvenance": ":official-chamber-ca",
      "associationRuleSourceArticle": "History (100 Years of Impact, Influence and Insight timeline)",
      "associationRuleSourceQuote": "1972 Began issuing ATA Carnets to support Canadian exporters.",
      "associationRuleEstablishedDate": "1972",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":history\",\":trade\"]",
      "associationRuleLastRevisedDate": "",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry50",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn#item[9]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn#item[9]",
      "associationRuleId": "canadianchamber.ata-carnet-national-guaranteeing-organization",
      "associationRuleTitle": "The Chamber is the Canadian national guaranteeing organization for ATA Carnets, which it has issued since 1972",
      "associationRuleAssociation": "canadianchamber",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CAN",
      "associationRuleKind": ":trade-facilitation-service",
      "associationRuleUrl": "https://chamber.ca/programs-services/ata-carnet/",
      "associationRuleUrlProvenance": ":official-chamber-ca",
      "associationRuleSourceArticle": "ATA Carnet (About the ATA Carnet)",
      "associationRuleSourceQuote": "As the Canadian national guaranteeing organization, we have been issuing Carnets since 1972.",
      "associationRuleEstablishedDate": "1972",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":trade\",\":international\"]",
      "associationRuleLastRevisedDate": "",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry50",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn#item[10]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn#item[10]",
      "associationRuleId": "canadianchamber.head-office-to-ottawa-1982",
      "associationRuleTitle": "The national head office was relocated from Montreal to Ottawa in 1982",
      "associationRuleAssociation": "canadianchamber",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CAN",
      "associationRuleKind": ":organisational-structure",
      "associationRuleUrl": "https://chamber.ca/about/history/",
      "associationRuleUrlProvenance": ":official-chamber-ca",
      "associationRuleSourceArticle": "History (100 Years of Impact, Influence and Insight timeline)",
      "associationRuleSourceQuote": "1982 Relocated national head office from Montreal to Ottawa.",
      "associationRuleEstablishedDate": "1982",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\",\":history\"]",
      "associationRuleLastRevisedDate": "",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry50",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn#item[11]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn#item[11]",
      "associationRuleId": "canadianchamber.business-resilience-network-2020",
      "associationRuleTitle": "The Canadian Business Resilience Network was launched in 2020 to help businesses weather the COVID-19 pandemic",
      "associationRuleAssociation": "canadianchamber",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CAN",
      "associationRuleKind": ":policy-program",
      "associationRuleUrl": "https://chamber.ca/about/history/",
      "associationRuleUrlProvenance": ":official-chamber-ca",
      "associationRuleSourceArticle": "History (100 Years of Impact, Influence and Insight timeline)",
      "associationRuleSourceQuote": "2020 Launched the Canadian Business Resilience Network to help businesses weather the COVID-19 pandemic.",
      "associationRuleEstablishedDate": "2020",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":history\",\":policy\"]",
      "associationRuleLastRevisedDate": "",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry50",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn#item[12]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn#item[12]",
      "associationRuleId": "canadianchamber.strategic-plan-2022",
      "associationRuleTitle": "The Chamber 2025 Strategic Plan was introduced in 2022, launching initiatives such as the Business Data Lab",
      "associationRuleAssociation": "canadianchamber",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CAN",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://chamber.ca/about/history/",
      "associationRuleUrlProvenance": ":official-chamber-ca",
      "associationRuleSourceArticle": "History (100 Years of Impact, Influence and Insight timeline)",
      "associationRuleSourceQuote": "2022 Introduced the Chamber 2025 Strategic Plan, launching initiatives like the Business Data Lab.",
      "associationRuleEstablishedDate": "2022",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\",\":policy\"]",
      "associationRuleLastRevisedDate": "",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry50",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn#item[13]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn#item[13]",
      "associationRuleId": "canadianchamber.governance-modernized-2023",
      "associationRuleTitle": "Governance was modernized in 2023, moving to a smaller, skills-based Board and creating new advisory bodies",
      "associationRuleAssociation": "canadianchamber",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CAN",
      "associationRuleKind": ":organisational-structure",
      "associationRuleUrl": "https://chamber.ca/about/history/",
      "associationRuleUrlProvenance": ":official-chamber-ca",
      "associationRuleSourceArticle": "History (100 Years of Impact, Influence and Insight timeline)",
      "associationRuleSourceQuote": "2023 Modernized governance, moving to a smaller, skills-based Board and creating new advisory bodies.",
      "associationRuleEstablishedDate": "2023",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleLastRevisedDate": "",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry50",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn#item[14]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn#item[14]",
      "associationRuleId": "canadianchamber.policy-resolutions-voted-at-agm",
      "associationRuleTitle": "Committees and member chambers and boards of trade submit policy resolutions every year; they are voted on at the AGM and the adopted ones set the national advocacy agenda for the following year",
      "associationRuleAssociation": "canadianchamber",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CAN",
      "associationRuleKind": ":policy-program",
      "associationRuleUrl": "https://chamber.ca/advocacy/policy-resolutions/",
      "associationRuleUrlProvenance": ":official-chamber-ca",
      "associationRuleSourceArticle": "Policy Resolutions",
      "associationRuleSourceQuote": "Every year, our committees and member chambers and boards of trade submit resolutions to our policy process. The resolutions are voted on at our AGM, with adopted resolutions setting our national advocacy agenda for the upcoming year.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":policy\",\":governance\",\":membership\"]",
      "associationRuleLastRevisedDate": "",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry50",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn#item[15]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn#item[15]",
      "associationRuleId": "canadianchamber.committees-open-to-all-members",
      "associationRuleTitle": "Policy committees are open to all members and are the foundation of the Chamber's advocacy work",
      "associationRuleAssociation": "canadianchamber",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CAN",
      "associationRuleKind": ":membership-rule",
      "associationRuleUrl": "https://chamber.ca/advocacy/policy-committees/",
      "associationRuleUrlProvenance": ":official-chamber-ca",
      "associationRuleSourceArticle": "Committees",
      "associationRuleSourceQuote": "Committees are open to all members and are the best way for you to engage with us on policy activities.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":membership\",\":policy\"]",
      "associationRuleLastRevisedDate": "",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry50",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn#item[16]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn#item[16]",
      "associationRuleId": "canadianchamber.membership-separate-from-local-chambers",
      "associationRuleTitle": "Membership in the Canadian Chamber is separate from membership in a local, regional or provincial/territorial chamber",
      "associationRuleAssociation": "canadianchamber",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CAN",
      "associationRuleKind": ":membership-rule",
      "associationRuleUrl": "https://chamber.ca/about/faq/",
      "associationRuleUrlProvenance": ":official-chamber-ca",
      "associationRuleSourceArticle": "FAQ",
      "associationRuleSourceQuote": "Membership with the Canadian Chamber is separate from membership with a local, regional or provincial/territorial chamber.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":membership\"]",
      "associationRuleLastRevisedDate": "",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry50",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn#item[17]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-can-chamber/data/datascript-tx.edn#item[17]",
      "associationRuleId": "canadianchamber.icc-canada-national-committee",
      "associationRuleTitle": "The Chamber is Canada's National Committee of the International Chamber of Commerce and operates as ICC Canada",
      "associationRuleAssociation": "canadianchamber",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CAN",
      "associationRuleKind": ":international-affiliation",
      "associationRuleUrl": "https://chamber.ca/about/faq/",
      "associationRuleUrlProvenance": ":official-chamber-ca",
      "associationRuleSourceArticle": "FAQ (What's the difference between the Canadian Chamber and ICC Canada?)",
      "associationRuleSourceQuote": "National Committee of the International Chamber of Commerce, we operate as ICC Canada.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":international\"]",
      "associationRuleLastRevisedDate": "",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement"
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
            "canadianchamber.founding-1925-winnipeg"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "At a national conference in Winnipeg, business leaders resolved to create a unified voice for Canadian commerce, founding what became the Canadian Chamber of Commerce"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "canadianchamber"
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
            "CAN"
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
            "https://chamber.ca/about/history/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-chamber-ca"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "History (100 Years of Impact, Influence and Insight timeline)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "1925 At a national conference in Winnipeg, business leaders resolved to create a unified voice for Canadian commerce."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1925"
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
            "2026-09-24"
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
                  "name": "history"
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
            "canadianchamber.first-agm-1926-board-of-trade"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The First Annual Meeting was held in Saint John, New Brunswick, where the organization became the Canadian Board of Trade"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "canadianchamber"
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
            "CAN"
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
            "https://chamber.ca/about/history/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-chamber-ca"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "History (100 Years of Impact, Influence and Insight timeline)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "1926 First Annual Meeting held in Saint John, New Brunswick. The organization became the Canadian Board of Trade"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1926"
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
            "2026-09-24"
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
                  "name": "history"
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
            "canadianchamber.permanent-name-1927"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The permanent name Canadian Chamber of Commerce was chosen in 1927"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "canadianchamber"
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
            "CAN"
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
            "https://chamber.ca/about/history/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-chamber-ca"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "History (100 Years of Impact, Influence and Insight timeline)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "1927 Permanent name chosen: Canadian Chamber of Commerce."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1927"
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
            "2026-09-24"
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
                  "name": "history"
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
            "canadianchamber.incorporation-1929-letters-patent"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Incorporated under the Companies Act by letters patent issued by the Secretary of State of Canada on 12 January 1929"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "canadianchamber"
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
            "CAN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "constitution"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://chamber.ca/about/governance/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-chamber-ca"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Governance"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "We were incorporated under the Companies Act by letters patent issued by the Secretary of State of Canada on January 12, 1929."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1929-01-12"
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
            "2026-09-24"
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
                  "name": "constitution"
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
            "canadianchamber.first-trade-mission-1929"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "In 1929 the organization was officially incorporated and launched its first international trade mission"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "canadianchamber"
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
            "CAN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "international-affiliation"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://chamber.ca/about/history/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-chamber-ca"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "History (100 Years of Impact, Influence and Insight timeline)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "1929 Officially incorporated and launched the first international trade mission."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1929"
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
            "2026-09-24"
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
                  "name": "history"
                },
                {
                  "$edn": "kw",
                  "name": "international"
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
            "canadianchamber.supplementary-letters-patent-1997"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Supplementary letters patent were issued in 1948, 1958, 1971, 1973 and, most recently, on 22 July 1997"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "canadianchamber"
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
            "CAN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "constitution"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://chamber.ca/about/governance/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-chamber-ca"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Governance"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Supplementary letters patent were issued by the Secretary of State of Canada on June 18, 1948, on January 24, 1958, on February 19, 1971, on October 31, 1973 and on July 22, 1997."
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "association-rule"
            },
            "1997-07-22"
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
            "2026-09-24"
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
                  "name": "constitution"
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
            "canadianchamber.continued-under-cnca-2014"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Since 28 January 2014 the Chamber has been continued under, and is governed by, the Canada Not-for-profit Corporations Act"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "canadianchamber"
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
            "CAN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "constitution"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://chamber.ca/about/governance/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-chamber-ca"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Governance"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "As of January 28, 2014, we were continued under and are currently governed by the Canada Not-for-profit Corporations Act."
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "association-rule"
            },
            "2014-01-28"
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
            "2026-09-24"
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
                  "name": "constitution"
                },
                {
                  "$edn": "kw",
                  "name": "statute"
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
            "canadianchamber.bilingual-name-1958"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The bilingual name The Canadian Chamber of Commerce / La Chambre de commerce du Canada was adopted in 1958"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "canadianchamber"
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
            "CAN"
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
            "https://chamber.ca/about/history/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-chamber-ca"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "History (100 Years of Impact, Influence and Insight timeline)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "1958 Adopted bilingual name: The Canadian Chamber of Commerce"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1958"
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
            "2026-09-24"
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
                  "name": "history"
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
            "canadianchamber.ata-carnet-issuing-1972"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Chamber began issuing ATA Carnets to support Canadian exporters in 1972"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "canadianchamber"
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
            "CAN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "trade-facilitation-service"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://chamber.ca/about/history/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-chamber-ca"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "History (100 Years of Impact, Influence and Insight timeline)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "1972 Began issuing ATA Carnets to support Canadian exporters."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1972"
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
            "2026-09-24"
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
                  "name": "history"
                },
                {
                  "$edn": "kw",
                  "name": "trade"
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
            "canadianchamber.ata-carnet-national-guaranteeing-organization"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Chamber is the Canadian national guaranteeing organization for ATA Carnets, which it has issued since 1972"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "canadianchamber"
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
            "CAN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "trade-facilitation-service"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://chamber.ca/programs-services/ata-carnet/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-chamber-ca"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "ATA Carnet (About the ATA Carnet)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "As the Canadian national guaranteeing organization, we have been issuing Carnets since 1972."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1972"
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
            "2026-09-24"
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
                  "name": "trade"
                },
                {
                  "$edn": "kw",
                  "name": "international"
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
            "canadianchamber.head-office-to-ottawa-1982"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The national head office was relocated from Montreal to Ottawa in 1982"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "canadianchamber"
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
            "CAN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "organisational-structure"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://chamber.ca/about/history/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-chamber-ca"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "History (100 Years of Impact, Influence and Insight timeline)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "1982 Relocated national head office from Montreal to Ottawa."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1982"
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
            "2026-09-24"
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
                  "name": "history"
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
            "canadianchamber.business-resilience-network-2020"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Canadian Business Resilience Network was launched in 2020 to help businesses weather the COVID-19 pandemic"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "canadianchamber"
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
            "CAN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "policy-program"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://chamber.ca/about/history/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-chamber-ca"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "History (100 Years of Impact, Influence and Insight timeline)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "2020 Launched the Canadian Business Resilience Network to help businesses weather the COVID-19 pandemic."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2020"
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
            "2026-09-24"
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
                  "name": "history"
                },
                {
                  "$edn": "kw",
                  "name": "policy"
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
            "canadianchamber.strategic-plan-2022"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Chamber 2025 Strategic Plan was introduced in 2022, launching initiatives such as the Business Data Lab"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "canadianchamber"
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
            "CAN"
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
            "https://chamber.ca/about/history/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-chamber-ca"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "History (100 Years of Impact, Influence and Insight timeline)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "2022 Introduced the Chamber 2025 Strategic Plan, launching initiatives like the Business Data Lab."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2022"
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
            "2026-09-24"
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
                  "name": "policy"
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
            "canadianchamber.governance-modernized-2023"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Governance was modernized in 2023, moving to a smaller, skills-based Board and creating new advisory bodies"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "canadianchamber"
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
            "CAN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "organisational-structure"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://chamber.ca/about/history/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-chamber-ca"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "History (100 Years of Impact, Influence and Insight timeline)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "2023 Modernized governance, moving to a smaller, skills-based Board and creating new advisory bodies."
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
            "2026-09-24"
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
            "canadianchamber.policy-resolutions-voted-at-agm"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Committees and member chambers and boards of trade submit policy resolutions every year; they are voted on at the AGM and the adopted ones set the national advocacy agenda for the following year"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "canadianchamber"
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
            "CAN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "policy-program"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://chamber.ca/advocacy/policy-resolutions/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-chamber-ca"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Policy Resolutions"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Every year, our committees and member chambers and boards of trade submit resolutions to our policy process. The resolutions are voted on at our AGM, with adopted resolutions setting our national advocacy agenda for the upcoming year."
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
            "2026-09-24"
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
                  "name": "policy"
                },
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
            "canadianchamber.committees-open-to-all-members"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Policy committees are open to all members and are the foundation of the Chamber's advocacy work"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "canadianchamber"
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
            "CAN"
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
            "https://chamber.ca/advocacy/policy-committees/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-chamber-ca"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Committees"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Committees are open to all members and are the best way for you to engage with us on policy activities."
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
            "2026-09-24"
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
                },
                {
                  "$edn": "kw",
                  "name": "policy"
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
            "canadianchamber.membership-separate-from-local-chambers"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Membership in the Canadian Chamber is separate from membership in a local, regional or provincial/territorial chamber"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "canadianchamber"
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
            "CAN"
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
            "https://chamber.ca/about/faq/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-chamber-ca"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "FAQ"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Membership with the Canadian Chamber is separate from membership with a local, regional or provincial/territorial chamber."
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
            "2026-09-24"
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
            "canadianchamber.icc-canada-national-committee"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Chamber is Canada's National Committee of the International Chamber of Commerce and operates as ICC Canada"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "canadianchamber"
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
            "CAN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "international-affiliation"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://chamber.ca/about/faq/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-chamber-ca"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "FAQ (What's the difference between the Canadian Chamber and ICC Canada?)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "National Committee of the International Chamber of Commerce, we operate as ICC Canada."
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
            "2026-09-24"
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
                  "name": "international"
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
