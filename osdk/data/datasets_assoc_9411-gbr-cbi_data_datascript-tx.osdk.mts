// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-gbr-cbi/data/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-gbr-cbi/data/datascript-tx.edn",
  "sourceSha256": "c7239b9c47b1dab35dfed782ba68fca68652310d4d1642300521c033d0f436f1",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "DataDatascriptTxEntry61"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":association-rule/association",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "association",
    "osdkProperty": "associationRuleAssociation",
    "occurrences": 12
  },
  {
    "ednKey": ":association-rule/country",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "country",
    "osdkProperty": "associationRuleCountry",
    "occurrences": 12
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
    "occurrences": 4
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
    "occurrences": 12
  },
  {
    "ednKey": ":association-rule/isic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "isic",
    "osdkProperty": "associationRuleIsic",
    "occurrences": 12
  },
  {
    "ednKey": ":association-rule/kind",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "kind",
    "osdkProperty": "associationRuleKind",
    "occurrences": 12
  },
  {
    "ednKey": ":association-rule/retrieved-at",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "retrieved-at",
    "osdkProperty": "associationRuleRetrievedAt",
    "occurrences": 12
  },
  {
    "ednKey": ":association-rule/source-article",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "source-article",
    "osdkProperty": "associationRuleSourceArticle",
    "occurrences": 12
  },
  {
    "ednKey": ":association-rule/source-quote",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "source-quote",
    "osdkProperty": "associationRuleSourceQuote",
    "occurrences": 12
  },
  {
    "ednKey": ":association-rule/title",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "title",
    "osdkProperty": "associationRuleTitle",
    "occurrences": 12
  },
  {
    "ednKey": ":association-rule/topic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "topic",
    "osdkProperty": "associationRuleTopic",
    "occurrences": 12
  },
  {
    "ednKey": ":association-rule/url",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url",
    "osdkProperty": "associationRuleUrl",
    "occurrences": 12
  },
  {
    "ednKey": ":association-rule/url-provenance",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url-provenance",
    "osdkProperty": "associationRuleUrlProvenance",
    "occurrences": 12
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "DataDatascriptTxEntry61",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gbr-cbi/data/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gbr-cbi/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gbr-cbi/data/datascript-tx.edn#item[0]",
      "associationRuleId": "cbi.charter-petition-1965-04-15",
      "associationRuleTitle": "Federation of British Industries petitioned Her Majesty in Council for a new Charter under the style and title of 'The Confederation of British Industry'; the Privy Council Office notice is dated 15 April 1965 and was published in The London Gazette issue 43627, page 3777",
      "associationRuleAssociation": "cbi",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "GBR",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.thegazette.co.uk/London/issue/43627/page/3777/data.pdf",
      "associationRuleUrlProvenance": ":uk-public-record",
      "associationRuleSourceArticle": "The London Gazette, Issue 43627 (16 April 1965), Page 3777 -- Privy Council Office notice",
      "associationRuleSourceQuote": "Notice is hereby given that a Petition of the Federation of British Industries, praying for the grant of a new Charter under the style and title of \" The Confederation of British Industry\", has been presented to Her Majesty in Council, and, Her Majesty having referred the said Petition to a Committee of the Lords of the Council, Notice is further given that all Petitions for or against such grant should be delivered to the Privy Council Office on or before the llth day of May next. 15th April 1965.",
      "associationRuleEstablishedDate": "1965-04-15",
      "associationRuleDatePrecision": ":day",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\",\":public-record\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry61",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gbr-cbi/data/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gbr-cbi/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gbr-cbi/data/datascript-tx.edn#item[1]",
      "associationRuleId": "cbi.royal-charter-company-rc000139",
      "associationRuleTitle": "CBI is on the UK company register as a Royal Charter company, company number RC000139",
      "associationRuleAssociation": "cbi",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "GBR",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://find-and-update.company-information.service.gov.uk/company/RC000139",
      "associationRuleUrlProvenance": ":uk-registrar",
      "associationRuleSourceArticle": "Companies House -- Company Overview for CONFEDERATION OF BRITISH INDUSTRY (RC000139)",
      "associationRuleSourceQuote": "CONFEDERATION OF BRITISH INDUSTRY Company number RC000139 Follow this company Company Overview for CONFEDERATION OF BRITISH INDUSTRY (RC000139) Company type Royal Charter company",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\",\":registration\"]",
      "associationRuleDateUnknownBecause": ":registry-overview-carries-no-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry61",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gbr-cbi/data/datascript-tx.edn#item[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gbr-cbi/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gbr-cbi/data/datascript-tx.edn#item[2]",
      "associationRuleId": "cbi.businesseurope-member",
      "associationRuleTitle": "CBI is listed as the United Kingdom member federation of BusinessEurope",
      "associationRuleAssociation": "cbi",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "GBR",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.businesseurope.eu/members",
      "associationRuleUrlProvenance": ":peak-body-businesseurope",
      "associationRuleSourceArticle": "BusinessEurope -- Members",
      "associationRuleSourceQuote": "Confederation of British Industry – CBI United Kingdom",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":european-representation\",\":membership\"]",
      "associationRuleDateUnknownBecause": ":directory-listing-carries-no-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry61",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gbr-cbi/data/datascript-tx.edn#item[3]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gbr-cbi/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gbr-cbi/data/datascript-tx.edn#item[3]",
      "associationRuleId": "cbi.headquarters-cannon-place",
      "associationRuleTitle": "BusinessEurope's member directory gives CBI's headquarters as Cannon Place, 78 Cannon Place, London EC4N 6HN -- independently corroborating the Cannon Place address that en.wikipedia.org dates to a March 2014 relocation",
      "associationRuleAssociation": "cbi",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "GBR",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.businesseurope.eu/member/confederation-of-british-industry-cbi/",
      "associationRuleUrlProvenance": ":peak-body-businesseurope",
      "associationRuleSourceArticle": "BusinessEurope -- Member: Confederation of British Industry - CBI",
      "associationRuleSourceQuote": "Member – United Kingdom Confederation of British Industry – CBI Headquarters Confederation of British Industry – CBI Cannon Place 78 Cannon Place GB- London EC4N 6HN",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":contact\",\":membership\"]",
      "associationRuleDateUnknownBecause": ":directory-entry-carries-no-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry61",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gbr-cbi/data/datascript-tx.edn#item[4]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gbr-cbi/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gbr-cbi/data/datascript-tx.edn#item[4]",
      "associationRuleId": "cbi.brussels-office-address",
      "associationRuleTitle": "CBI maintains a Brussels office at Rue de la science 14, 1040 Bruxelles; the same directory entry gives cbi.org.uk as its own site",
      "associationRuleAssociation": "cbi",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "GBR",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.businesseurope.eu/member/confederation-of-british-industry-cbi/",
      "associationRuleUrlProvenance": ":peak-body-businesseurope",
      "associationRuleSourceArticle": "BusinessEurope -- Member: Confederation of British Industry - CBI",
      "associationRuleSourceQuote": "https://www.cbi.org.uk/ Brussels office Rue de la science 14 1040 Bruxelles",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":european-representation\",\":contact\"]",
      "associationRuleDateUnknownBecause": ":directory-entry-carries-no-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry61",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gbr-cbi/data/datascript-tx.edn#item[5]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gbr-cbi/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gbr-cbi/data/datascript-tx.edn#item[5]",
      "associationRuleId": "cbi.gov-cic-regulator-payments-2014-10-01",
      "associationRuleTitle": "The Office of the Regulator of Community Interest Companies published a Freedom of Information release on payments made to the CBI on 1 October 2014",
      "associationRuleAssociation": "cbi",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "GBR",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.gov.uk/government/publications/payments-made-to-the-confederation-of-british-industry",
      "associationRuleUrlProvenance": ":uk-government",
      "associationRuleSourceArticle": "GOV.UK FOI release -- Payments made to the Confederation of British Industry",
      "associationRuleSourceQuote": "From: Office of the Regulator of Community Interest Companies Published: 1 October 2014 Get emails about this page Documents Payments made to the Confederation of British Industry",
      "associationRuleEstablishedDate": "2014-10-01",
      "associationRuleDatePrecision": ":day",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":transparency\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry61",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gbr-cbi/data/datascript-tx.edn#item[6]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gbr-cbi/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gbr-cbi/data/datascript-tx.edn#item[6]",
      "associationRuleId": "cbi.gov-cprc-fees-2014-09-17",
      "associationRuleTitle": "The Civil Procedure Rule Committee published its CBI and subsidiaries membership fees on 17 September 2014",
      "associationRuleAssociation": "cbi",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "GBR",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.gov.uk/government/publications/confederation-of-british-industry-fees",
      "associationRuleUrlProvenance": ":uk-government",
      "associationRuleSourceArticle": "GOV.UK FOI release -- Confederation of British Industry fees",
      "associationRuleSourceQuote": "Confederation of British Industry (CBI) and subsidiaries membership fees. From: Civil Procedure Rule Committee Published: 17 September 2014",
      "associationRuleEstablishedDate": "2014-09-17",
      "associationRuleDatePrecision": ":day",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":transparency\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry61",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gbr-cbi/data/datascript-tx.edn#item[7]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gbr-cbi/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gbr-cbi/data/datascript-tx.edn#item[7]",
      "associationRuleId": "cbi.gov-defra-expenditure-2014-11-21",
      "associationRuleTitle": "Defra published, on 21 November 2014, the amount paid to the CBI and its regional subsidiaries by each organisation in the Defra family for the financial years 2009-10 to 2013-14",
      "associationRuleAssociation": "cbi",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "GBR",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.gov.uk/government/publications/confederation-of-british-industry-cbi-expenditure-2009-to-2014",
      "associationRuleUrlProvenance": ":uk-government",
      "associationRuleSourceArticle": "GOV.UK FOI release -- Confederation of British Industry (CBI) Expenditure 2009 to 2014",
      "associationRuleSourceQuote": "Confederation of British Industry (CBI) - FOI amount paid to the CBI (and its regional subsidiaries) by each of the organisations within the Defra family in membership fees, fees for one off conferences or other events and fees paid to the CBI for any other services for the financial years from 2009 to 2010 through to 2013 to 2014. Updates to this page Published 21 November 2014",
      "associationRuleEstablishedDate": "2014-11-21",
      "associationRuleDatePrecision": ":day",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":transparency\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry61",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gbr-cbi/data/datascript-tx.edn#item[8]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gbr-cbi/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gbr-cbi/data/datascript-tx.edn#item[8]",
      "associationRuleId": "cbi.gov-companies-house-foi-2016-08-22",
      "associationRuleTitle": "Companies House published, on 22 August 2016, an FOI response on the amount it paid to the CBI and its subsidiaries in membership fees for 2009 to 2014",
      "associationRuleAssociation": "cbi",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "GBR",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.gov.uk/government/publications/request-for-the-amount-paid-by-companies-house-to-the-confederation-of-british-industry-cbi",
      "associationRuleUrlProvenance": ":uk-government",
      "associationRuleSourceArticle": "GOV.UK FOI release -- Request for the amount paid by Companies House to the Confederation of British Industry (CBI)",
      "associationRuleSourceQuote": "Request for the amount paid by Companies House to the CBI. From: Companies House Published: 22 August 2016",
      "associationRuleEstablishedDate": "2016-08-22",
      "associationRuleDatePrecision": ":day",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":transparency\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry61",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gbr-cbi/data/datascript-tx.edn#item[9]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gbr-cbi/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gbr-cbi/data/datascript-tx.edn#item[9]",
      "associationRuleId": "cbi.founding-1965",
      "associationRuleTitle": "CBI was formed in 1965 out of a merger of the Federation of British Industries, the British Employers' Confederation and the National Association of British Manufacturers (year-only precision: this is how the source dates it)",
      "associationRuleAssociation": "cbi",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "GBR",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://en.wikipedia.org/wiki/Confederation_of_British_Industry",
      "associationRuleUrlProvenance": ":wikipedia-corroborated",
      "associationRuleSourceArticle": "Confederation of British Industry -- History",
      "associationRuleSourceQuote": "The organisation was formed in 1965 out of a merger of the Federation of British Industries (known as FBI), the British Employers' Confederation and the National Association of British Manufacturers .",
      "associationRuleEstablishedDate": "1965",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry61",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gbr-cbi/data/datascript-tx.edn#item[10]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gbr-cbi/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gbr-cbi/data/datascript-tx.edn#item[10]",
      "associationRuleId": "cbi.brussels-office-1971",
      "associationRuleTitle": "CBI opened an office in Brussels in 1971",
      "associationRuleAssociation": "cbi",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "GBR",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://en.wikipedia.org/wiki/Confederation_of_British_Industry",
      "associationRuleUrlProvenance": ":wikipedia-corroborated",
      "associationRuleSourceArticle": "Confederation of British Industry -- History",
      "associationRuleSourceQuote": "The CBI opened an office in Brussels in 1971, to open up opportunities in Europe .",
      "associationRuleEstablishedDate": "1971",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":european-representation\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry61",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gbr-cbi/data/datascript-tx.edn#item[11]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gbr-cbi/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gbr-cbi/data/datascript-tx.edn#item[11]",
      "associationRuleId": "cbi.hq-relocation-2014-03",
      "associationRuleTitle": "CBI moved its headquarters from Centre Point, London, to Cannon Place in March 2014",
      "associationRuleAssociation": "cbi",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "GBR",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://en.wikipedia.org/wiki/Confederation_of_British_Industry",
      "associationRuleUrlProvenance": ":wikipedia-corroborated",
      "associationRuleSourceArticle": "Confederation of British Industry -- History",
      "associationRuleSourceQuote": "In March 2014 it moved its headquarters from Centre Point , London, to offices in Cannon Place, located above Cannon Street railway station in the City of London .",
      "associationRuleEstablishedDate": "2014-03",
      "associationRuleDatePrecision": ":month",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\",\":contact\"]",
      "associationRuleDateUnknownBecause": ""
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
            "cbi.charter-petition-1965-04-15"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Federation of British Industries petitioned Her Majesty in Council for a new Charter under the style and title of 'The Confederation of British Industry'; the Privy Council Office notice is dated 15 April 1965 and was published in The London Gazette issue 43627, page 3777"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cbi"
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
            "GBR"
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
            "https://www.thegazette.co.uk/London/issue/43627/page/3777/data.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "uk-public-record"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "The London Gazette, Issue 43627 (16 April 1965), Page 3777 -- Privy Council Office notice"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Notice is hereby given that a Petition of the Federation of British Industries, praying for the grant of a new Charter under the style and title of \" The Confederation of British Industry\", has been presented to Her Majesty in Council, and, Her Majesty having referred the said Petition to a Committee of the Lords of the Council, Notice is further given that all Petitions for or against such grant should be delivered to the Privy Council Office on or before the llth day of May next. 15th April 1965."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1965-04-15"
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
                },
                {
                  "$edn": "kw",
                  "name": "public-record"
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
            "cbi.royal-charter-company-rc000139"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CBI is on the UK company register as a Royal Charter company, company number RC000139"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cbi"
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
            "GBR"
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
            "https://find-and-update.company-information.service.gov.uk/company/RC000139"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "uk-registrar"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Companies House -- Company Overview for CONFEDERATION OF BRITISH INDUSTRY (RC000139)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "CONFEDERATION OF BRITISH INDUSTRY Company number RC000139 Follow this company Company Overview for CONFEDERATION OF BRITISH INDUSTRY (RC000139) Company type Royal Charter company"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "registry-overview-carries-no-date"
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
                },
                {
                  "$edn": "kw",
                  "name": "registration"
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
            "cbi.businesseurope-member"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CBI is listed as the United Kingdom member federation of BusinessEurope"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cbi"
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
            "GBR"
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
            "https://www.businesseurope.eu/members"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "peak-body-businesseurope"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "BusinessEurope -- Members"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Confederation of British Industry – CBI United Kingdom"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "directory-listing-carries-no-date"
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
            "cbi.headquarters-cannon-place"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "BusinessEurope's member directory gives CBI's headquarters as Cannon Place, 78 Cannon Place, London EC4N 6HN -- independently corroborating the Cannon Place address that en.wikipedia.org dates to a March 2014 relocation"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cbi"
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
            "GBR"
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
            "https://www.businesseurope.eu/member/confederation-of-british-industry-cbi/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "peak-body-businesseurope"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "BusinessEurope -- Member: Confederation of British Industry - CBI"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Member – United Kingdom Confederation of British Industry – CBI Headquarters Confederation of British Industry – CBI Cannon Place 78 Cannon Place GB- London EC4N 6HN"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "directory-entry-carries-no-date"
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
                  "name": "contact"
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
            "cbi.brussels-office-address"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CBI maintains a Brussels office at Rue de la science 14, 1040 Bruxelles; the same directory entry gives cbi.org.uk as its own site"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cbi"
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
            "GBR"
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
            "https://www.businesseurope.eu/member/confederation-of-british-industry-cbi/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "peak-body-businesseurope"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "BusinessEurope -- Member: Confederation of British Industry - CBI"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "https://www.cbi.org.uk/ Brussels office Rue de la science 14 1040 Bruxelles"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "directory-entry-carries-no-date"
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
                },
                {
                  "$edn": "kw",
                  "name": "contact"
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
            "cbi.gov-cic-regulator-payments-2014-10-01"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Office of the Regulator of Community Interest Companies published a Freedom of Information release on payments made to the CBI on 1 October 2014"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cbi"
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
            "GBR"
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
            "https://www.gov.uk/government/publications/payments-made-to-the-confederation-of-british-industry"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "uk-government"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "GOV.UK FOI release -- Payments made to the Confederation of British Industry"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "From: Office of the Regulator of Community Interest Companies Published: 1 October 2014 Get emails about this page Documents Payments made to the Confederation of British Industry"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2014-10-01"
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
                  "name": "transparency"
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
            "cbi.gov-cprc-fees-2014-09-17"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Civil Procedure Rule Committee published its CBI and subsidiaries membership fees on 17 September 2014"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cbi"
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
            "GBR"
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
            "https://www.gov.uk/government/publications/confederation-of-british-industry-fees"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "uk-government"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "GOV.UK FOI release -- Confederation of British Industry fees"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Confederation of British Industry (CBI) and subsidiaries membership fees. From: Civil Procedure Rule Committee Published: 17 September 2014"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2014-09-17"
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
                  "name": "transparency"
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
            "cbi.gov-defra-expenditure-2014-11-21"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Defra published, on 21 November 2014, the amount paid to the CBI and its regional subsidiaries by each organisation in the Defra family for the financial years 2009-10 to 2013-14"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cbi"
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
            "GBR"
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
            "https://www.gov.uk/government/publications/confederation-of-british-industry-cbi-expenditure-2009-to-2014"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "uk-government"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "GOV.UK FOI release -- Confederation of British Industry (CBI) Expenditure 2009 to 2014"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Confederation of British Industry (CBI) - FOI amount paid to the CBI (and its regional subsidiaries) by each of the organisations within the Defra family in membership fees, fees for one off conferences or other events and fees paid to the CBI for any other services for the financial years from 2009 to 2010 through to 2013 to 2014. Updates to this page Published 21 November 2014"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2014-11-21"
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
                  "name": "transparency"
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
            "cbi.gov-companies-house-foi-2016-08-22"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Companies House published, on 22 August 2016, an FOI response on the amount it paid to the CBI and its subsidiaries in membership fees for 2009 to 2014"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cbi"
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
            "GBR"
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
            "https://www.gov.uk/government/publications/request-for-the-amount-paid-by-companies-house-to-the-confederation-of-british-industry-cbi"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "uk-government"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "GOV.UK FOI release -- Request for the amount paid by Companies House to the Confederation of British Industry (CBI)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Request for the amount paid by Companies House to the CBI. From: Companies House Published: 22 August 2016"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2016-08-22"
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
                  "name": "transparency"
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
            "cbi.founding-1965"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CBI was formed in 1965 out of a merger of the Federation of British Industries, the British Employers' Confederation and the National Association of British Manufacturers (year-only precision: this is how the source dates it)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cbi"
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
            "GBR"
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
            "https://en.wikipedia.org/wiki/Confederation_of_British_Industry"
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
            "Confederation of British Industry -- History"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "The organisation was formed in 1965 out of a merger of the Federation of British Industries (known as FBI), the British Employers' Confederation and the National Association of British Manufacturers ."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1965"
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
            "cbi.brussels-office-1971"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CBI opened an office in Brussels in 1971"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cbi"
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
            "GBR"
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
            "https://en.wikipedia.org/wiki/Confederation_of_British_Industry"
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
            "Confederation of British Industry -- History"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "The CBI opened an office in Brussels in 1971, to open up opportunities in Europe ."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1971"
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
            "cbi.hq-relocation-2014-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CBI moved its headquarters from Centre Point, London, to Cannon Place in March 2014"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cbi"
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
            "GBR"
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
            "https://en.wikipedia.org/wiki/Confederation_of_British_Industry"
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
            "Confederation of British Industry -- History"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "In March 2014 it moved its headquarters from Centre Point , London, to offices in Cannon Place, located above Cannon Street railway station in the City of London ."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2014-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-precision",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "month"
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
                },
                {
                  "$edn": "kw",
                  "name": "contact"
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
