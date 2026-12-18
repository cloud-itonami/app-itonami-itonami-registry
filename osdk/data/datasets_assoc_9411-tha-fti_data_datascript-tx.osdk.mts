// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-tha-fti/data/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-tha-fti/data/datascript-tx.edn",
  "sourceSha256": "932337b25b4848ae276ce99573248c294ea7a7b5e63cf4d455d1c9436afebff1",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "DataDatascriptTxEntry79"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":association-rule/association",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "association",
    "osdkProperty": "associationRuleAssociation",
    "occurrences": 20
  },
  {
    "ednKey": ":association-rule/country",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "country",
    "osdkProperty": "associationRuleCountry",
    "occurrences": 20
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
    "occurrences": 20
  },
  {
    "ednKey": ":association-rule/isic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "isic",
    "osdkProperty": "associationRuleIsic",
    "occurrences": 20
  },
  {
    "ednKey": ":association-rule/kind",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "kind",
    "osdkProperty": "associationRuleKind",
    "occurrences": 20
  },
  {
    "ednKey": ":association-rule/retrieved-at",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "retrieved-at",
    "osdkProperty": "associationRuleRetrievedAt",
    "occurrences": 20
  },
  {
    "ednKey": ":association-rule/title",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "title",
    "osdkProperty": "associationRuleTitle",
    "occurrences": 20
  },
  {
    "ednKey": ":association-rule/topic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "topic",
    "osdkProperty": "associationRuleTopic",
    "occurrences": 20
  },
  {
    "ednKey": ":association-rule/url",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url",
    "osdkProperty": "associationRuleUrl",
    "occurrences": 20
  },
  {
    "ednKey": ":association-rule/url-provenance",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url-provenance",
    "osdkProperty": "associationRuleUrlProvenance",
    "occurrences": 20
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "DataDatascriptTxEntry79",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn#item[0]",
      "associationRuleId": "fti.predecessor-ati-1967-11-13",
      "associationRuleTitle": "FTI's own background page dates its founding to 13 November B.E. 2510 (1967), originally under the name the Association of Thai Industries (ATI), with 27 founding members (fti.or.th)",
      "associationRuleAssociation": "fti",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "THA",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://fti.or.th/AboutUs/background",
      "associationRuleUrlProvenance": ":official",
      "associationRuleEstablishedDate": "1967-11-13",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":governance\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry79",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn#item[1]",
      "associationRuleId": "fti.royal-gazette-act-1987-12-28",
      "associationRuleTitle": "On 28 December B.E. 2530 (1987) the government promulgated the Federation of Thai Industries Act B.E. 2530 in the Royal Gazette, raising the Association of Thai Industries to become the Federation of Thai Industries under the supervision of the Minister of Industry (fti.or.th)",
      "associationRuleAssociation": "fti",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "THA",
      "associationRuleKind": ":statutory-basis",
      "associationRuleUrl": "https://fti.or.th/AboutUs/background",
      "associationRuleUrlProvenance": ":official",
      "associationRuleEstablishedDate": "1987-12-28",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":governance\",\":statute\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry79",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn#item[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn#item[2]",
      "associationRuleId": "fti.founding-1987-12-29-upgrade",
      "associationRuleTitle": "ATI was upgraded on 29 December 1987 to become the Federation of Thai Industries (en.wikipedia.org, corroborated by Wikidata Q4924184 inception statement); FTI's own page dates the Royal Gazette promulgation one day earlier, and both readings are kept rather than reconciled",
      "associationRuleAssociation": "fti",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "THA",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://en.wikipedia.org/wiki/Federation_of_Thai_Industries",
      "associationRuleUrlProvenance": ":wikipedia-corroborated",
      "associationRuleEstablishedDate": "1987-12-29",
      "associationRuleRetrievedAt": "2026-07-17",
      "associationRuleTopic": "[\":governance\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry79",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn#item[3]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn#item[3]",
      "associationRuleId": "fti.legal-personality-act-be-2530",
      "associationRuleTitle": "FTI states that it holds the status of a juristic person whose powers and duties are those laid down in the Federation of Thai Industries Act B.E. 2530 (fti.or.th)",
      "associationRuleAssociation": "fti",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "THA",
      "associationRuleKind": ":statutory-basis",
      "associationRuleUrl": "https://fti.or.th/AboutUs/background",
      "associationRuleUrlProvenance": ":official",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":governance\",\":statute\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry79",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn#item[4]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn#item[4]",
      "associationRuleId": "fti.statutory-objectives-nine",
      "associationRuleTitle": "FTI publishes exactly nine statutory objectives under the FTI Act B.E. 2530, running from representing private industrial operators to performing such other activities as the law prescribes (fti.or.th)",
      "associationRuleAssociation": "fti",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "THA",
      "associationRuleKind": ":statutory-basis",
      "associationRuleUrl": "https://fti.or.th/AboutUs/background",
      "associationRuleUrlProvenance": ":official",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":governance\",\":statute\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry79",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn#item[5]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn#item[5]",
      "associationRuleId": "fti.statutory-certification-power",
      "associationRuleTitle": "The fifth of FTI's nine statutory objectives is to inspect goods and issue certificates of origin or product-quality certificates, which is the statutory root of the certification services it operates (fti.or.th)",
      "associationRuleAssociation": "fti",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "THA",
      "associationRuleKind": ":statutory-basis",
      "associationRuleUrl": "https://fti.or.th/AboutUs/background",
      "associationRuleUrlProvenance": ":official",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":statute\",\":certification\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry79",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn#item[6]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn#item[6]",
      "associationRuleId": "fti.membership-two-classes",
      "associationRuleTitle": "FTI has two classes of member: ordinary members, being juristic-person industrial operators operating under the factory law together with trade associations that promote industry, and associate members, being any natural or juristic person that is neither an industrial factory nor a trade association (fti.or.th)",
      "associationRuleAssociation": "fti",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "THA",
      "associationRuleKind": ":membership-rule",
      "associationRuleUrl": "https://fti.or.th/AboutUs/background",
      "associationRuleUrlProvenance": ":official",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":membership\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry79",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn#item[7]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn#item[7]",
      "associationRuleId": "fti.industry-clubs-48",
      "associationRuleTitle": "FTI organises its members into 48 industry clubs (klum utsahakam) under the federation (fti.or.th)",
      "associationRuleAssociation": "fti",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "THA",
      "associationRuleKind": ":organisational-structure",
      "associationRuleUrl": "https://fti.or.th/AboutUs/industrygroup",
      "associationRuleUrlProvenance": ":official",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":membership\",\":structure\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry79",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn#item[8]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn#item[8]",
      "associationRuleId": "fti.provincial-industrial-councils-76",
      "associationRuleTitle": "FTI reports 76 provincial industrial council memberships, presented across five regional groupings: North, Central, Northeast, East and South (fti.or.th)",
      "associationRuleAssociation": "fti",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "THA",
      "associationRuleKind": ":organisational-structure",
      "associationRuleUrl": "https://fti.or.th/AboutUs/industrialcouncil",
      "associationRuleUrlProvenance": ":official",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":membership\",\":structure\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry79",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn#item[9]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn#item[9]",
      "associationRuleId": "fti.jsccib-tripartite-seat",
      "associationRuleTitle": "FTI describes itself as one of the three private-sector institutions making up the Joint Standing Committee on Commerce, Industry and Banking, through which it carries private-sector industry data and problems to government (fti.or.th)",
      "associationRuleAssociation": "fti",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "THA",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://fti.or.th/AboutUs/background",
      "associationRuleUrlProvenance": ":official",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":governance\",\":trade\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry79",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn#item[10]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn#item[10]",
      "associationRuleId": "fti.bilateral-business-councils-19",
      "associationRuleTitle": "Nineteen bilateral business councils sit under the Joint Standing Committee framework, of which FTI supervises nine together with the Thai-China economic and investment institute and the Thailand-Taiwan economic cooperation committee (fti.or.th)",
      "associationRuleAssociation": "fti",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "THA",
      "associationRuleKind": ":trade-facilitation",
      "associationRuleUrl": "https://fti.or.th/AboutUs/businesscouncil",
      "associationRuleUrlProvenance": ":official",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":trade\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry79",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn#item[11]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn#item[11]",
      "associationRuleId": "fti.certificate-of-origin-service",
      "associationRuleTitle": "FTI operates an online certificate-of-origin service (e-C/O) issuing certificates of origin for goods (fti.or.th)",
      "associationRuleAssociation": "fti",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "THA",
      "associationRuleKind": ":certification-scheme",
      "associationRuleUrl": "https://fti.or.th/Serve/certification",
      "associationRuleUrlProvenance": ":official",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":certification\",\":trade\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry79",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn#item[12]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn#item[12]",
      "associationRuleId": "fti.made-in-thailand-certification",
      "associationRuleTitle": "FTI operates the Made in Thailand (MiT) certification system, under which a company registers, submits products with production evidence, pays the certificate fee and downloads an MiT certificate (mit.fti.or.th)",
      "associationRuleAssociation": "fti",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "THA",
      "associationRuleKind": ":certification-scheme",
      "associationRuleUrl": "https://mit.fti.or.th/",
      "associationRuleUrlProvenance": ":official",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":certification\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry79",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn#item[13]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn#item[13]",
      "associationRuleId": "fti.apec-business-travel-card",
      "associationRuleTitle": "FTI issues the APEC Business Travel Card, which its own service page describes as admitting the holder to the territories of 19 APEC member economies without a visa (fti.or.th)",
      "associationRuleAssociation": "fti",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "THA",
      "associationRuleKind": ":trade-facilitation",
      "associationRuleUrl": "https://fti.or.th/Serve/certification",
      "associationRuleUrlProvenance": ":official",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":trade\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry79",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn#item[14]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn#item[14]",
      "associationRuleId": "fti.boi-production-formula-section-36",
      "associationRuleTitle": "FTI and the Board of Investment jointly run a production-formula review for operators claiming Section 36 BOI benefits (fti.or.th)",
      "associationRuleAssociation": "fti",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "THA",
      "associationRuleKind": ":trade-facilitation",
      "associationRuleUrl": "https://fti.or.th/Serve/certification",
      "associationRuleUrlProvenance": ":official",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":certification\",\":trade\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry79",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn#item[15]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn#item[15]",
      "associationRuleId": "fti.quality-policy-published",
      "associationRuleTitle": "FTI publishes a service quality policy and a table of five numbered quality objectives against which its service delivery is measured (fti.or.th)",
      "associationRuleAssociation": "fti",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "THA",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://fti.or.th/AboutUs/qualitypolicy",
      "associationRuleUrlProvenance": ":official",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":governance\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry79",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn#item[16]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn#item[16]",
      "associationRuleId": "fti.annual-reports-published",
      "associationRuleTitle": "FTI publishes annual reports covering B.E. 2563 to 2568, with downloads offered for the 2565 to 2568 editions (fti.or.th)",
      "associationRuleAssociation": "fti",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "THA",
      "associationRuleKind": ":disclosure-practice",
      "associationRuleUrl": "https://fti.or.th/AboutUs/annualreports",
      "associationRuleUrlProvenance": ":official",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":transparency\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry79",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn#item[17]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn#item[17]",
      "associationRuleId": "fti.departments-four-groups",
      "associationRuleTitle": "FTI's departments and institutes are presented in four numbered groups: member promotion and support; economy, trade, investment and foreign affairs; innovation and development for sustainability; and administration and organisational support, alongside an audit department and the GS1 Thailand institute (fti.or.th)",
      "associationRuleAssociation": "fti",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "THA",
      "associationRuleKind": ":organisational-structure",
      "associationRuleUrl": "https://fti.or.th/AboutUs/DepartmentsUnderFTI",
      "associationRuleUrlProvenance": ":official",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":structure\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry79",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn#item[18]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn#item[18]",
      "associationRuleId": "fti.administration-term-2569-2571",
      "associationRuleTitle": "The administrative structure chart FTI publishes is for the B.E. 2569-2571 term (2026-2028) (fti.or.th)",
      "associationRuleAssociation": "fti",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "THA",
      "associationRuleKind": ":organisational-structure",
      "associationRuleUrl": "https://fti.or.th/AboutUs/structureadministration",
      "associationRuleUrlProvenance": ":official",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":governance\",\":structure\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry79",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn#item[19]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/data/datascript-tx.edn#item[19]",
      "associationRuleId": "fti.head-office-bangkok",
      "associationRuleTitle": "FTI gives its address as the Creative Technology Building, No. 2 Nang Linchi Road, Thung Maha Mek, Sathon, Bangkok 10120, with office hours Monday to Friday 08.00-17.00 (fti.or.th)",
      "associationRuleAssociation": "fti",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "THA",
      "associationRuleKind": ":contact-record",
      "associationRuleUrl": "https://fti.or.th/ContactUs/contactchannel",
      "associationRuleUrlProvenance": ":official",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":contact\"]"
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
            "fti.predecessor-ati-1967-11-13"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "FTI's own background page dates its founding to 13 November B.E. 2510 (1967), originally under the name the Association of Thai Industries (ATI), with 27 founding members (fti.or.th)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "fti"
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
            "THA"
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
            "https://fti.or.th/AboutUs/background"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1967-11-13"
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
            "fti.royal-gazette-act-1987-12-28"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "On 28 December B.E. 2530 (1987) the government promulgated the Federation of Thai Industries Act B.E. 2530 in the Royal Gazette, raising the Association of Thai Industries to become the Federation of Thai Industries under the supervision of the Minister of Industry (fti.or.th)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "fti"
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
            "THA"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "statutory-basis"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://fti.or.th/AboutUs/background"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1987-12-28"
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
            "fti.founding-1987-12-29-upgrade"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "ATI was upgraded on 29 December 1987 to become the Federation of Thai Industries (en.wikipedia.org, corroborated by Wikidata Q4924184 inception statement); FTI's own page dates the Royal Gazette promulgation one day earlier, and both readings are kept rather than reconciled"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "fti"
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
            "THA"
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
            "https://en.wikipedia.org/wiki/Federation_of_Thai_Industries"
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
              "name": "established-date",
              "ns": "association-rule"
            },
            "1987-12-29"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-07-17"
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
            "fti.legal-personality-act-be-2530"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "FTI states that it holds the status of a juristic person whose powers and duties are those laid down in the Federation of Thai Industries Act B.E. 2530 (fti.or.th)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "fti"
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
            "THA"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "statutory-basis"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://fti.or.th/AboutUs/background"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official"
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
            "fti.statutory-objectives-nine"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "FTI publishes exactly nine statutory objectives under the FTI Act B.E. 2530, running from representing private industrial operators to performing such other activities as the law prescribes (fti.or.th)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "fti"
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
            "THA"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "statutory-basis"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://fti.or.th/AboutUs/background"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official"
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
            "fti.statutory-certification-power"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The fifth of FTI's nine statutory objectives is to inspect goods and issue certificates of origin or product-quality certificates, which is the statutory root of the certification services it operates (fti.or.th)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "fti"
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
            "THA"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "statutory-basis"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://fti.or.th/AboutUs/background"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official"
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
                  "name": "statute"
                },
                {
                  "$edn": "kw",
                  "name": "certification"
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
            "fti.membership-two-classes"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "FTI has two classes of member: ordinary members, being juristic-person industrial operators operating under the factory law together with trade associations that promote industry, and associate members, being any natural or juristic person that is neither an industrial factory nor a trade association (fti.or.th)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "fti"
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
            "THA"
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
            "https://fti.or.th/AboutUs/background"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official"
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
            "fti.industry-clubs-48"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "FTI organises its members into 48 industry clubs (klum utsahakam) under the federation (fti.or.th)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "fti"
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
            "THA"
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
            "https://fti.or.th/AboutUs/industrygroup"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official"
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
                },
                {
                  "$edn": "kw",
                  "name": "structure"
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
            "fti.provincial-industrial-councils-76"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "FTI reports 76 provincial industrial council memberships, presented across five regional groupings: North, Central, Northeast, East and South (fti.or.th)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "fti"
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
            "THA"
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
            "https://fti.or.th/AboutUs/industrialcouncil"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official"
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
                },
                {
                  "$edn": "kw",
                  "name": "structure"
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
            "fti.jsccib-tripartite-seat"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "FTI describes itself as one of the three private-sector institutions making up the Joint Standing Committee on Commerce, Industry and Banking, through which it carries private-sector industry data and problems to government (fti.or.th)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "fti"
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
            "THA"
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
            "https://fti.or.th/AboutUs/background"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official"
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
            "fti.bilateral-business-councils-19"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Nineteen bilateral business councils sit under the Joint Standing Committee framework, of which FTI supervises nine together with the Thai-China economic and investment institute and the Thailand-Taiwan economic cooperation committee (fti.or.th)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "fti"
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
            "THA"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "trade-facilitation"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://fti.or.th/AboutUs/businesscouncil"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official"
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
            "fti.certificate-of-origin-service"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "FTI operates an online certificate-of-origin service (e-C/O) issuing certificates of origin for goods (fti.or.th)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "fti"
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
            "THA"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "certification-scheme"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://fti.or.th/Serve/certification"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official"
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
                  "name": "certification"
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
            "fti.made-in-thailand-certification"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "FTI operates the Made in Thailand (MiT) certification system, under which a company registers, submits products with production evidence, pays the certificate fee and downloads an MiT certificate (mit.fti.or.th)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "fti"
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
            "THA"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "certification-scheme"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://mit.fti.or.th/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official"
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
                  "name": "certification"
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
            "fti.apec-business-travel-card"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "FTI issues the APEC Business Travel Card, which its own service page describes as admitting the holder to the territories of 19 APEC member economies without a visa (fti.or.th)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "fti"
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
            "THA"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "trade-facilitation"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://fti.or.th/Serve/certification"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official"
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
            "fti.boi-production-formula-section-36"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "FTI and the Board of Investment jointly run a production-formula review for operators claiming Section 36 BOI benefits (fti.or.th)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "fti"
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
            "THA"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "trade-facilitation"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://fti.or.th/Serve/certification"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official"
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
                  "name": "certification"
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
            "fti.quality-policy-published"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "FTI publishes a service quality policy and a table of five numbered quality objectives against which its service delivery is measured (fti.or.th)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "fti"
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
            "THA"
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
            "https://fti.or.th/AboutUs/qualitypolicy"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official"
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
            "fti.annual-reports-published"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "FTI publishes annual reports covering B.E. 2563 to 2568, with downloads offered for the 2565 to 2568 editions (fti.or.th)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "fti"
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
            "THA"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "disclosure-practice"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://fti.or.th/AboutUs/annualreports"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official"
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
            "fti.departments-four-groups"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "FTI's departments and institutes are presented in four numbered groups: member promotion and support; economy, trade, investment and foreign affairs; innovation and development for sustainability; and administration and organisational support, alongside an audit department and the GS1 Thailand institute (fti.or.th)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "fti"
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
            "THA"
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
            "https://fti.or.th/AboutUs/DepartmentsUnderFTI"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official"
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
                  "name": "structure"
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
            "fti.administration-term-2569-2571"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The administrative structure chart FTI publishes is for the B.E. 2569-2571 term (2026-2028) (fti.or.th)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "fti"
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
            "THA"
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
            "https://fti.or.th/AboutUs/structureadministration"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official"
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
                  "name": "structure"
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
            "fti.head-office-bangkok"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "FTI gives its address as the Creative Technology Building, No. 2 Nang Linchi Road, Thung Maha Mek, Sathon, Bangkok 10120, with office hours Monday to Friday 08.00-17.00 (fti.or.th)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "fti"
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
            "THA"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "contact-record"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://fti.or.th/ContactUs/contactchannel"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official"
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
