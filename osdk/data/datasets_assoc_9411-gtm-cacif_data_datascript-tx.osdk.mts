// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn",
  "sourceSha256": "a9a379dd50847af70350378c8a1e40f22cbfddc923f39368f54f6f844ba4be1d",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "DataDatascriptTxEntry62"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":association-rule/association",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "association",
    "osdkProperty": "associationRuleAssociation",
    "occurrences": 17
  },
  {
    "ednKey": ":association-rule/country",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "country",
    "osdkProperty": "associationRuleCountry",
    "occurrences": 17
  },
  {
    "ednKey": ":association-rule/established-date",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "established-date",
    "osdkProperty": "associationRuleEstablishedDate",
    "occurrences": 15
  },
  {
    "ednKey": ":association-rule/id",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "id",
    "osdkProperty": "associationRuleId",
    "occurrences": 17
  },
  {
    "ednKey": ":association-rule/isic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "isic",
    "osdkProperty": "associationRuleIsic",
    "occurrences": 17
  },
  {
    "ednKey": ":association-rule/kind",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "kind",
    "osdkProperty": "associationRuleKind",
    "occurrences": 17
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
    "occurrences": 17
  },
  {
    "ednKey": ":association-rule/title",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "title",
    "osdkProperty": "associationRuleTitle",
    "occurrences": 17
  },
  {
    "ednKey": ":association-rule/topic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "topic",
    "osdkProperty": "associationRuleTopic",
    "occurrences": 17
  },
  {
    "ednKey": ":association-rule/url",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url",
    "osdkProperty": "associationRuleUrl",
    "occurrences": 17
  },
  {
    "ednKey": ":association-rule/url-provenance",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url-provenance",
    "osdkProperty": "associationRuleUrlProvenance",
    "occurrences": 17
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "DataDatascriptTxEntry62",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn#item[0]",
      "associationRuleId": "cacif.founding-1957",
      "associationRuleTitle": "CACIF's first meeting was held on 16 January 1957 at the head office of the Camara de Industria de Guatemala, led by Enrique C. Novella, Enrique Matheu, Julio Briz, Virgilio Garcia Valle and Gabriel Fernandez",
      "associationRuleAssociation": "cacif",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "GTM",
      "associationRuleKind": ":constitutive-instrument",
      "associationRuleUrl": "https://cacif.org.gt/quienes-somos/nuestra-historia/",
      "associationRuleUrlProvenance": ":official-cacif-org-gt",
      "associationRuleEstablishedDate": "1957-01-16",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\",\":history\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry62",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn#item[1]",
      "associationRuleId": "cacif.founding-1957-scribd-corroboration",
      "associationRuleTitle": "Independent corroboration of the 1957 founding year: a 'Historia de CACIF' document states CACIF was established in 1957 (year-only precision)",
      "associationRuleAssociation": "cacif",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "GTM",
      "associationRuleKind": ":constitutive-instrument",
      "associationRuleUrl": "https://www.scribd.com/document/265490718/Historia-de-CACIF",
      "associationRuleUrlProvenance": ":scribd-corroborated",
      "associationRuleEstablishedDate": "1957",
      "associationRuleRetrievedAt": "2026-07-18",
      "associationRuleTopic": "[\":history\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry62",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn#item[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn#item[2]",
      "associationRuleId": "cacif.constituted-1959",
      "associationRuleTitle": "CACIF was definitively constituted from 1959, when it was installed in the Camara de Industria de Guatemala building at 3a Avenida 12-22, zona 1",
      "associationRuleAssociation": "cacif",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "GTM",
      "associationRuleKind": ":constitutive-instrument",
      "associationRuleUrl": "https://cacif.org.gt/quienes-somos/nuestra-historia/",
      "associationRuleUrlProvenance": ":official-cacif-org-gt",
      "associationRuleEstablishedDate": "1959",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\",\":history\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry62",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn#item[3]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn#item[3]",
      "associationRuleId": "cacif.estatutos-approved-1961-04-24",
      "associationRuleTitle": "CACIF's statutes (estatutos) were approved by Acuerdo Gubernativo dated 24 April 1961",
      "associationRuleAssociation": "cacif",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "GTM",
      "associationRuleKind": ":statute",
      "associationRuleUrl": "https://cacif.org.gt/quienes-somos/nuestra-historia/",
      "associationRuleUrlProvenance": ":official-cacif-org-gt",
      "associationRuleEstablishedDate": "1961-04-24",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\",\":statute\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry62",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn#item[4]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn#item[4]",
      "associationRuleId": "cacif.estatutos-1961-04-24-almanac-corroboration",
      "associationRuleTitle": "Independent corroboration of the 1961 statutes: a Guatemalan historical almanac records that the statutes were approved by Acuerdo Gubernativo on 24 April 1961",
      "associationRuleAssociation": "cacif",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "GTM",
      "associationRuleKind": ":statute",
      "associationRuleUrl": "http://biogt.blogspot.com/2014/04/efemerides-guatemala-abril.html",
      "associationRuleUrlProvenance": ":independent-almanac-corroborated",
      "associationRuleEstablishedDate": "1961-04-24",
      "associationRuleRetrievedAt": "2026-07-18",
      "associationRuleTopic": "[\":statute\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry62",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn#item[5]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn#item[5]",
      "associationRuleId": "cacif.president-habie-assassinated-1980-05-23",
      "associationRuleTitle": "Alberto Habie Mishaan, CACIF's sitting president, was assassinated on 23 May 1980; former presidents Roberto Castaneda and Jose Villaverde were also killed that decade",
      "associationRuleAssociation": "cacif",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "GTM",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://cacif.org.gt/quienes-somos/nuestra-historia/",
      "associationRuleUrlProvenance": ":official-cacif-org-gt",
      "associationRuleEstablishedDate": "1980-05-23",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\",\":history\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry62",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn#item[6]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn#item[6]",
      "associationRuleId": "cacif.paro-nacional-2001-08-01",
      "associationRuleTitle": "CACIF coordinated the 1 August 2001 national strike known as 'El Dia de la Dignidad', which it reports closed more than 90% of productive activity and out of which Foro Guatemala was founded",
      "associationRuleAssociation": "cacif",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "GTM",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://cacif.org.gt/quienes-somos/nuestra-historia/",
      "associationRuleUrlProvenance": ":official-cacif-org-gt",
      "associationRuleEstablishedDate": "2001-08-01",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\",\":history\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry62",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn#item[7]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn#item[7]",
      "associationRuleId": "cacif.reforma-estatutaria-2009",
      "associationRuleTitle": "CACIF's own site dates its 2009 statutory reform two ways: the history page puts the directorio's approval in October 2009, the fundamental-principles page dates the reform that ratified the three principles to November 2009",
      "associationRuleAssociation": "cacif",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "GTM",
      "associationRuleKind": ":statute",
      "associationRuleUrl": "https://cacif.org.gt/quienes-somos/nuestra-historia/",
      "associationRuleUrlProvenance": ":official-cacif-org-gt-conflicting",
      "associationRuleEstablishedDate": "2009",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\",\":statute\"]",
      "associationRuleLastRevisedDate": "2009-10"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry62",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn#item[8]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn#item[8]",
      "associationRuleId": "cacif.principios-fundamentales",
      "associationRuleTitle": "The three fundamental principles CACIF was founded on in 1957 -- the general interest prevails over the particular; free enterprise is the best means to national economic and social progress; harmony of interests rests on strict observance of legal and constitutional norms -- ratified in the November 2009 statutory reform",
      "associationRuleAssociation": "cacif",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "GTM",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://cacif.org.gt/quienes-somos/principios-fundamentales/",
      "associationRuleUrlProvenance": ":official-cacif-org-gt",
      "associationRuleEstablishedDate": "1957",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\",\":statute\"]",
      "associationRuleLastRevisedDate": "2009-11"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry62",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn#item[9]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn#item[9]",
      "associationRuleId": "cacif.mision-vision",
      "associationRuleTitle": "Mission and vision: CACIF represents the organised private sector and coordinates proposals for free enterprise, private property and the rule of law; its stated vision is that Guatemala reach the top 60 of the Global Competitiveness Index within ten years",
      "associationRuleAssociation": "cacif",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "GTM",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://cacif.org.gt/quienes-somos/",
      "associationRuleUrlProvenance": ":official-cacif-org-gt",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry62",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn#item[10]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn#item[10]",
      "associationRuleId": "cacif.cle-mandated-2020-12",
      "associationRuleTitle": "The Centro de Liderazgo Empresarial (CLE) was mandated by the Plan Estrategico signed by CACIF's Directorio in December 2020, to train national trade-association leadership",
      "associationRuleAssociation": "cacif",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "GTM",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://cacif.org.gt/cle/",
      "associationRuleUrlProvenance": ":official-cacif-org-gt",
      "associationRuleEstablishedDate": "2020-12",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry62",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn#item[11]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn#item[11]",
      "associationRuleId": "cacif.gan-guatemala-2018",
      "associationRuleTitle": "CACIF leads GAN Guatemala, the national chapter of the Global Apprenticeship Network; the public-private initiative was formed in 2018",
      "associationRuleAssociation": "cacif",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "GTM",
      "associationRuleKind": ":international-affiliation",
      "associationRuleUrl": "https://cacif.org.gt/gan-guatemala/",
      "associationRuleUrlProvenance": ":official-cacif-org-gt",
      "associationRuleEstablishedDate": "2018",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\",\":labor\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry62",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn#item[12]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn#item[12]",
      "associationRuleId": "cacif.proe-since-2003",
      "associationRuleTitle": "The Programa de Observacion Electoral (PROE) is CACIF's electoral-observation programme; its first participation was the 2003 electoral process and the page reports experience across 5 general elections and one popular consultation",
      "associationRuleAssociation": "cacif",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "GTM",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://cacif.org.gt/programa-de-observacion-electoral-proe-cacif/",
      "associationRuleUrlProvenance": ":official-cacif-org-gt",
      "associationRuleEstablishedDate": "2003",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry62",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn#item[13]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn#item[13]",
      "associationRuleId": "cacif.joven-2017",
      "associationRuleTitle": "CACIF Joven is a technical commission created in 2017, made up of business people beginning their trade-association careers; its three projects are legal certainty, GAN Guatemala and Generando Futuro",
      "associationRuleAssociation": "cacif",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "GTM",
      "associationRuleKind": ":membership",
      "associationRuleUrl": "https://cacif.org.gt/quienes-somos/cacif-joven/",
      "associationRuleUrlProvenance": ":official-cacif-org-gt",
      "associationRuleEstablishedDate": "2017",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\",\":membership\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry62",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn#item[14]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn#item[14]",
      "associationRuleId": "cacif.mujer-2017",
      "associationRuleTitle": "CACIF Mujer is a commission of businesswomen from across the productive sectors, created in 2017 to drive entrepreneurship support, training, mentoring and business-leadership networks",
      "associationRuleAssociation": "cacif",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "GTM",
      "associationRuleKind": ":membership",
      "associationRuleUrl": "https://cacif.org.gt/quienes-somos/cacif-mujer/",
      "associationRuleUrlProvenance": ":official-cacif-org-gt",
      "associationRuleEstablishedDate": "2017",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\",\":membership\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry62",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn#item[15]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn#item[15]",
      "associationRuleId": "cacif.presidency-2026-2027",
      "associationRuleTitle": "Carlos Arias Bouscayrol was elected by CACIF's member chambers to the presidency for the 2026-2027 term, nominated by the Camara Guatemalteca de la Industria de la Construccion (announced 13 April 2026)",
      "associationRuleAssociation": "cacif",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "GTM",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://cacif.org.gt/nueva-presidencia-en-cacif/",
      "associationRuleUrlProvenance": ":official-cacif-org-gt",
      "associationRuleEstablishedDate": "2026-04-13",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\",\":board\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry62",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn#item[16]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gtm-cacif/data/datascript-tx.edn#item[16]",
      "associationRuleId": "cacif.oficinas-ruta-6",
      "associationRuleTitle": "CACIF's offices are on level 9 of the Camara de Industria de Guatemala building, Ruta 6 9-21 zona 4, Guatemala City 01004; telephone (502) 2201-0000",
      "associationRuleAssociation": "cacif",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "GTM",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://cacif.org.gt/contacto/",
      "associationRuleUrlProvenance": ":official-cacif-org-gt",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":contact\"]",
      "associationRuleLastRevisedDate": ""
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
            "cacif.founding-1957"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CACIF's first meeting was held on 16 January 1957 at the head office of the Camara de Industria de Guatemala, led by Enrique C. Novella, Enrique Matheu, Julio Briz, Virgilio Garcia Valle and Gabriel Fernandez"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cacif"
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
            "GTM"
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
            "https://cacif.org.gt/quienes-somos/nuestra-historia/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cacif-org-gt"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1957-01-16"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-10"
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
            "cacif.founding-1957-scribd-corroboration"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Independent corroboration of the 1957 founding year: a 'Historia de CACIF' document states CACIF was established in 1957 (year-only precision)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cacif"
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
            "GTM"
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
            "https://www.scribd.com/document/265490718/Historia-de-CACIF"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "scribd-corroborated"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1957"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-07-18"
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
            "cacif.constituted-1959"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CACIF was definitively constituted from 1959, when it was installed in the Camara de Industria de Guatemala building at 3a Avenida 12-22, zona 1"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cacif"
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
            "GTM"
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
            "https://cacif.org.gt/quienes-somos/nuestra-historia/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cacif-org-gt"
            }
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
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-10"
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
            "cacif.estatutos-approved-1961-04-24"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CACIF's statutes (estatutos) were approved by Acuerdo Gubernativo dated 24 April 1961"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cacif"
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
            "GTM"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "statute"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://cacif.org.gt/quienes-somos/nuestra-historia/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cacif-org-gt"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1961-04-24"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-10"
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
            "cacif.estatutos-1961-04-24-almanac-corroboration"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Independent corroboration of the 1961 statutes: a Guatemalan historical almanac records that the statutes were approved by Acuerdo Gubernativo on 24 April 1961"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cacif"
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
            "GTM"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "statute"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "http://biogt.blogspot.com/2014/04/efemerides-guatemala-abril.html"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "independent-almanac-corroborated"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1961-04-24"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-07-18"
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
            "cacif.president-habie-assassinated-1980-05-23"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Alberto Habie Mishaan, CACIF's sitting president, was assassinated on 23 May 1980; former presidents Roberto Castaneda and Jose Villaverde were also killed that decade"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cacif"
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
            "GTM"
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
            "https://cacif.org.gt/quienes-somos/nuestra-historia/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cacif-org-gt"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1980-05-23"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-10"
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
            "cacif.paro-nacional-2001-08-01"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CACIF coordinated the 1 August 2001 national strike known as 'El Dia de la Dignidad', which it reports closed more than 90% of productive activity and out of which Foro Guatemala was founded"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cacif"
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
            "GTM"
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
            "https://cacif.org.gt/quienes-somos/nuestra-historia/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cacif-org-gt"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2001-08-01"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-10"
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
            "cacif.reforma-estatutaria-2009"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CACIF's own site dates its 2009 statutory reform two ways: the history page puts the directorio's approval in October 2009, the fundamental-principles page dates the reform that ratified the three principles to November 2009"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cacif"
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
            "GTM"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "statute"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://cacif.org.gt/quienes-somos/nuestra-historia/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cacif-org-gt-conflicting"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2009"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "association-rule"
            },
            "2009-10"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-10"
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
            "cacif.principios-fundamentales"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The three fundamental principles CACIF was founded on in 1957 -- the general interest prevails over the particular; free enterprise is the best means to national economic and social progress; harmony of interests rests on strict observance of legal and constitutional norms -- ratified in the November 2009 statutory reform"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cacif"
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
            "GTM"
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
            "https://cacif.org.gt/quienes-somos/principios-fundamentales/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cacif-org-gt"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1957"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "association-rule"
            },
            "2009-11"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-10"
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
            "cacif.mision-vision"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Mission and vision: CACIF represents the organised private sector and coordinates proposals for free enterprise, private property and the rule of law; its stated vision is that Guatemala reach the top 60 of the Global Competitiveness Index within ten years"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cacif"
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
            "GTM"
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
            "https://cacif.org.gt/quienes-somos/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cacif-org-gt"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-10"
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
            "cacif.cle-mandated-2020-12"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Centro de Liderazgo Empresarial (CLE) was mandated by the Plan Estrategico signed by CACIF's Directorio in December 2020, to train national trade-association leadership"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cacif"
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
            "GTM"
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
            "https://cacif.org.gt/cle/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cacif-org-gt"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2020-12"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-10"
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
            "cacif.gan-guatemala-2018"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CACIF leads GAN Guatemala, the national chapter of the Global Apprenticeship Network; the public-private initiative was formed in 2018"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cacif"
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
            "GTM"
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
            "https://cacif.org.gt/gan-guatemala/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cacif-org-gt"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2018"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-10"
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
            "cacif.proe-since-2003"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Programa de Observacion Electoral (PROE) is CACIF's electoral-observation programme; its first participation was the 2003 electoral process and the page reports experience across 5 general elections and one popular consultation"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cacif"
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
            "GTM"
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
            "https://cacif.org.gt/programa-de-observacion-electoral-proe-cacif/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cacif-org-gt"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2003"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-10"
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
            "cacif.joven-2017"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CACIF Joven is a technical commission created in 2017, made up of business people beginning their trade-association careers; its three projects are legal certainty, GAN Guatemala and Generando Futuro"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cacif"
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
            "GTM"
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
            "https://cacif.org.gt/quienes-somos/cacif-joven/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cacif-org-gt"
            }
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
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-10"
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
            "cacif.mujer-2017"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CACIF Mujer is a commission of businesswomen from across the productive sectors, created in 2017 to drive entrepreneurship support, training, mentoring and business-leadership networks"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cacif"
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
            "GTM"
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
            "https://cacif.org.gt/quienes-somos/cacif-mujer/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cacif-org-gt"
            }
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
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-10"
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
            "cacif.presidency-2026-2027"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Carlos Arias Bouscayrol was elected by CACIF's member chambers to the presidency for the 2026-2027 term, nominated by the Camara Guatemalteca de la Industria de la Construccion (announced 13 April 2026)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cacif"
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
            "GTM"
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
            "https://cacif.org.gt/nueva-presidencia-en-cacif/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cacif-org-gt"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2026-04-13"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-10"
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
                  "name": "board"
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
            "cacif.oficinas-ruta-6"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CACIF's offices are on level 9 of the Camara de Industria de Guatemala building, Ruta 6 9-21 zona 4, Guatemala City 01004; telephone (502) 2201-0000"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cacif"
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
            "GTM"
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
            "https://cacif.org.gt/contacto/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cacif-org-gt"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-10"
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
