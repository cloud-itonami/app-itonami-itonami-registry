// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-sau-fsc/data/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-sau-fsc/data/datascript-tx.edn",
  "sourceSha256": "69942554e7cc6925b4d8af305a953806a3c8fb4b7ff3266d7fd714712173a443",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "DataDatascriptTxEntry77"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":association-rule/association",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "association",
    "osdkProperty": "associationRuleAssociation",
    "occurrences": 14
  },
  {
    "ednKey": ":association-rule/country",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "country",
    "osdkProperty": "associationRuleCountry",
    "occurrences": 14
  },
  {
    "ednKey": ":association-rule/date-precision",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "date-precision",
    "osdkProperty": "associationRuleDatePrecision",
    "occurrences": 2
  },
  {
    "ednKey": ":association-rule/date-unknown-because",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "date-unknown-because",
    "osdkProperty": "associationRuleDateUnknownBecause",
    "occurrences": 12
  },
  {
    "ednKey": ":association-rule/established-date",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "established-date",
    "osdkProperty": "associationRuleEstablishedDate",
    "occurrences": 2
  },
  {
    "ednKey": ":association-rule/id",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "id",
    "osdkProperty": "associationRuleId",
    "occurrences": 14
  },
  {
    "ednKey": ":association-rule/isic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "isic",
    "osdkProperty": "associationRuleIsic",
    "occurrences": 14
  },
  {
    "ednKey": ":association-rule/kind",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "kind",
    "osdkProperty": "associationRuleKind",
    "occurrences": 14
  },
  {
    "ednKey": ":association-rule/retrieved-at",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "retrieved-at",
    "osdkProperty": "associationRuleRetrievedAt",
    "occurrences": 14
  },
  {
    "ednKey": ":association-rule/source-article",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "source-article",
    "osdkProperty": "associationRuleSourceArticle",
    "occurrences": 14
  },
  {
    "ednKey": ":association-rule/source-quote",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "source-quote",
    "osdkProperty": "associationRuleSourceQuote",
    "occurrences": 14
  },
  {
    "ednKey": ":association-rule/title",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "title",
    "osdkProperty": "associationRuleTitle",
    "occurrences": 14
  },
  {
    "ednKey": ":association-rule/topic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "topic",
    "osdkProperty": "associationRuleTopic",
    "occurrences": 14
  },
  {
    "ednKey": ":association-rule/url",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url",
    "osdkProperty": "associationRuleUrl",
    "occurrences": 14
  },
  {
    "ednKey": ":association-rule/url-provenance",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url-provenance",
    "osdkProperty": "associationRuleUrlProvenance",
    "occurrences": 14
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "DataDatascriptTxEntry77",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn#item[0]",
      "associationRuleId": "fsc.founding-royal-decree-r6-1400h",
      "associationRuleTitle": "FSC was formed by Royal Decree R/6 of 30/04/1400 Hijri (March 1980), with its head office in Riyadh",
      "associationRuleAssociation": "fsc",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "SAU",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://web.archive.org/web/20230817034210/https://fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/?lang=en",
      "associationRuleUrlProvenance": ":official-fsc-org-sa-archived",
      "associationRuleSourceArticle": "Federation of Saudi Chambers, 'Establishment of FSC' (fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/), Wayback Machine snapshot of 17 August 2023",
      "associationRuleSourceQuote": "The Council was formed as per the Royal Decree # R/6 dated 30/04/1400 Hijri (March 1980) with its head office in Riyadh.",
      "associationRuleEstablishedDate": "1980-03",
      "associationRuleDatePrecision": ":month",
      "associationRuleRetrievedAt": "2026-09-09",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry77",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn#item[1]",
      "associationRuleId": "fsc.operational-commencement-1401h",
      "associationRuleTitle": "FSC began its actual tasks in 1401 H (1981), once it had formed the General Secretariat as its executive arm",
      "associationRuleAssociation": "fsc",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "SAU",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://web.archive.org/web/20230817034210/https://fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/?lang=en",
      "associationRuleUrlProvenance": ":official-fsc-org-sa-archived",
      "associationRuleSourceArticle": "Federation of Saudi Chambers, 'Establishment of FSC' (fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/), Wayback Machine snapshot of 17 August 2023",
      "associationRuleSourceQuote": "When the Council formed its executive arm, the General Secretariat of the Council, it started its actual tasks as of 1401 H (1981).",
      "associationRuleEstablishedDate": "1981",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-09",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry77",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn#item[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn#item[2]",
      "associationRuleId": "fsc.federation-of-28-saudi-chambers",
      "associationRuleTitle": "FSC is the official federation for the 28 Saudi Chambers",
      "associationRuleAssociation": "fsc",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "SAU",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://web.archive.org/web/20230817034210/https://fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/?lang=en",
      "associationRuleUrlProvenance": ":official-fsc-org-sa-archived",
      "associationRuleSourceArticle": "Federation of Saudi Chambers, 'Establishment of FSC' (fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/), Wayback Machine snapshot of 17 August 2023",
      "associationRuleSourceQuote": "The Federation for Saudi Chambers of Commerce and Industry is the official federation for the 28 Saudi Chambers.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-09",
      "associationRuleTopic": "[\":governance\",\":membership\"]",
      "associationRuleDateUnknownBecause": ":source-states-a-standing-fact-without-a-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry77",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn#item[3]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn#item[3]",
      "associationRuleId": "fsc.board-of-directors-56-members-three-year-tenure",
      "associationRuleTitle": "FSC's Board of Directors is drawn from member Chambers and totals 56 members with a tenure of three years",
      "associationRuleAssociation": "fsc",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "SAU",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://web.archive.org/web/20230817034210/https://fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/?lang=en",
      "associationRuleUrlProvenance": ":official-fsc-org-sa-archived",
      "associationRuleSourceArticle": "Federation of Saudi Chambers, 'Establishment of FSC' (fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/), Wayback Machine snapshot of 17 August 2023",
      "associationRuleSourceQuote": "The Board of Directors is composed of the heads of member Chambers and elected members from the board of directors of each Chamber. This makes the total number of members to 56 with a tenure of three years.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-09",
      "associationRuleTopic": "[\":board\",\":governance\"]",
      "associationRuleDateUnknownBecause": ":source-states-a-standing-fact-without-a-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry77",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn#item[4]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn#item[4]",
      "associationRuleId": "fsc.chairman-not-elected-for-two-successive-terms",
      "associationRuleTitle": "The FSC board elects its Chairman and two Deputies at its first meeting, and the same Chairman may not be elected for two successive terms",
      "associationRuleAssociation": "fsc",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "SAU",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://web.archive.org/web/20230817034210/https://fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/?lang=en",
      "associationRuleUrlProvenance": ":official-fsc-org-sa-archived",
      "associationRuleSourceArticle": "Federation of Saudi Chambers, 'Establishment of FSC' (fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/), Wayback Machine snapshot of 17 August 2023",
      "associationRuleSourceQuote": "In its first meeting the board elects its Chairman and two Deputies. The same Chairman shall not be elected for two successive terms.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-09",
      "associationRuleTopic": "[\":board\",\":governance\"]",
      "associationRuleDateUnknownBecause": ":source-states-a-standing-fact-without-a-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry77",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn#item[5]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn#item[5]",
      "associationRuleId": "fsc.executive-committee-composition-and-terms",
      "associationRuleTitle": "FSC's Executive Committee is the chairman, his two deputies and six chamber chairmen taken in alphabetical order, the six serving one year and the chairman and deputies the full three-year session",
      "associationRuleAssociation": "fsc",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "SAU",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://web.archive.org/web/20230817034210/https://fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/?lang=en",
      "associationRuleUrlProvenance": ":official-fsc-org-sa-archived",
      "associationRuleSourceArticle": "Federation of Saudi Chambers, 'Establishment of FSC' (fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/), Wayback Machine snapshot of 17 August 2023",
      "associationRuleSourceQuote": "It consists of the chairman, his two deputies and six members of the chambers’ chairmen to be selected in the alphabetical order of the chambers. The Committee’s membership duration period is only one year for the six members, but as for the chairman and his deputies, it lasts throughout the council’s session of three years.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-09",
      "associationRuleTopic": "[\":board\",\":governance\"]",
      "associationRuleDateUnknownBecause": ":source-states-a-standing-fact-without-a-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry77",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn#item[6]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn#item[6]",
      "associationRuleId": "fsc.general-secretariat-is-the-executive-arm",
      "associationRuleTitle": "The General Secretariat is FSC's executive arm and is headed by the Secretary General",
      "associationRuleAssociation": "fsc",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "SAU",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://web.archive.org/web/20230817034210/https://fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/?lang=en",
      "associationRuleUrlProvenance": ":official-fsc-org-sa-archived",
      "associationRuleSourceArticle": "Federation of Saudi Chambers, 'Establishment of FSC' (fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/), Wayback Machine snapshot of 17 August 2023",
      "associationRuleSourceQuote": "The General Secretariat of the Council is the executive arm that carries out the tasks and realizes the objectives of the Council. The General Secretariat is also the base of the institutional activities of the Council and is headed by the Secretary General.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-09",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ":source-states-a-standing-fact-without-a-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry77",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn#item[7]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn#item[7]",
      "associationRuleId": "fsc.thirty-two-national-committees",
      "associationRuleTitle": "FSC hosts 32 national committees representing various sectors in the Kingdom",
      "associationRuleAssociation": "fsc",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "SAU",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://web.archive.org/web/20230817034210/https://fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/?lang=en",
      "associationRuleUrlProvenance": ":official-fsc-org-sa-archived",
      "associationRuleSourceArticle": "Federation of Saudi Chambers, 'Establishment of FSC' (fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/), Wayback Machine snapshot of 17 August 2023",
      "associationRuleSourceQuote": "There are 32 national committees representing various sectors in the Kingdom.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-09",
      "associationRuleTopic": "[\":committees\",\":governance\"]",
      "associationRuleDateUnknownBecause": ":source-states-a-standing-fact-without-a-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry77",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn#item[8]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn#item[8]",
      "associationRuleId": "fsc.thirty-one-saudi-foreign-business-councils",
      "associationRuleTitle": "FSC enhances Saudi exports via 31 Saudi-foreign business councils",
      "associationRuleAssociation": "fsc",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "SAU",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://web.archive.org/web/20230817034210/https://fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/?lang=en",
      "associationRuleUrlProvenance": ":official-fsc-org-sa-archived",
      "associationRuleSourceArticle": "Federation of Saudi Chambers, 'Establishment of FSC' (fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/), Wayback Machine snapshot of 17 August 2023",
      "associationRuleSourceQuote": "In addition to fostering the Kingdom’s relations with its trade partners, worldwide, and enhancing Saudi exports via 31 Saudi-foreign business councils at FSC.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-09",
      "associationRuleTopic": "[\":international\"]",
      "associationRuleDateUnknownBecause": ":source-states-a-standing-fact-without-a-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry77",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn#item[9]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn#item[9]",
      "associationRuleId": "fsc.chambers-formed-by-decision-of-the-minister",
      "associationRuleTitle": "Saudi Chambers of Commerce and Industry are formed by a decision from the Minister of Commerce and Investment and are non-profit organizations",
      "associationRuleAssociation": "fsc",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "SAU",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://web.archive.org/web/20230924134251/https://fsc.org.sa/about-fsc/chambers-of-commerce/csc-chambers-relationship/?lang=en",
      "associationRuleUrlProvenance": ":official-fsc-org-sa-archived",
      "associationRuleSourceArticle": "Federation of Saudi Chambers, 'FSC and Saudi Chambers of Commerce Relationship' (fsc.org.sa/about-fsc/chambers-of-commerce/csc-chambers-relationship/), Wayback Machine snapshot of 24 September 2023",
      "associationRuleSourceQuote": "Chambers of Commerce and Industry are formed by a decision from the Minister of Commerce and Investment. They are non-profit organizations that represent the interests of the business community within their jurisdiction, and covey their concerns to relevant bodies.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-09",
      "associationRuleTopic": "[\":governance\",\":membership\"]",
      "associationRuleDateUnknownBecause": ":source-states-a-standing-fact-without-a-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry77",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn#item[10]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn#item[10]",
      "associationRuleId": "fsc.chambers-have-legal-personality",
      "associationRuleTitle": "Saudi Chambers of Commerce have their own legal personality and are represented by their board of directors before the judiciary",
      "associationRuleAssociation": "fsc",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "SAU",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://web.archive.org/web/20230924134251/https://fsc.org.sa/about-fsc/chambers-of-commerce/csc-chambers-relationship/?lang=en",
      "associationRuleUrlProvenance": ":official-fsc-org-sa-archived",
      "associationRuleSourceArticle": "Federation of Saudi Chambers, 'FSC and Saudi Chambers of Commerce Relationship' (fsc.org.sa/about-fsc/chambers-of-commerce/csc-chambers-relationship/), Wayback Machine snapshot of 24 September 2023",
      "associationRuleSourceQuote": "Chambers of Commerce shall have their legal personality, and be represented by their board of directors before the judiciary and others.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-09",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ":source-states-a-standing-fact-without-a-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry77",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn#item[11]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn#item[11]",
      "associationRuleId": "fsc.umbrella-and-only-legitimate-representative",
      "associationRuleTitle": "FSC describes itself as the umbrella and only legitimate representative of the Saudi business community in all its groups, sectors and regions",
      "associationRuleAssociation": "fsc",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "SAU",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://web.archive.org/web/20230924134251/https://fsc.org.sa/about-fsc/chambers-of-commerce/csc-chambers-relationship/?lang=en",
      "associationRuleUrlProvenance": ":official-fsc-org-sa-archived",
      "associationRuleSourceArticle": "Federation of Saudi Chambers, 'FSC and Saudi Chambers of Commerce Relationship' (fsc.org.sa/about-fsc/chambers-of-commerce/csc-chambers-relationship/), Wayback Machine snapshot of 24 September 2023",
      "associationRuleSourceQuote": "The Federation of Saudi Chambers is the umbrella and only legitimate representative of the Saudi business community in all its various groups, sectors and regions",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-09",
      "associationRuleTopic": "[\":governance\",\":membership\"]",
      "associationRuleDateUnknownBecause": ":source-states-a-standing-fact-without-a-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry77",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn#item[12]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn#item[12]",
      "associationRuleId": "fsc.role-in-drafting-regulations-shura-and-bureau-of-experts",
      "associationRuleTitle": "FSC participates in drafting regulations and decisions governing the Saudi business community through its membership in various committees, the Shura Council, and the Bureau of Experts",
      "associationRuleAssociation": "fsc",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "SAU",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://web.archive.org/web/20230924134251/https://fsc.org.sa/about-fsc/chambers-of-commerce/csc-chambers-relationship/?lang=en",
      "associationRuleUrlProvenance": ":official-fsc-org-sa-archived",
      "associationRuleSourceArticle": "Federation of Saudi Chambers, 'FSC and Saudi Chambers of Commerce Relationship' (fsc.org.sa/about-fsc/chambers-of-commerce/csc-chambers-relationship/), Wayback Machine snapshot of 24 September 2023",
      "associationRuleSourceQuote": "The Federation of Saudi Chambers has the primary role in participating in the drafting of regulations and decisions governing and serving the Saudi business community through its membership in various committees, the Shura Council, and the Bureau of Experts.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-09",
      "associationRuleTopic": "[\":governance\",\":public-policy\"]",
      "associationRuleDateUnknownBecause": ":source-states-a-standing-fact-without-a-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry77",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn#item[13]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/data/datascript-tx.edn#item[13]",
      "associationRuleId": "fsc.vision-realization-office-board-decision-m90-3",
      "associationRuleTitle": "FSC's board of directors formed the Vision Realization Office (VRO) under the General Secretariat by decision No. M/90/3 dated 23/3/1438H",
      "associationRuleAssociation": "fsc",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "SAU",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://web.archive.org/web/20230924144234/https://fsc.org.sa/about-fsc/introduction-about-csc/vision-2030/?lang=en",
      "associationRuleUrlProvenance": ":official-fsc-org-sa-archived",
      "associationRuleSourceArticle": "Federation of Saudi Chambers, 'Vision 2030 -- Vision Realization Office (VRO)' (fsc.org.sa/about-fsc/introduction-about-csc/vision-2030/), Wayback Machine snapshot of 24 September 2023",
      "associationRuleSourceQuote": "the Council of Saudi Chambers’ board of directors issued decision No. M/90/3 dated 23/3/1438H to form the Vision Realization Office (VRO) under its General Secretariat.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-09",
      "associationRuleTopic": "[\":governance\",\":vision-2030\"]",
      "associationRuleDateUnknownBecause": ":source-dates-the-decision-in-hijri-only"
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
            "fsc.founding-royal-decree-r6-1400h"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "FSC was formed by Royal Decree R/6 of 30/04/1400 Hijri (March 1980), with its head office in Riyadh"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "fsc"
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
            "SAU"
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
            "https://web.archive.org/web/20230817034210/https://fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/?lang=en"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-fsc-org-sa-archived"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Federation of Saudi Chambers, 'Establishment of FSC' (fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/), Wayback Machine snapshot of 17 August 2023"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "The Council was formed as per the Royal Decree # R/6 dated 30/04/1400 Hijri (March 1980) with its head office in Riyadh."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1980-03"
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
            "2026-09-09"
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
            "fsc.operational-commencement-1401h"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "FSC began its actual tasks in 1401 H (1981), once it had formed the General Secretariat as its executive arm"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "fsc"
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
            "SAU"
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
            "https://web.archive.org/web/20230817034210/https://fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/?lang=en"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-fsc-org-sa-archived"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Federation of Saudi Chambers, 'Establishment of FSC' (fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/), Wayback Machine snapshot of 17 August 2023"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "When the Council formed its executive arm, the General Secretariat of the Council, it started its actual tasks as of 1401 H (1981)."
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
            "2026-09-09"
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
            "fsc.federation-of-28-saudi-chambers"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "FSC is the official federation for the 28 Saudi Chambers"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "fsc"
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
            "SAU"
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
            "https://web.archive.org/web/20230817034210/https://fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/?lang=en"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-fsc-org-sa-archived"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Federation of Saudi Chambers, 'Establishment of FSC' (fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/), Wayback Machine snapshot of 17 August 2023"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "The Federation for Saudi Chambers of Commerce and Industry is the official federation for the 28 Saudi Chambers."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "source-states-a-standing-fact-without-a-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-09"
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
            "fsc.board-of-directors-56-members-three-year-tenure"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "FSC's Board of Directors is drawn from member Chambers and totals 56 members with a tenure of three years"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "fsc"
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
            "SAU"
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
            "https://web.archive.org/web/20230817034210/https://fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/?lang=en"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-fsc-org-sa-archived"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Federation of Saudi Chambers, 'Establishment of FSC' (fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/), Wayback Machine snapshot of 17 August 2023"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "The Board of Directors is composed of the heads of member Chambers and elected members from the board of directors of each Chamber. This makes the total number of members to 56 with a tenure of three years."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "source-states-a-standing-fact-without-a-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-09"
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
                  "name": "board"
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
            "fsc.chairman-not-elected-for-two-successive-terms"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The FSC board elects its Chairman and two Deputies at its first meeting, and the same Chairman may not be elected for two successive terms"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "fsc"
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
            "SAU"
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
            "https://web.archive.org/web/20230817034210/https://fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/?lang=en"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-fsc-org-sa-archived"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Federation of Saudi Chambers, 'Establishment of FSC' (fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/), Wayback Machine snapshot of 17 August 2023"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "In its first meeting the board elects its Chairman and two Deputies. The same Chairman shall not be elected for two successive terms."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "source-states-a-standing-fact-without-a-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-09"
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
                  "name": "board"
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
            "fsc.executive-committee-composition-and-terms"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "FSC's Executive Committee is the chairman, his two deputies and six chamber chairmen taken in alphabetical order, the six serving one year and the chairman and deputies the full three-year session"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "fsc"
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
            "SAU"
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
            "https://web.archive.org/web/20230817034210/https://fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/?lang=en"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-fsc-org-sa-archived"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Federation of Saudi Chambers, 'Establishment of FSC' (fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/), Wayback Machine snapshot of 17 August 2023"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "It consists of the chairman, his two deputies and six members of the chambers’ chairmen to be selected in the alphabetical order of the chambers. The Committee’s membership duration period is only one year for the six members, but as for the chairman and his deputies, it lasts throughout the council’s session of three years."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "source-states-a-standing-fact-without-a-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-09"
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
                  "name": "board"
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
            "fsc.general-secretariat-is-the-executive-arm"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The General Secretariat is FSC's executive arm and is headed by the Secretary General"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "fsc"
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
            "SAU"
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
            "https://web.archive.org/web/20230817034210/https://fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/?lang=en"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-fsc-org-sa-archived"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Federation of Saudi Chambers, 'Establishment of FSC' (fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/), Wayback Machine snapshot of 17 August 2023"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "The General Secretariat of the Council is the executive arm that carries out the tasks and realizes the objectives of the Council. The General Secretariat is also the base of the institutional activities of the Council and is headed by the Secretary General."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "source-states-a-standing-fact-without-a-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-09"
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
            "fsc.thirty-two-national-committees"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "FSC hosts 32 national committees representing various sectors in the Kingdom"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "fsc"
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
            "SAU"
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
            "https://web.archive.org/web/20230817034210/https://fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/?lang=en"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-fsc-org-sa-archived"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Federation of Saudi Chambers, 'Establishment of FSC' (fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/), Wayback Machine snapshot of 17 August 2023"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "There are 32 national committees representing various sectors in the Kingdom."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "source-states-a-standing-fact-without-a-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-09"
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
                  "name": "committees"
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
            "fsc.thirty-one-saudi-foreign-business-councils"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "FSC enhances Saudi exports via 31 Saudi-foreign business councils"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "fsc"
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
            "SAU"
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
            "https://web.archive.org/web/20230817034210/https://fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/?lang=en"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-fsc-org-sa-archived"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Federation of Saudi Chambers, 'Establishment of FSC' (fsc.org.sa/about-fsc/introduction-about-csc/establ-of-csc/), Wayback Machine snapshot of 17 August 2023"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "In addition to fostering the Kingdom’s relations with its trade partners, worldwide, and enhancing Saudi exports via 31 Saudi-foreign business councils at FSC."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "source-states-a-standing-fact-without-a-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-09"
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
            "fsc.chambers-formed-by-decision-of-the-minister"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Saudi Chambers of Commerce and Industry are formed by a decision from the Minister of Commerce and Investment and are non-profit organizations"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "fsc"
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
            "SAU"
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
            "https://web.archive.org/web/20230924134251/https://fsc.org.sa/about-fsc/chambers-of-commerce/csc-chambers-relationship/?lang=en"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-fsc-org-sa-archived"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Federation of Saudi Chambers, 'FSC and Saudi Chambers of Commerce Relationship' (fsc.org.sa/about-fsc/chambers-of-commerce/csc-chambers-relationship/), Wayback Machine snapshot of 24 September 2023"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Chambers of Commerce and Industry are formed by a decision from the Minister of Commerce and Investment. They are non-profit organizations that represent the interests of the business community within their jurisdiction, and covey their concerns to relevant bodies."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "source-states-a-standing-fact-without-a-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-09"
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
            "fsc.chambers-have-legal-personality"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Saudi Chambers of Commerce have their own legal personality and are represented by their board of directors before the judiciary"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "fsc"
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
            "SAU"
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
            "https://web.archive.org/web/20230924134251/https://fsc.org.sa/about-fsc/chambers-of-commerce/csc-chambers-relationship/?lang=en"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-fsc-org-sa-archived"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Federation of Saudi Chambers, 'FSC and Saudi Chambers of Commerce Relationship' (fsc.org.sa/about-fsc/chambers-of-commerce/csc-chambers-relationship/), Wayback Machine snapshot of 24 September 2023"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Chambers of Commerce shall have their legal personality, and be represented by their board of directors before the judiciary and others."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "source-states-a-standing-fact-without-a-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-09"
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
            "fsc.umbrella-and-only-legitimate-representative"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "FSC describes itself as the umbrella and only legitimate representative of the Saudi business community in all its groups, sectors and regions"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "fsc"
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
            "SAU"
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
            "https://web.archive.org/web/20230924134251/https://fsc.org.sa/about-fsc/chambers-of-commerce/csc-chambers-relationship/?lang=en"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-fsc-org-sa-archived"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Federation of Saudi Chambers, 'FSC and Saudi Chambers of Commerce Relationship' (fsc.org.sa/about-fsc/chambers-of-commerce/csc-chambers-relationship/), Wayback Machine snapshot of 24 September 2023"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "The Federation of Saudi Chambers is the umbrella and only legitimate representative of the Saudi business community in all its various groups, sectors and regions"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "source-states-a-standing-fact-without-a-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-09"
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
            "fsc.role-in-drafting-regulations-shura-and-bureau-of-experts"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "FSC participates in drafting regulations and decisions governing the Saudi business community through its membership in various committees, the Shura Council, and the Bureau of Experts"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "fsc"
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
            "SAU"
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
            "https://web.archive.org/web/20230924134251/https://fsc.org.sa/about-fsc/chambers-of-commerce/csc-chambers-relationship/?lang=en"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-fsc-org-sa-archived"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Federation of Saudi Chambers, 'FSC and Saudi Chambers of Commerce Relationship' (fsc.org.sa/about-fsc/chambers-of-commerce/csc-chambers-relationship/), Wayback Machine snapshot of 24 September 2023"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "The Federation of Saudi Chambers has the primary role in participating in the drafting of regulations and decisions governing and serving the Saudi business community through its membership in various committees, the Shura Council, and the Bureau of Experts."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "source-states-a-standing-fact-without-a-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-09"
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
                  "name": "public-policy"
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
            "fsc.vision-realization-office-board-decision-m90-3"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "FSC's board of directors formed the Vision Realization Office (VRO) under the General Secretariat by decision No. M/90/3 dated 23/3/1438H"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "fsc"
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
            "SAU"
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
            "https://web.archive.org/web/20230924144234/https://fsc.org.sa/about-fsc/introduction-about-csc/vision-2030/?lang=en"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-fsc-org-sa-archived"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Federation of Saudi Chambers, 'Vision 2030 -- Vision Realization Office (VRO)' (fsc.org.sa/about-fsc/introduction-about-csc/vision-2030/), Wayback Machine snapshot of 24 September 2023"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "the Council of Saudi Chambers’ board of directors issued decision No. M/90/3 dated 23/3/1438H to form the Vision Realization Office (VRO) under its General Secretariat."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "source-dates-the-decision-in-hijri-only"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-09"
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
                  "name": "vision-2030"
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
