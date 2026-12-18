// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-ken-kam/data/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-ken-kam/data/datascript-tx.edn",
  "sourceSha256": "516ed28d8ff6b82f071db720d1974440b9ed17ad2cf56fc3eaea34ab386b0270",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "DataDatascriptTxEntry68"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":association-rule/association",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "association",
    "osdkProperty": "associationRuleAssociation",
    "occurrences": 15
  },
  {
    "ednKey": ":association-rule/country",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "country",
    "osdkProperty": "associationRuleCountry",
    "occurrences": 15
  },
  {
    "ednKey": ":association-rule/date-precision",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "date-precision",
    "osdkProperty": "associationRuleDatePrecision",
    "occurrences": 4
  },
  {
    "ednKey": ":association-rule/date-unknown-because",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "date-unknown-because",
    "osdkProperty": "associationRuleDateUnknownBecause",
    "occurrences": 11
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
    "occurrences": 15
  },
  {
    "ednKey": ":association-rule/isic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "isic",
    "osdkProperty": "associationRuleIsic",
    "occurrences": 15
  },
  {
    "ednKey": ":association-rule/kind",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "kind",
    "osdkProperty": "associationRuleKind",
    "occurrences": 15
  },
  {
    "ednKey": ":association-rule/retrieved-at",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "retrieved-at",
    "osdkProperty": "associationRuleRetrievedAt",
    "occurrences": 15
  },
  {
    "ednKey": ":association-rule/source-article",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "source-article",
    "osdkProperty": "associationRuleSourceArticle",
    "occurrences": 15
  },
  {
    "ednKey": ":association-rule/source-quote",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "source-quote",
    "osdkProperty": "associationRuleSourceQuote",
    "occurrences": 15
  },
  {
    "ednKey": ":association-rule/title",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "title",
    "osdkProperty": "associationRuleTitle",
    "occurrences": 15
  },
  {
    "ednKey": ":association-rule/topic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "topic",
    "osdkProperty": "associationRuleTopic",
    "occurrences": 15
  },
  {
    "ednKey": ":association-rule/url",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url",
    "osdkProperty": "associationRuleUrl",
    "occurrences": 15
  },
  {
    "ednKey": ":association-rule/url-provenance",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url-provenance",
    "osdkProperty": "associationRuleUrlProvenance",
    "occurrences": 15
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "DataDatascriptTxEntry68",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn#item[0]",
      "associationRuleId": "kam.founding-1959",
      "associationRuleTitle": "Kenya Association of Manufacturers (KAM) is a Business Membership Organization established in 1959 to unite industrialists and give the manufacturing sector a common voice (kam.co.ke official About Us page)",
      "associationRuleAssociation": "kam",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "KEN",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://kam.co.ke/about",
      "associationRuleUrlProvenance": ":official-kam-co-ke",
      "associationRuleSourceArticle": "About Us — Our History",
      "associationRuleSourceQuote": "Kenya Association of Manufacturers (KAM) is a Business Membership Organization (BMO) established in 1959 to unite industrialists and offer a common voice for the manufacturing sector.",
      "associationRuleEstablishedDate": "1959",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\",\":history\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry68",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn#item[1]",
      "associationRuleId": "kam.founding-1959-chairman-interview",
      "associationRuleTitle": "KAM's own Chairman, interviewed by Manufacturing Outlook, dates KAM's establishment to 1959 (independent corroboration of the About Us page)",
      "associationRuleAssociation": "kam",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "KEN",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.mfg-outlook.com/manufacturing-spotlights/kenya-association-of-manufacturers-kam-spotlight",
      "associationRuleUrlProvenance": ":mfg-outlook-corroborated",
      "associationRuleSourceArticle": "Kenya Association of Manufacturers (KAM) spotlight (Manufacturing Outlook), Chairman interview",
      "associationRuleSourceQuote": "Established in 1959, we have evolved into a dynamic, vibrant, credible and respected business association that unites industrialists and offers a common voice for businesses.",
      "associationRuleEstablishedDate": "1959",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":history\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry68",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn#item[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn#item[2]",
      "associationRuleId": "kam.government-dialogue-link",
      "associationRuleTitle": "KAM represents its members' views and concerns to the relevant authorities as a link for dialogue with Government",
      "associationRuleAssociation": "kam",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "KEN",
      "associationRuleKind": ":policy-program",
      "associationRuleUrl": "https://kam.co.ke/about",
      "associationRuleUrlProvenance": ":official-kam-co-ke",
      "associationRuleSourceArticle": "About Us — Our History",
      "associationRuleSourceQuote": "KAM provides an essential link for dialogue and understanding with Government by representing the views and concerns of its members to the relevant authorities.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\",\":policy\"]",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry68",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn#item[3]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn#item[3]",
      "associationRuleId": "kam.mission",
      "associationRuleTitle": "KAM's stated mission is to promote global competitiveness, sustainable local manufacturing and exports",
      "associationRuleAssociation": "kam",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "KEN",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://kam.co.ke/about",
      "associationRuleUrlProvenance": ":official-kam-co-ke",
      "associationRuleSourceArticle": "About Us — Mission",
      "associationRuleSourceQuote": "To promote global competitiveness, sustainable local manufacturing and exports.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ":page-states-no-adoption-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry68",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn#item[4]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn#item[4]",
      "associationRuleId": "kam.sectors-unido-classification",
      "associationRuleTitle": "KAM's sectors are structured in line with the UNIDO classification, grouped by imported raw materials or by manufactured products",
      "associationRuleAssociation": "kam",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "KEN",
      "associationRuleKind": ":membership-rule",
      "associationRuleUrl": "https://kam.co.ke/sectors",
      "associationRuleUrlProvenance": ":official-kam-co-ke",
      "associationRuleSourceArticle": "Sectors Profile",
      "associationRuleSourceQuote": "KAM's sectors are structured in line with UNIDO classification and grouped by either the raw materials companies import or the products they manufacture.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":membership\",\":governance\"]",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry68",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn#item[5]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn#item[5]",
      "associationRuleId": "kam.sector-elected-chair",
      "associationRuleTitle": "Every KAM sector is led by an elected Chair, with a Vice-Chair and a dedicated KAM Sector Officer",
      "associationRuleAssociation": "kam",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "KEN",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://kam.co.ke/sectors",
      "associationRuleUrlProvenance": ":official-kam-co-ke",
      "associationRuleSourceArticle": "Sectors Profile — Structured Leadership",
      "associationRuleSourceQuote": "Every sector is led by an elected Chair, supported by a Vice-Chair and a dedicated KAM Sector Officer.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry68",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn#item[6]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn#item[6]",
      "associationRuleId": "kam.seven-regions",
      "associationRuleTitle": "KAM's membership is organised into seven regions, each with an elected committee led by a Chair",
      "associationRuleAssociation": "kam",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "KEN",
      "associationRuleKind": ":membership-rule",
      "associationRuleUrl": "https://kam.co.ke/regions",
      "associationRuleUrlProvenance": ":official-kam-co-ke",
      "associationRuleSourceArticle": "Regional Offices & County Support — Our Regional Network",
      "associationRuleSourceQuote": "KAM's membership is distributed across seven regions: Nairobi, Lower Eastern, North Rift, South Rift, Nyanza/Western, Coast, and Central.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":membership\",\":regional\"]",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry68",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn#item[7]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn#item[7]",
      "associationRuleId": "kam.ordinary-membership-eligibility",
      "associationRuleTitle": "Ordinary membership is for companies directly involved in processing, manufacturing or value addition, and carries full voting rights at the AGM",
      "associationRuleAssociation": "kam",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "KEN",
      "associationRuleKind": ":membership-rule",
      "associationRuleUrl": "https://kam.co.ke/membership-categories",
      "associationRuleUrlProvenance": ":official-kam-co-ke",
      "associationRuleSourceArticle": "Membership Categories — Ordinary Membership",
      "associationRuleSourceQuote": "For companies directly involved in processing, manufacturing, or value addition activities Key Features: Full voting rights at the Annual General Meeting (AGM)",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":membership\",\":governance\"]",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry68",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn#item[8]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn#item[8]",
      "associationRuleId": "kam.membership-fee-turnover",
      "associationRuleTitle": "The KAM membership fee is based on the applicant's annual turnover",
      "associationRuleAssociation": "kam",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "KEN",
      "associationRuleKind": ":membership-rule",
      "associationRuleUrl": "https://kam.co.ke/membership-categories",
      "associationRuleUrlProvenance": ":official-kam-co-ke",
      "associationRuleSourceArticle": "Membership Categories — Ordinary Membership, How To Apply",
      "associationRuleSourceQuote": "The membership fee is based on the applicant's annual turnover.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":membership\",\":finance\"]",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry68",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn#item[9]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn#item[9]",
      "associationRuleId": "kam.ceec-ministry-partnership",
      "associationRuleTitle": "The Center for Energy Efficiency and Conservation (CEEC) was established in partnership between the Ministry of Energy & Petroleum and KAM",
      "associationRuleAssociation": "kam",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "KEN",
      "associationRuleKind": ":service-program",
      "associationRuleUrl": "https://kam.co.ke/centre-for-energy-efficiency-conservation",
      "associationRuleUrlProvenance": ":official-kam-co-ke",
      "associationRuleSourceArticle": "Center for Energy Efficiency and Conservation",
      "associationRuleSourceQuote": "CEEC was established in partnership with the Ministry of Energy & Petroleum and KAM, dedicated to promoting and facilitating energy efficiency and conservation in industry and the country at large.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":energy\",\":policy\"]",
      "associationRuleDateUnknownBecause": ":page-states-no-adoption-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry68",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn#item[10]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn#item[10]",
      "associationRuleId": "kam.cggcc-one-stop-shop",
      "associationRuleTitle": "The Center for Green Growth and Climate Change (CGGCC) is a one-stop shop within KAM for green practices, ESG adoption and climate change mitigation",
      "associationRuleAssociation": "kam",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "KEN",
      "associationRuleKind": ":service-program",
      "associationRuleUrl": "https://kam.co.ke/centre-for-green-growth-and-climate-change",
      "associationRuleUrlProvenance": ":official-kam-co-ke",
      "associationRuleSourceArticle": "Center for Green Growth and Climate Change",
      "associationRuleSourceQuote": "The Center for Green Growth and Climate Change (CGGCC) is a one-stop shop within KAM that drives sustainable industrial growth by promoting green business practices, adoption of ESG principles, resource efficiency, and climate change mitigation.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":environment\"]",
      "associationRuleDateUnknownBecause": ":page-states-no-adoption-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry68",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn#item[11]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn#item[11]",
      "associationRuleId": "kam.women-in-manufacturing-2017",
      "associationRuleTitle": "The Women In Manufacturing (WIM) Programme, housed within KAM, was launched in 2017",
      "associationRuleAssociation": "kam",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "KEN",
      "associationRuleKind": ":service-program",
      "associationRuleUrl": "https://kam.co.ke/women-in-manufacturing",
      "associationRuleUrlProvenance": ":official-kam-co-ke",
      "associationRuleSourceArticle": "Women in Manufacturing — About the WIM Programme",
      "associationRuleSourceQuote": "Launched in 2017, WIM Programme is a strategic initiative housed within Kenya Association of Manufacturers (KAM).",
      "associationRuleEstablishedDate": "2017",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":inclusion\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry68",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn#item[12]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn#item[12]",
      "associationRuleId": "kam.manufacturing-academy-2013",
      "associationRuleTitle": "KAM's Manufacturing Academy, offering demand-driven training programmes, was established in 2013",
      "associationRuleAssociation": "kam",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "KEN",
      "associationRuleKind": ":service-program",
      "associationRuleUrl": "https://kam.co.ke/manufacturing-academy",
      "associationRuleUrlProvenance": ":official-kam-co-ke",
      "associationRuleSourceArticle": "Manufacturing Academy — Elevating Manufacturing Excellence",
      "associationRuleSourceQuote": "Established in 2013, the Manufacturing Academy offers demand-driven training programs.",
      "associationRuleEstablishedDate": "2013",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":training\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry68",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn#item[13]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn#item[13]",
      "associationRuleId": "kam.trainings-nita-approved",
      "associationRuleTitle": "All KAM trainings are approved by the National Industrial Training Authority (NITA)",
      "associationRuleAssociation": "kam",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "KEN",
      "associationRuleKind": ":service-program",
      "associationRuleUrl": "https://kam.co.ke/manufacturing-academy",
      "associationRuleUrlProvenance": ":official-kam-co-ke",
      "associationRuleSourceArticle": "Manufacturing Academy — Elevating Manufacturing Excellence",
      "associationRuleSourceQuote": "All trainings offered by the KAM are approved by the National Industrial Training Authority (NITA).",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":training\",\":regulatory\"]",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry68",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn#item[14]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/data/datascript-tx.edn#item[14]",
      "associationRuleId": "kam.tvet-programme",
      "associationRuleTitle": "The KAM TVET programme aligns technical and vocational education with industry needs",
      "associationRuleAssociation": "kam",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "KEN",
      "associationRuleKind": ":service-program",
      "associationRuleUrl": "https://kam.co.ke/technical-vocational-and-education-training",
      "associationRuleUrlProvenance": ":official-kam-co-ke",
      "associationRuleSourceArticle": "The TVET Programme — Driving the Skills Agenda for Kenya",
      "associationRuleSourceQuote": "The KAM TVET program addresses the mismatch between technical training and industry needs.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":training\"]",
      "associationRuleDateUnknownBecause": ":page-states-no-adoption-date"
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
            "kam.founding-1959"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Kenya Association of Manufacturers (KAM) is a Business Membership Organization established in 1959 to unite industrialists and give the manufacturing sector a common voice (kam.co.ke official About Us page)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "kam"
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
            "KEN"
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
            "https://kam.co.ke/about"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-kam-co-ke"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "About Us — Our History"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Kenya Association of Manufacturers (KAM) is a Business Membership Organization (BMO) established in 1959 to unite industrialists and offer a common voice for the manufacturing sector."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1959"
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
            "kam.founding-1959-chairman-interview"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "KAM's own Chairman, interviewed by Manufacturing Outlook, dates KAM's establishment to 1959 (independent corroboration of the About Us page)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "kam"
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
            "KEN"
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
            "https://www.mfg-outlook.com/manufacturing-spotlights/kenya-association-of-manufacturers-kam-spotlight"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "mfg-outlook-corroborated"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Kenya Association of Manufacturers (KAM) spotlight (Manufacturing Outlook), Chairman interview"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Established in 1959, we have evolved into a dynamic, vibrant, credible and respected business association that unites industrialists and offers a common voice for businesses."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1959"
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
            "kam.government-dialogue-link"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "KAM represents its members' views and concerns to the relevant authorities as a link for dialogue with Government"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "kam"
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
            "KEN"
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
            "https://kam.co.ke/about"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-kam-co-ke"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "About Us — Our History"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "KAM provides an essential link for dialogue and understanding with Government by representing the views and concerns of its members to the relevant authorities."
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
            "kam.mission"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "KAM's stated mission is to promote global competitiveness, sustainable local manufacturing and exports"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "kam"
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
            "KEN"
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
            "https://kam.co.ke/about"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-kam-co-ke"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "About Us — Mission"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "To promote global competitiveness, sustainable local manufacturing and exports."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-states-no-adoption-date"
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
            "kam.sectors-unido-classification"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "KAM's sectors are structured in line with the UNIDO classification, grouped by imported raw materials or by manufactured products"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "kam"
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
            "KEN"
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
            "https://kam.co.ke/sectors"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-kam-co-ke"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Sectors Profile"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "KAM's sectors are structured in line with UNIDO classification and grouped by either the raw materials companies import or the products they manufacture."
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
            "kam.sector-elected-chair"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Every KAM sector is led by an elected Chair, with a Vice-Chair and a dedicated KAM Sector Officer"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "kam"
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
            "KEN"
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
            "https://kam.co.ke/sectors"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-kam-co-ke"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Sectors Profile — Structured Leadership"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Every sector is led by an elected Chair, supported by a Vice-Chair and a dedicated KAM Sector Officer."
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
            "kam.seven-regions"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "KAM's membership is organised into seven regions, each with an elected committee led by a Chair"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "kam"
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
            "KEN"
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
            "https://kam.co.ke/regions"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-kam-co-ke"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Regional Offices & County Support — Our Regional Network"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "KAM's membership is distributed across seven regions: Nairobi, Lower Eastern, North Rift, South Rift, Nyanza/Western, Coast, and Central."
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
                  "name": "regional"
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
            "kam.ordinary-membership-eligibility"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Ordinary membership is for companies directly involved in processing, manufacturing or value addition, and carries full voting rights at the AGM"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "kam"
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
            "KEN"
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
            "https://kam.co.ke/membership-categories"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-kam-co-ke"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Membership Categories — Ordinary Membership"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "For companies directly involved in processing, manufacturing, or value addition activities Key Features: Full voting rights at the Annual General Meeting (AGM)"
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
            "kam.membership-fee-turnover"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The KAM membership fee is based on the applicant's annual turnover"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "kam"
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
            "KEN"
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
            "https://kam.co.ke/membership-categories"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-kam-co-ke"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Membership Categories — Ordinary Membership, How To Apply"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "The membership fee is based on the applicant's annual turnover."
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
                  "name": "finance"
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
            "kam.ceec-ministry-partnership"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Center for Energy Efficiency and Conservation (CEEC) was established in partnership between the Ministry of Energy & Petroleum and KAM"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "kam"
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
            "KEN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "service-program"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://kam.co.ke/centre-for-energy-efficiency-conservation"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-kam-co-ke"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Center for Energy Efficiency and Conservation"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "CEEC was established in partnership with the Ministry of Energy & Petroleum and KAM, dedicated to promoting and facilitating energy efficiency and conservation in industry and the country at large."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-states-no-adoption-date"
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
                  "name": "energy"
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
            "kam.cggcc-one-stop-shop"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Center for Green Growth and Climate Change (CGGCC) is a one-stop shop within KAM for green practices, ESG adoption and climate change mitigation"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "kam"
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
            "KEN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "service-program"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://kam.co.ke/centre-for-green-growth-and-climate-change"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-kam-co-ke"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Center for Green Growth and Climate Change"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "The Center for Green Growth and Climate Change (CGGCC) is a one-stop shop within KAM that drives sustainable industrial growth by promoting green business practices, adoption of ESG principles, resource efficiency, and climate change mitigation."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-states-no-adoption-date"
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
                  "name": "environment"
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
            "kam.women-in-manufacturing-2017"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Women In Manufacturing (WIM) Programme, housed within KAM, was launched in 2017"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "kam"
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
            "KEN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "service-program"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://kam.co.ke/women-in-manufacturing"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-kam-co-ke"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Women in Manufacturing — About the WIM Programme"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Launched in 2017, WIM Programme is a strategic initiative housed within Kenya Association of Manufacturers (KAM)."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2017"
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
                  "name": "inclusion"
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
            "kam.manufacturing-academy-2013"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "KAM's Manufacturing Academy, offering demand-driven training programmes, was established in 2013"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "kam"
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
            "KEN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "service-program"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://kam.co.ke/manufacturing-academy"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-kam-co-ke"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Manufacturing Academy — Elevating Manufacturing Excellence"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Established in 2013, the Manufacturing Academy offers demand-driven training programs."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2013"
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
                  "name": "training"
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
            "kam.trainings-nita-approved"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "All KAM trainings are approved by the National Industrial Training Authority (NITA)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "kam"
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
            "KEN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "service-program"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://kam.co.ke/manufacturing-academy"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-kam-co-ke"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Manufacturing Academy — Elevating Manufacturing Excellence"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "All trainings offered by the KAM are approved by the National Industrial Training Authority (NITA)."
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
                  "name": "training"
                },
                {
                  "$edn": "kw",
                  "name": "regulatory"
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
            "kam.tvet-programme"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The KAM TVET programme aligns technical and vocational education with industry needs"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "kam"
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
            "KEN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "service-program"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://kam.co.ke/technical-vocational-and-education-training"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-kam-co-ke"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "The TVET Programme — Driving the Skills Agenda for Kenya"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "The KAM TVET program addresses the mismatch between technical training and industry needs."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-states-no-adoption-date"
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
                  "name": "training"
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
