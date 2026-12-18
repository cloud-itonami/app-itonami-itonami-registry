// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-prt-cip/data/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-prt-cip/data/datascript-tx.edn",
  "sourceSha256": "966696d23a396e14046b0c2d8efc8d286b672ea2cba30768690cadf9e547e675",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "DataDatascriptTxEntry75"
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
    "ednKey": ":association-rule/corroborating-provenance",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "corroborating-provenance",
    "osdkProperty": "associationRuleCorroboratingProvenance",
    "occurrences": 5
  },
  {
    "ednKey": ":association-rule/corroborating-quote",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "corroborating-quote",
    "osdkProperty": "associationRuleCorroboratingQuote",
    "occurrences": 5
  },
  {
    "ednKey": ":association-rule/corroborating-url",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "corroborating-url",
    "osdkProperty": "associationRuleCorroboratingUrl",
    "occurrences": 5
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
    "ednKey": ":association-rule/date-basis",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "date-basis",
    "osdkProperty": "associationRuleDateBasis",
    "occurrences": 13
  },
  {
    "ednKey": ":association-rule/date-not-narrowed-because",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "date-not-narrowed-because",
    "osdkProperty": "associationRuleDateNotNarrowedBecause",
    "occurrences": 2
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
    "occurrences": 13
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
    "objectApiName": "DataDatascriptTxEntry75",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn#item[0]",
      "associationRuleId": "cip-prt.founding-1974-05",
      "associationRuleTitle": "CIP founded in May 1974, as Confederação da Indústria Portuguesa",
      "associationRuleAssociation": "cip-prt",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRT",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://cip.org.pt/en/history/",
      "associationRuleUrlProvenance": ":official-cip-org-pt",
      "associationRuleSourceQuote": "Foundation of CIP.",
      "associationRuleCorroboratingUrl": "https://pt.wikipedia.org/wiki/CIP_%E2%80%93_Confedera%C3%A7%C3%A3o_Empresarial_de_Portugal",
      "associationRuleCorroboratingProvenance": ":wikipedia-corroborated",
      "associationRuleCorroboratingQuote": "fundada em maio de 1974",
      "associationRuleEstablishedDate": "1974-05",
      "associationRuleDateBasis": ":corroborating-quote",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateNotNarrowedBecause": "",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry75",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn#item[1]",
      "associationRuleId": "cip-prt.first-industry-congress-1975",
      "associationRuleTitle": "1st Congress of Portuguese Industry",
      "associationRuleAssociation": "cip-prt",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRT",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://cip.org.pt/en/history/",
      "associationRuleUrlProvenance": ":official-cip-org-pt",
      "associationRuleSourceQuote": "1st Congress of Portuguese Industry.",
      "associationRuleCorroboratingUrl": "",
      "associationRuleCorroboratingProvenance": "",
      "associationRuleCorroboratingQuote": "",
      "associationRuleEstablishedDate": "1975",
      "associationRuleDateBasis": ":timeline-year-heading",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateNotNarrowedBecause": "",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry75",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn#item[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn#item[2]",
      "associationRuleId": "cip-prt.porto-delegation-1976",
      "associationRuleTitle": "CIP opens its Porto delegation",
      "associationRuleAssociation": "cip-prt",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRT",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://cip.org.pt/en/history/",
      "associationRuleUrlProvenance": ":official-cip-org-pt",
      "associationRuleSourceQuote": "Opening of CIP’s delegation in Porto.",
      "associationRuleCorroboratingUrl": "",
      "associationRuleCorroboratingProvenance": "",
      "associationRuleCorroboratingQuote": "",
      "associationRuleEstablishedDate": "1976",
      "associationRuleDateBasis": ":timeline-year-heading",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateNotNarrowedBecause": "",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry75",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn#item[3]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn#item[3]",
      "associationRuleId": "cip-prt.unice-full-member-1981",
      "associationRuleTitle": "CIP admitted as a full member of UNICE (today BusinessEurope)",
      "associationRuleAssociation": "cip-prt",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRT",
      "associationRuleKind": ":membership",
      "associationRuleUrl": "https://cip.org.pt/en/history/",
      "associationRuleUrlProvenance": ":official-cip-org-pt",
      "associationRuleSourceQuote": "Admission of CIP as full member of UNICE – Union of Industrial and Employers’ Confederation of Europe.",
      "associationRuleCorroboratingUrl": "",
      "associationRuleCorroboratingProvenance": "",
      "associationRuleCorroboratingQuote": "",
      "associationRuleEstablishedDate": "1981",
      "associationRuleDateBasis": ":timeline-year-heading",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\",\":europe\"]",
      "associationRuleDateNotNarrowedBecause": "",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry75",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn#item[4]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn#item[4]",
      "associationRuleId": "cip-prt.eesc-representation-1986",
      "associationRuleTitle": "CIP begins representation in the European Economic and Social Committee",
      "associationRuleAssociation": "cip-prt",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRT",
      "associationRuleKind": ":membership",
      "associationRuleUrl": "https://cip.org.pt/en/history/",
      "associationRuleUrlProvenance": ":official-cip-org-pt",
      "associationRuleSourceQuote": "CIP begins its representation in the European Economic and Social Council (EESC) in Brussels.",
      "associationRuleCorroboratingUrl": "",
      "associationRuleCorroboratingProvenance": "",
      "associationRuleCorroboratingQuote": "",
      "associationRuleEstablishedDate": "1986",
      "associationRuleDateBasis": ":timeline-year-heading",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\",\":europe\"]",
      "associationRuleDateNotNarrowedBecause": "",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry75",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn#item[5]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn#item[5]",
      "associationRuleId": "cip-prt.cnep-constitution-1990",
      "associationRuleTitle": "Formal constitution of CNEP, with CAP and CCP",
      "associationRuleAssociation": "cip-prt",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRT",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://cip.org.pt/en/history/",
      "associationRuleUrlProvenance": ":official-cip-org-pt",
      "associationRuleSourceQuote": "Formal constitution of CNEP – National Council of Portuguese Companies",
      "associationRuleCorroboratingUrl": "",
      "associationRuleCorroboratingProvenance": "",
      "associationRuleCorroboratingQuote": "",
      "associationRuleEstablishedDate": "1990",
      "associationRuleDateBasis": ":timeline-year-heading",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateNotNarrowedBecause": "",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry75",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn#item[6]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn#item[6]",
      "associationRuleId": "cip-prt.economic-social-agreement-1990",
      "associationRuleTitle": "Social Dialogue — Economic and Social Agreement",
      "associationRuleAssociation": "cip-prt",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRT",
      "associationRuleKind": ":tripartite-agreement",
      "associationRuleUrl": "https://cip.org.pt/en/history/",
      "associationRuleUrlProvenance": ":official-cip-org-pt",
      "associationRuleSourceQuote": "Social Dialogue – Economic and Social Agreement.",
      "associationRuleCorroboratingUrl": "",
      "associationRuleCorroboratingProvenance": "",
      "associationRuleCorroboratingQuote": "",
      "associationRuleEstablishedDate": "1990",
      "associationRuleDateBasis": ":timeline-year-heading",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\",\":labor\"]",
      "associationRuleDateNotNarrowedBecause": "",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry75",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn#item[7]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn#item[7]",
      "associationRuleId": "cip-prt.order-of-merit-1999-06-09",
      "associationRuleTitle": "CIP made an Honorary Member of the Order of Merit for Agriculture, Commerce and Industry (Industrial class)",
      "associationRuleAssociation": "cip-prt",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRT",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://cip.org.pt/en/history/",
      "associationRuleUrlProvenance": ":official-cip-org-pt",
      "associationRuleSourceQuote": "25 years of CIP: in this occasion CIP is bestowed with the title of Honorary member of the Agricultural, Commercial and Industrial Order of Merit (Class of Industrial Merit)",
      "associationRuleCorroboratingUrl": "https://pt.wikipedia.org/wiki/CIP_%E2%80%93_Confedera%C3%A7%C3%A3o_Empresarial_de_Portugal",
      "associationRuleCorroboratingProvenance": ":wikipedia-corroborated",
      "associationRuleCorroboratingQuote": "A 9 de Junho de 1999, foi agraciada com o grau de Membro-Honorário da Ordem Civil do Mérito Agrícola, Industrial e Comercial",
      "associationRuleEstablishedDate": "1999-06-09",
      "associationRuleDateBasis": ":corroborating-quote",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateNotNarrowedBecause": "",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry75",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn#item[8]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn#item[8]",
      "associationRuleId": "cip-prt.portuguese-business-council-2002-02-19",
      "associationRuleTitle": "Constitution of the Portuguese Business Council, joining CIP, CAP, CCP, AEP and AIP",
      "associationRuleAssociation": "cip-prt",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRT",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://cip.org.pt/en/history/",
      "associationRuleUrlProvenance": ":official-cip-org-pt",
      "associationRuleSourceQuote": "February 19th, constitution of the Portuguese Business Council, joining CIP, CAP, CCP, AEP and AIP in one organization.",
      "associationRuleCorroboratingUrl": "",
      "associationRuleCorroboratingProvenance": "",
      "associationRuleCorroboratingQuote": "",
      "associationRuleEstablishedDate": "2002-02-19",
      "associationRuleDateBasis": ":in-quote-under-year-heading",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateNotNarrowedBecause": "",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry75",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn#item[9]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn#item[9]",
      "associationRuleId": "cip-prt.tripartite-labour-regulation-2008",
      "associationRuleTitle": "Tripartite agreement on a new system of regulation for labour relations, employment policy and social protection",
      "associationRuleAssociation": "cip-prt",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRT",
      "associationRuleKind": ":tripartite-agreement",
      "associationRuleUrl": "https://cip.org.pt/en/history/",
      "associationRuleUrlProvenance": ":official-cip-org-pt",
      "associationRuleSourceQuote": "Tripartite Agreement for a new System of Regulation for Labour Relations, Employment policies and Social Protection in Portugal.",
      "associationRuleCorroboratingUrl": "https://ces.pt/concertacao-social/acordos-de-concertacao-social/",
      "associationRuleCorroboratingProvenance": ":pt-social-concertation-body",
      "associationRuleCorroboratingQuote": "Acordo tripartido para um novo sistema de regulação das relações laborais, das políticas de emprego e da proteção social em Portugal",
      "associationRuleEstablishedDate": "2008",
      "associationRuleDateBasis": ":timeline-year-heading",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\",\":labor\"]",
      "associationRuleDateNotNarrowedBecause": "The CES index prints 29 de Março against most of its older agreements, including this one; the same day-and-month repeats across unrelated years, so it is the list's default rather than a signature date. Year-only is what two sources agree on.",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry75",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn#item[10]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn#item[10]",
      "associationRuleId": "cip-prt.renamed-2010",
      "associationRuleTitle": "CIP established under its present name, CIP - Confederação Empresarial de Portugal",
      "associationRuleAssociation": "cip-prt",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRT",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://cip.org.pt/en/history/",
      "associationRuleUrlProvenance": ":official-cip-org-pt",
      "associationRuleSourceQuote": "CIP is established as CIP – Confederation of Portuguese Business.",
      "associationRuleCorroboratingUrl": "https://pt.wikipedia.org/wiki/CIP_%E2%80%93_Confedera%C3%A7%C3%A3o_Empresarial_de_Portugal",
      "associationRuleCorroboratingProvenance": ":wikipedia-corroborated",
      "associationRuleCorroboratingQuote": "assumiu, em 2010, a designação CIP – Confederação Empresarial de Portugal",
      "associationRuleEstablishedDate": "2010",
      "associationRuleDateBasis": ":corroborating-quote",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateNotNarrowedBecause": "",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry75",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn#item[11]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn#item[11]",
      "associationRuleId": "cip-prt.tripartite-competitiveness-employment-2011",
      "associationRuleTitle": "Tripartite Agreement for Competitiveness and Employment",
      "associationRuleAssociation": "cip-prt",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRT",
      "associationRuleKind": ":tripartite-agreement",
      "associationRuleUrl": "https://cip.org.pt/en/history/",
      "associationRuleUrlProvenance": ":official-cip-org-pt",
      "associationRuleSourceQuote": "Tripartite Agreement for Competitiveness and Employment.",
      "associationRuleCorroboratingUrl": "",
      "associationRuleCorroboratingProvenance": "",
      "associationRuleCorroboratingQuote": "",
      "associationRuleEstablishedDate": "2011",
      "associationRuleDateBasis": ":timeline-year-heading",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\",\":labor\"]",
      "associationRuleDateNotNarrowedBecause": "",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry75",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn#item[12]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn#item[12]",
      "associationRuleId": "cip-prt.mid-term-agreement-2022",
      "associationRuleTitle": "CIP signs the Mid-Term Agreement to improve Incomes, Wages and Competitiveness",
      "associationRuleAssociation": "cip-prt",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRT",
      "associationRuleKind": ":tripartite-agreement",
      "associationRuleUrl": "https://cip.org.pt/en/history/",
      "associationRuleUrlProvenance": ":official-cip-org-pt",
      "associationRuleSourceQuote": "Signature of the Mid-Term Agreement to improve Incomes, Wages and Competitiveness",
      "associationRuleCorroboratingUrl": "https://ces.pt/concertacao-social/acordos-de-concertacao-social/",
      "associationRuleCorroboratingProvenance": ":pt-social-concertation-body",
      "associationRuleCorroboratingQuote": "Acordo de Médio Prazo de Melhoria dos Rendimentos, dos Salários e da Competitividade",
      "associationRuleEstablishedDate": "2022",
      "associationRuleDateBasis": ":timeline-year-heading",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\",\":labor\"]",
      "associationRuleDateNotNarrowedBecause": "The CES index dates this 10 de Outubro, 2022, but the agreement it links is filed as ...Competitividade_9out2022.pdf. Two statements by the same body, one day apart; neither is quoted here as the day.",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry75",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn#item[13]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn#item[13]",
      "associationRuleId": "cip-prt.social-concertation-seat",
      "associationRuleTitle": "CIP holds an employers' confederation seat in the Standing Committee for Social Concertation",
      "associationRuleAssociation": "cip-prt",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRT",
      "associationRuleKind": ":membership",
      "associationRuleUrl": "https://ces.pt/concertacao-social/composicao/",
      "associationRuleUrlProvenance": ":pt-social-concertation-body",
      "associationRuleSourceQuote": "Confederações Empresariais CIP - Confederação Empresarial de Portugal",
      "associationRuleCorroboratingUrl": "",
      "associationRuleCorroboratingProvenance": "",
      "associationRuleCorroboratingQuote": "",
      "associationRuleEstablishedDate": "",
      "associationRuleDateBasis": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\",\":labor\"]",
      "associationRuleDateNotNarrowedBecause": "",
      "associationRuleDateUnknownBecause": "The CES composition page states the current membership without saying when CIP's seat began, and no date is recorded here that the page does not carry."
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry75",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn#item[14]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/data/datascript-tx.edn#item[14]",
      "associationRuleId": "cip-prt.businesseurope-member",
      "associationRuleTitle": "CIP is BusinessEurope's member federation for Portugal",
      "associationRuleAssociation": "cip-prt",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRT",
      "associationRuleKind": ":membership",
      "associationRuleUrl": "https://www.businesseurope.eu/members/",
      "associationRuleUrlProvenance": ":peak-body-businesseurope",
      "associationRuleSourceQuote": "CIP Confederação Empresarial de Portugal",
      "associationRuleCorroboratingUrl": "",
      "associationRuleCorroboratingProvenance": "",
      "associationRuleCorroboratingQuote": "",
      "associationRuleEstablishedDate": "",
      "associationRuleDateBasis": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\",\":europe\"]",
      "associationRuleDateNotNarrowedBecause": "",
      "associationRuleDateUnknownBecause": "The members list names the current member per country and carries no admission date; the 1981 UNICE admission is recorded separately from CIP's own timeline."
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
            "cip-prt.founding-1974-05"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CIP founded in May 1974, as Confederação da Indústria Portuguesa"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cip-prt"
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
            "PRT"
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
            "https://cip.org.pt/en/history/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cip-org-pt"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Foundation of CIP."
          ],
          [
            {
              "$edn": "kw",
              "name": "corroborating-url",
              "ns": "association-rule"
            },
            "https://pt.wikipedia.org/wiki/CIP_%E2%80%93_Confedera%C3%A7%C3%A3o_Empresarial_de_Portugal"
          ],
          [
            {
              "$edn": "kw",
              "name": "corroborating-provenance",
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
              "name": "corroborating-quote",
              "ns": "association-rule"
            },
            "fundada em maio de 1974"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1974-05"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-basis",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "corroborating-quote"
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
            "cip-prt.first-industry-congress-1975"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "1st Congress of Portuguese Industry"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cip-prt"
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
            "PRT"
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
            "https://cip.org.pt/en/history/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cip-org-pt"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "1st Congress of Portuguese Industry."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1975"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-basis",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "timeline-year-heading"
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
            "cip-prt.porto-delegation-1976"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CIP opens its Porto delegation"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cip-prt"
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
            "PRT"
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
            "https://cip.org.pt/en/history/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cip-org-pt"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Opening of CIP’s delegation in Porto."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1976"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-basis",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "timeline-year-heading"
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
            "cip-prt.unice-full-member-1981"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CIP admitted as a full member of UNICE (today BusinessEurope)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cip-prt"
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
            "PRT"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "membership"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://cip.org.pt/en/history/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cip-org-pt"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Admission of CIP as full member of UNICE – Union of Industrial and Employers’ Confederation of Europe."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1981"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-basis",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "timeline-year-heading"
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
                  "name": "europe"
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
            "cip-prt.eesc-representation-1986"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CIP begins representation in the European Economic and Social Committee"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cip-prt"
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
            "PRT"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "membership"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://cip.org.pt/en/history/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cip-org-pt"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "CIP begins its representation in the European Economic and Social Council (EESC) in Brussels."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1986"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-basis",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "timeline-year-heading"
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
                  "name": "europe"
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
            "cip-prt.cnep-constitution-1990"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Formal constitution of CNEP, with CAP and CCP"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cip-prt"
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
            "PRT"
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
            "https://cip.org.pt/en/history/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cip-org-pt"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Formal constitution of CNEP – National Council of Portuguese Companies"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1990"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-basis",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "timeline-year-heading"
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
            "cip-prt.economic-social-agreement-1990"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Social Dialogue — Economic and Social Agreement"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cip-prt"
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
            "PRT"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "tripartite-agreement"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://cip.org.pt/en/history/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cip-org-pt"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Social Dialogue – Economic and Social Agreement."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1990"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-basis",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "timeline-year-heading"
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
                  "name": "labor"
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
            "cip-prt.order-of-merit-1999-06-09"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CIP made an Honorary Member of the Order of Merit for Agriculture, Commerce and Industry (Industrial class)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cip-prt"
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
            "PRT"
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
            "https://cip.org.pt/en/history/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cip-org-pt"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "25 years of CIP: in this occasion CIP is bestowed with the title of Honorary member of the Agricultural, Commercial and Industrial Order of Merit (Class of Industrial Merit)"
          ],
          [
            {
              "$edn": "kw",
              "name": "corroborating-url",
              "ns": "association-rule"
            },
            "https://pt.wikipedia.org/wiki/CIP_%E2%80%93_Confedera%C3%A7%C3%A3o_Empresarial_de_Portugal"
          ],
          [
            {
              "$edn": "kw",
              "name": "corroborating-provenance",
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
              "name": "corroborating-quote",
              "ns": "association-rule"
            },
            "A 9 de Junho de 1999, foi agraciada com o grau de Membro-Honorário da Ordem Civil do Mérito Agrícola, Industrial e Comercial"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1999-06-09"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-basis",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "corroborating-quote"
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
            "cip-prt.portuguese-business-council-2002-02-19"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Constitution of the Portuguese Business Council, joining CIP, CAP, CCP, AEP and AIP"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cip-prt"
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
            "PRT"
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
            "https://cip.org.pt/en/history/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cip-org-pt"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "February 19th, constitution of the Portuguese Business Council, joining CIP, CAP, CCP, AEP and AIP in one organization."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2002-02-19"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-basis",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "in-quote-under-year-heading"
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
            "cip-prt.tripartite-labour-regulation-2008"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Tripartite agreement on a new system of regulation for labour relations, employment policy and social protection"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cip-prt"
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
            "PRT"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "tripartite-agreement"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://cip.org.pt/en/history/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cip-org-pt"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Tripartite Agreement for a new System of Regulation for Labour Relations, Employment policies and Social Protection in Portugal."
          ],
          [
            {
              "$edn": "kw",
              "name": "corroborating-url",
              "ns": "association-rule"
            },
            "https://ces.pt/concertacao-social/acordos-de-concertacao-social/"
          ],
          [
            {
              "$edn": "kw",
              "name": "corroborating-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "pt-social-concertation-body"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "corroborating-quote",
              "ns": "association-rule"
            },
            "Acordo tripartido para um novo sistema de regulação das relações laborais, das políticas de emprego e da proteção social em Portugal"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2008"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-basis",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "timeline-year-heading"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "date-not-narrowed-because",
              "ns": "association-rule"
            },
            "The CES index prints 29 de Março against most of its older agreements, including this one; the same day-and-month repeats across unrelated years, so it is the list's default rather than a signature date. Year-only is what two sources agree on."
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
                  "name": "labor"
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
            "cip-prt.renamed-2010"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CIP established under its present name, CIP - Confederação Empresarial de Portugal"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cip-prt"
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
            "PRT"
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
            "https://cip.org.pt/en/history/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cip-org-pt"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "CIP is established as CIP – Confederation of Portuguese Business."
          ],
          [
            {
              "$edn": "kw",
              "name": "corroborating-url",
              "ns": "association-rule"
            },
            "https://pt.wikipedia.org/wiki/CIP_%E2%80%93_Confedera%C3%A7%C3%A3o_Empresarial_de_Portugal"
          ],
          [
            {
              "$edn": "kw",
              "name": "corroborating-provenance",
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
              "name": "corroborating-quote",
              "ns": "association-rule"
            },
            "assumiu, em 2010, a designação CIP – Confederação Empresarial de Portugal"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2010"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-basis",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "corroborating-quote"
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
            "cip-prt.tripartite-competitiveness-employment-2011"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Tripartite Agreement for Competitiveness and Employment"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cip-prt"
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
            "PRT"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "tripartite-agreement"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://cip.org.pt/en/history/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cip-org-pt"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Tripartite Agreement for Competitiveness and Employment."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2011"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-basis",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "timeline-year-heading"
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
                  "name": "labor"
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
            "cip-prt.mid-term-agreement-2022"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CIP signs the Mid-Term Agreement to improve Incomes, Wages and Competitiveness"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cip-prt"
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
            "PRT"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "tripartite-agreement"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://cip.org.pt/en/history/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cip-org-pt"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Signature of the Mid-Term Agreement to improve Incomes, Wages and Competitiveness"
          ],
          [
            {
              "$edn": "kw",
              "name": "corroborating-url",
              "ns": "association-rule"
            },
            "https://ces.pt/concertacao-social/acordos-de-concertacao-social/"
          ],
          [
            {
              "$edn": "kw",
              "name": "corroborating-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "pt-social-concertation-body"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "corroborating-quote",
              "ns": "association-rule"
            },
            "Acordo de Médio Prazo de Melhoria dos Rendimentos, dos Salários e da Competitividade"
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
              "name": "date-basis",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "timeline-year-heading"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "date-not-narrowed-because",
              "ns": "association-rule"
            },
            "The CES index dates this 10 de Outubro, 2022, but the agreement it links is filed as ...Competitividade_9out2022.pdf. Two statements by the same body, one day apart; neither is quoted here as the day."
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
                  "name": "labor"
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
            "cip-prt.social-concertation-seat"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CIP holds an employers' confederation seat in the Standing Committee for Social Concertation"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cip-prt"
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
            "PRT"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "membership"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://ces.pt/concertacao-social/composicao/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "pt-social-concertation-body"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Confederações Empresariais CIP - Confederação Empresarial de Portugal"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            "The CES composition page states the current membership without saying when CIP's seat began, and no date is recorded here that the page does not carry."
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
                  "name": "labor"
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
            "cip-prt.businesseurope-member"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CIP is BusinessEurope's member federation for Portugal"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cip-prt"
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
            "PRT"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "membership"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.businesseurope.eu/members/"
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
              "name": "source-quote",
              "ns": "association-rule"
            },
            "CIP Confederação Empresarial de Portugal"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            "The members list names the current member per country and carries no admission date; the 1981 UNICE admission is recorded separately from CIP's own timeline."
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
                  "name": "europe"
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
