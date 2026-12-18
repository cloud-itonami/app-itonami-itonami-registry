// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-dnk-di/data/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-dnk-di/data/datascript-tx.edn",
  "sourceSha256": "e9fe294a48d29d8a8f265b6ae92827e4e7c4f0b09688c31e9503e21c4833f52a",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "DataDatascriptTxEntry56"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":association-rule/association",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "association",
    "osdkProperty": "associationRuleAssociation",
    "occurrences": 19
  },
  {
    "ednKey": ":association-rule/country",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "country",
    "osdkProperty": "associationRuleCountry",
    "occurrences": 19
  },
  {
    "ednKey": ":association-rule/established-date",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "established-date",
    "osdkProperty": "associationRuleEstablishedDate",
    "occurrences": 14
  },
  {
    "ednKey": ":association-rule/id",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "id",
    "osdkProperty": "associationRuleId",
    "occurrences": 19
  },
  {
    "ednKey": ":association-rule/isic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "isic",
    "osdkProperty": "associationRuleIsic",
    "occurrences": 19
  },
  {
    "ednKey": ":association-rule/kind",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "kind",
    "osdkProperty": "associationRuleKind",
    "occurrences": 19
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
    "occurrences": 19
  },
  {
    "ednKey": ":association-rule/title",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "title",
    "osdkProperty": "associationRuleTitle",
    "occurrences": 19
  },
  {
    "ednKey": ":association-rule/topic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "topic",
    "osdkProperty": "associationRuleTopic",
    "occurrences": 19
  },
  {
    "ednKey": ":association-rule/url",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url",
    "osdkProperty": "associationRuleUrl",
    "occurrences": 19
  },
  {
    "ednKey": ":association-rule/url-provenance",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url-provenance",
    "osdkProperty": "associationRuleUrlProvenance",
    "occurrences": 19
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "DataDatascriptTxEntry56",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn#item[0]",
      "associationRuleId": "di.predecessor-1885-copenhagen-iron-industry",
      "associationRuleTitle": "The first employer association in Denmark was established in 1885 by companies within the iron industry in Copenhagen (Wikipedia) -- DI's earliest predecessor lineage",
      "associationRuleAssociation": "di",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "DNK",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://en.wikipedia.org/wiki/Confederation_of_Danish_Industry",
      "associationRuleUrlProvenance": ":wikipedia-corroborated",
      "associationRuleEstablishedDate": "1885",
      "associationRuleRetrievedAt": "2026-07-17",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry56",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn#item[1]",
      "associationRuleId": "di.founding-1992-merger",
      "associationRuleTitle": "Dansk Industri (DI) formed in 1992 via merger of Industriens Arbejdsgivere and Industrirådet (Wikipedia, corroborated by Wikidata Q3374832 inception statement)",
      "associationRuleAssociation": "di",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "DNK",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://en.wikipedia.org/wiki/Confederation_of_Danish_Industry",
      "associationRuleUrlProvenance": ":wikipedia-corroborated",
      "associationRuleEstablishedDate": "1992",
      "associationRuleRetrievedAt": "2026-07-17",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry56",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn#item[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn#item[2]",
      "associationRuleId": "di.statutes-in-force-2025-09-30",
      "associationRuleTitle": "DI's articles of association in force are Vedtægter for DI pr. 30. september 2025; their own § 32 reads 'Disse vedtægter træder i kraft ved vedtagelsen den 30. september 2025'",
      "associationRuleAssociation": "di",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "DNK",
      "associationRuleKind": ":constitutive-instrument",
      "associationRuleUrl": "https://www.danskindustri.dk/vi-radgiver-dig/di-dokumenter-for-virksomhed/publikationer/dis-vedtagter/",
      "associationRuleUrlProvenance": ":official-danskindustri-dk",
      "associationRuleEstablishedDate": "2025-09-30",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\",\":constitution\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry56",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn#item[3]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn#item[3]",
      "associationRuleId": "di.name-and-domicile-statute-1",
      "associationRuleTitle": "§ 1 stk. 1-2: the organisation's name is 'DI', with 'Dansk Industri' and 'Danske Industrier' also usable; its domicile is Københavns Kommune; it is a sammenslutning (association) of enterprises in Denmark",
      "associationRuleAssociation": "di",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "DNK",
      "associationRuleKind": ":constitutive-instrument",
      "associationRuleUrl": "https://www.danskindustri.dk/vi-radgiver-dig/di-dokumenter-for-virksomhed/publikationer/dis-vedtagter/",
      "associationRuleUrlProvenance": ":official-danskindustri-dk",
      "associationRuleEstablishedDate": "2025-09-30",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\",\":constitution\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry56",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn#item[4]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn#item[4]",
      "associationRuleId": "di.purpose-statute-2",
      "associationRuleTitle": "§ 2 stk. 1 states five statutory objects: to act for Danish business interests; to strengthen its competitiveness and reputation; to secure the freest possible conditions for management, production and sales; to work for good relations between company managements and employees; and to give DIO members financial support during industrial disputes",
      "associationRuleAssociation": "di",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "DNK",
      "associationRuleKind": ":constitutive-instrument",
      "associationRuleUrl": "https://www.danskindustri.dk/vi-radgiver-dig/di-dokumenter-for-virksomhed/publikationer/dis-vedtagter/",
      "associationRuleUrlProvenance": ":official-danskindustri-dk",
      "associationRuleEstablishedDate": "2025-09-30",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\",\":constitution\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry56",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn#item[5]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn#item[5]",
      "associationRuleId": "di.da-obligations-statute-2-4",
      "associationRuleTitle": "§ 2 stk. 4: by agreement with the DIOs, DI performs the tasks and assumes the obligations that follow from the DIOs' membership of DA (Dansk Arbejdsgiverforening) -- DI's own statutes place it beneath the DA layer for those duties",
      "associationRuleAssociation": "di",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "DNK",
      "associationRuleKind": ":constitutive-instrument",
      "associationRuleUrl": "https://www.danskindustri.dk/vi-radgiver-dig/di-dokumenter-for-virksomhed/publikationer/dis-vedtagter/",
      "associationRuleUrlProvenance": ":official-danskindustri-dk",
      "associationRuleEstablishedDate": "2025-09-30",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\",\":constitution\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry56",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn#item[6]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn#item[6]",
      "associationRuleId": "di.conflict-support-statute-7",
      "associationRuleTitle": "§ 7: DI pays konfliktunderstøttelse to DIO members under a regulativ approved by the forretningsudvalg, for lawfully notified conflicts and for conflicts in breach of collective agreement alike; it is measured against the company's subscription-liable payroll and may not exceed the loss actually suffered",
      "associationRuleAssociation": "di",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "DNK",
      "associationRuleKind": ":constitutive-instrument",
      "associationRuleUrl": "https://www.danskindustri.dk/vi-radgiver-dig/di-dokumenter-for-virksomhed/publikationer/dis-vedtagter/",
      "associationRuleUrlProvenance": ":official-danskindustri-dk",
      "associationRuleEstablishedDate": "2025-09-30",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\",\":constitution\",\":labor\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry56",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn#item[7]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn#item[7]",
      "associationRuleId": "di.general-assembly-statute-18",
      "associationRuleTitle": "§ 18: the generalforsamling holds the highest authority in all DI matters and its lawful decisions bind every member; member companies appoint 300 delegates, apportioned by the proportionate weight of their subscription to DI in the calendar year before the ordinary annual general assembly",
      "associationRuleAssociation": "di",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "DNK",
      "associationRuleKind": ":constitutive-instrument",
      "associationRuleUrl": "https://www.danskindustri.dk/vi-radgiver-dig/di-dokumenter-for-virksomhed/publikationer/dis-vedtagter/",
      "associationRuleUrlProvenance": ":official-danskindustri-dk",
      "associationRuleEstablishedDate": "2025-09-30",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\",\":constitution\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry56",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn#item[8]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn#item[8]",
      "associationRuleId": "di.main-board-statute-19",
      "associationRuleTitle": "§ 19: the hovedbestyrelse sets the political guidelines for DI's work and, for DIO members, holds the competence to decide on lockout and other collective industrial action; it adopts DI's budget and must have the audited annual report before it by the end of April",
      "associationRuleAssociation": "di",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "DNK",
      "associationRuleKind": ":constitutive-instrument",
      "associationRuleUrl": "https://www.danskindustri.dk/vi-radgiver-dig/di-dokumenter-for-virksomhed/publikationer/dis-vedtagter/",
      "associationRuleUrlProvenance": ":official-danskindustri-dk",
      "associationRuleEstablishedDate": "2025-09-30",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\",\":constitution\",\":labor\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry56",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn#item[9]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn#item[9]",
      "associationRuleId": "di.regional-associations-statute-12",
      "associationRuleTitle": "§ 12: the forretningsudvalg may establish regionalforeninger to gather member companies within regional areas; they run on standard statutes it has approved, must state that they respect political guidelines set by DI's governing bodies, and levy no separate subscription",
      "associationRuleAssociation": "di",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "DNK",
      "associationRuleKind": ":constitutive-instrument",
      "associationRuleUrl": "https://www.danskindustri.dk/vi-radgiver-dig/di-dokumenter-for-virksomhed/publikationer/dis-vedtagter/",
      "associationRuleUrlProvenance": ":official-danskindustri-dk",
      "associationRuleEstablishedDate": "2025-09-30",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\",\":constitution\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry56",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn#item[10]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn#item[10]",
      "associationRuleId": "di.sector-communities-statute-13",
      "associationRuleTitle": "§ 13: the hovedbestyrelse, on the forretningsudvalg's recommendation, may establish tværgående branchefællesskaber for member companies with shared interests, likewise on approved standard statutes that bind them to DI's political guidelines",
      "associationRuleAssociation": "di",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "DNK",
      "associationRuleKind": ":constitutive-instrument",
      "associationRuleUrl": "https://www.danskindustri.dk/vi-radgiver-dig/di-dokumenter-for-virksomhed/publikationer/dis-vedtagter/",
      "associationRuleUrlProvenance": ":official-danskindustri-dk",
      "associationRuleEstablishedDate": "2025-09-30",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\",\":constitution\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry56",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn#item[11]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn#item[11]",
      "associationRuleId": "di.membership-scale-2026",
      "associationRuleTitle": "DI's own English profile: more than 20,000 member companies employing approximately 650,000 people, with around 1,200 DI staff, most in Copenhagen and the rest in offices in Brussels, Mumbai, Chennai, New York, Shanghai, Berlin, Nairobi, Seoul and Ho Chi Minh, plus partner offices in Australia, Brazil and Mexico",
      "associationRuleAssociation": "di",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "DNK",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.danskindustri.dk/english/about-di/who-are-we/",
      "associationRuleUrlProvenance": ":official-danskindustri-dk",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":membership\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry56",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn#item[12]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn#item[12]",
      "associationRuleId": "di.sector-federations-twelve",
      "associationRuleTitle": "DI's own English organization page lists twelve sector federations a member may join -- DI Danish Commerce, DI Danish Service Industries, Danish Food and Drink Federation, DI Digital, DI Danish Energy Industries, DI Danish Transport Federation, DI Danish Professional Service Firms, DI Danish Construction, DI Danish Manufacturers, DI Life Science, DI Tourism Culture & Experiences and DI Biosolutions -- alongside 100 employers' associations linked to DI",
      "associationRuleAssociation": "di",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "DNK",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.danskindustri.dk/english/about-di/organization/",
      "associationRuleUrlProvenance": ":official-danskindustri-dk",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\",\":membership\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry56",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn#item[13]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn#item[13]",
      "associationRuleId": "di.self-published-identifiers",
      "associationRuleTitle": "DI publishes its own registry identifiers in the site footer: CVR-nr. 16077593 and Transparency-nr. 5749958415-41, at H. C. Andersens Boulevard 18, 1553 København V -- the two numbers that make the entries below checkable against registers DI does not control",
      "associationRuleAssociation": "di",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "DNK",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.danskindustri.dk/om-di/hvad-er-di/",
      "associationRuleUrlProvenance": ":official-danskindustri-dk",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":identifier\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry56",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn#item[14]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn#item[14]",
      "associationRuleId": "di.eu-transparency-register-2008",
      "associationRuleTitle": "The EU Transparency Register's own record for 'Confederation of Danish Industry', REG number 5749958415-41: registered 23/09/2008, status Activated, category 'Trade and business associations', last registrant update 24/08/2026 with the next annual update due 20/02/2027",
      "associationRuleAssociation": "di",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "DNK",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://ec.europa.eu/transparencyregister/public/PUBLIC/ORGANISATION/5749958415-41",
      "associationRuleUrlProvenance": ":official-eu-transparency-register",
      "associationRuleEstablishedDate": "2008-09-23",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\",\":identifier\"]",
      "associationRuleLastRevisedDate": "2026-08-24"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry56",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn#item[15]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn#item[15]",
      "associationRuleId": "di.eu-relations-office-brussels",
      "associationRuleTitle": "In its Transparency Register declaration DI gives its head office as H.C. Andersen Boulevard 18, 1553 Copenhagen V and a separate office in charge of EU relations at Avenue de Cortenbergh 168, 1000 Brussels, declaring representation at European, global, national and regional/local level",
      "associationRuleAssociation": "di",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "DNK",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://ec.europa.eu/transparencyregister/public/PUBLIC/ORGANISATION/5749958415-41",
      "associationRuleUrlProvenance": ":official-eu-transparency-register",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry56",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn#item[16]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn#item[16]",
      "associationRuleId": "di.eu-declared-affiliations",
      "associationRuleTitle": "DI's Transparency Register declaration lists its own memberships of other bodies, among them BUSINESSEUROPE, The Confederation of Danish Employers (DA), CEEMET, ICC, BIAC (Business at OECD), DIGITALEUROPE, CEFIC, CECIMO and FoodDrinkEurope -- DI's federation upward, in DI's own words",
      "associationRuleAssociation": "di",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "DNK",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://ec.europa.eu/transparencyregister/public/PUBLIC/ORGANISATION/5749958415-41",
      "associationRuleUrlProvenance": ":official-eu-transparency-register",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":membership\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry56",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn#item[17]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn#item[17]",
      "associationRuleId": "di.eu-declared-annual-cost-2025",
      "associationRuleTitle": "For the closed financial year 01/2025-12/2025 DI declares annual costs of EUR 2,250,000-2,499,999 for activities covered by the Transparency Register, no EU grants and no intermediaries, with 10.9 full-time equivalents engaged",
      "associationRuleAssociation": "di",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "DNK",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://ec.europa.eu/transparencyregister/public/PUBLIC/ORGANISATION/5749958415-41",
      "associationRuleUrlProvenance": ":official-eu-transparency-register",
      "associationRuleEstablishedDate": "2025-12-31",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":finance\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry56",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn#item[18]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/data/datascript-tx.edn#item[18]",
      "associationRuleId": "di.lei-registration-lapsed",
      "associationRuleTitle": "GLEIF holds LEI 5493005AKRE38Z596314 for 'DI' in DK, FULLY_CORROBORATED and validated as 16077593 at RA000170 (the Danish CVR) -- the entity is ACTIVE but the LEI registration status is LAPSED, initially registered 2021-03-11, next renewal due 2022-01-25 and last updated 2023-10-19",
      "associationRuleAssociation": "di",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "DNK",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://api.gleif.org/api/v1/lei-records/5493005AKRE38Z596314",
      "associationRuleUrlProvenance": ":official-gleif",
      "associationRuleEstablishedDate": "2021-03-11",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":identifier\"]",
      "associationRuleLastRevisedDate": "2023-10-19"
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
            "di.predecessor-1885-copenhagen-iron-industry"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The first employer association in Denmark was established in 1885 by companies within the iron industry in Copenhagen (Wikipedia) -- DI's earliest predecessor lineage"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "di"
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
            "DNK"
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
            "https://en.wikipedia.org/wiki/Confederation_of_Danish_Industry"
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
            "1885"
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
            "di.founding-1992-merger"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Dansk Industri (DI) formed in 1992 via merger of Industriens Arbejdsgivere and Industrirådet (Wikipedia, corroborated by Wikidata Q3374832 inception statement)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "di"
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
            "DNK"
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
            "https://en.wikipedia.org/wiki/Confederation_of_Danish_Industry"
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
            "1992"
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
            "di.statutes-in-force-2025-09-30"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "DI's articles of association in force are Vedtægter for DI pr. 30. september 2025; their own § 32 reads 'Disse vedtægter træder i kraft ved vedtagelsen den 30. september 2025'"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "di"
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
            "DNK"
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
            "https://www.danskindustri.dk/vi-radgiver-dig/di-dokumenter-for-virksomhed/publikationer/dis-vedtagter/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-danskindustri-dk"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2025-09-30"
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
            "di.name-and-domicile-statute-1"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "§ 1 stk. 1-2: the organisation's name is 'DI', with 'Dansk Industri' and 'Danske Industrier' also usable; its domicile is Københavns Kommune; it is a sammenslutning (association) of enterprises in Denmark"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "di"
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
            "DNK"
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
            "https://www.danskindustri.dk/vi-radgiver-dig/di-dokumenter-for-virksomhed/publikationer/dis-vedtagter/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-danskindustri-dk"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2025-09-30"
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
            "di.purpose-statute-2"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "§ 2 stk. 1 states five statutory objects: to act for Danish business interests; to strengthen its competitiveness and reputation; to secure the freest possible conditions for management, production and sales; to work for good relations between company managements and employees; and to give DIO members financial support during industrial disputes"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "di"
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
            "DNK"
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
            "https://www.danskindustri.dk/vi-radgiver-dig/di-dokumenter-for-virksomhed/publikationer/dis-vedtagter/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-danskindustri-dk"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2025-09-30"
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
            "di.da-obligations-statute-2-4"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "§ 2 stk. 4: by agreement with the DIOs, DI performs the tasks and assumes the obligations that follow from the DIOs' membership of DA (Dansk Arbejdsgiverforening) -- DI's own statutes place it beneath the DA layer for those duties"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "di"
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
            "DNK"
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
            "https://www.danskindustri.dk/vi-radgiver-dig/di-dokumenter-for-virksomhed/publikationer/dis-vedtagter/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-danskindustri-dk"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2025-09-30"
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
            "di.conflict-support-statute-7"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "§ 7: DI pays konfliktunderstøttelse to DIO members under a regulativ approved by the forretningsudvalg, for lawfully notified conflicts and for conflicts in breach of collective agreement alike; it is measured against the company's subscription-liable payroll and may not exceed the loss actually suffered"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "di"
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
            "DNK"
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
            "https://www.danskindustri.dk/vi-radgiver-dig/di-dokumenter-for-virksomhed/publikationer/dis-vedtagter/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-danskindustri-dk"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2025-09-30"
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
                  "name": "constitution"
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
            "di.general-assembly-statute-18"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "§ 18: the generalforsamling holds the highest authority in all DI matters and its lawful decisions bind every member; member companies appoint 300 delegates, apportioned by the proportionate weight of their subscription to DI in the calendar year before the ordinary annual general assembly"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "di"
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
            "DNK"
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
            "https://www.danskindustri.dk/vi-radgiver-dig/di-dokumenter-for-virksomhed/publikationer/dis-vedtagter/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-danskindustri-dk"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2025-09-30"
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
            "di.main-board-statute-19"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "§ 19: the hovedbestyrelse sets the political guidelines for DI's work and, for DIO members, holds the competence to decide on lockout and other collective industrial action; it adopts DI's budget and must have the audited annual report before it by the end of April"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "di"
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
            "DNK"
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
            "https://www.danskindustri.dk/vi-radgiver-dig/di-dokumenter-for-virksomhed/publikationer/dis-vedtagter/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-danskindustri-dk"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2025-09-30"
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
                  "name": "constitution"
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
            "di.regional-associations-statute-12"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "§ 12: the forretningsudvalg may establish regionalforeninger to gather member companies within regional areas; they run on standard statutes it has approved, must state that they respect political guidelines set by DI's governing bodies, and levy no separate subscription"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "di"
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
            "DNK"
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
            "https://www.danskindustri.dk/vi-radgiver-dig/di-dokumenter-for-virksomhed/publikationer/dis-vedtagter/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-danskindustri-dk"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2025-09-30"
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
            "di.sector-communities-statute-13"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "§ 13: the hovedbestyrelse, on the forretningsudvalg's recommendation, may establish tværgående branchefællesskaber for member companies with shared interests, likewise on approved standard statutes that bind them to DI's political guidelines"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "di"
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
            "DNK"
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
            "https://www.danskindustri.dk/vi-radgiver-dig/di-dokumenter-for-virksomhed/publikationer/dis-vedtagter/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-danskindustri-dk"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2025-09-30"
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
            "di.membership-scale-2026"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "DI's own English profile: more than 20,000 member companies employing approximately 650,000 people, with around 1,200 DI staff, most in Copenhagen and the rest in offices in Brussels, Mumbai, Chennai, New York, Shanghai, Berlin, Nairobi, Seoul and Ho Chi Minh, plus partner offices in Australia, Brazil and Mexico"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "di"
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
            "DNK"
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
            "https://www.danskindustri.dk/english/about-di/who-are-we/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-danskindustri-dk"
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
            "di.sector-federations-twelve"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "DI's own English organization page lists twelve sector federations a member may join -- DI Danish Commerce, DI Danish Service Industries, Danish Food and Drink Federation, DI Digital, DI Danish Energy Industries, DI Danish Transport Federation, DI Danish Professional Service Firms, DI Danish Construction, DI Danish Manufacturers, DI Life Science, DI Tourism Culture & Experiences and DI Biosolutions -- alongside 100 employers' associations linked to DI"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "di"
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
            "DNK"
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
            "https://www.danskindustri.dk/english/about-di/organization/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-danskindustri-dk"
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
            "di.self-published-identifiers"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "DI publishes its own registry identifiers in the site footer: CVR-nr. 16077593 and Transparency-nr. 5749958415-41, at H. C. Andersens Boulevard 18, 1553 København V -- the two numbers that make the entries below checkable against registers DI does not control"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "di"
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
            "DNK"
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
            "https://www.danskindustri.dk/om-di/hvad-er-di/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-danskindustri-dk"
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
                  "name": "identifier"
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
            "di.eu-transparency-register-2008"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The EU Transparency Register's own record for 'Confederation of Danish Industry', REG number 5749958415-41: registered 23/09/2008, status Activated, category 'Trade and business associations', last registrant update 24/08/2026 with the next annual update due 20/02/2027"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "di"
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
            "DNK"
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
            "https://ec.europa.eu/transparencyregister/public/PUBLIC/ORGANISATION/5749958415-41"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-eu-transparency-register"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2008-09-23"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "association-rule"
            },
            "2026-08-24"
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
                  "name": "identifier"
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
            "di.eu-relations-office-brussels"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "In its Transparency Register declaration DI gives its head office as H.C. Andersen Boulevard 18, 1553 Copenhagen V and a separate office in charge of EU relations at Avenue de Cortenbergh 168, 1000 Brussels, declaring representation at European, global, national and regional/local level"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "di"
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
            "DNK"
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
            "https://ec.europa.eu/transparencyregister/public/PUBLIC/ORGANISATION/5749958415-41"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-eu-transparency-register"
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
            "di.eu-declared-affiliations"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "DI's Transparency Register declaration lists its own memberships of other bodies, among them BUSINESSEUROPE, The Confederation of Danish Employers (DA), CEEMET, ICC, BIAC (Business at OECD), DIGITALEUROPE, CEFIC, CECIMO and FoodDrinkEurope -- DI's federation upward, in DI's own words"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "di"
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
            "DNK"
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
            "https://ec.europa.eu/transparencyregister/public/PUBLIC/ORGANISATION/5749958415-41"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-eu-transparency-register"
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
            "di.eu-declared-annual-cost-2025"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "For the closed financial year 01/2025-12/2025 DI declares annual costs of EUR 2,250,000-2,499,999 for activities covered by the Transparency Register, no EU grants and no intermediaries, with 10.9 full-time equivalents engaged"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "di"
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
            "DNK"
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
            "https://ec.europa.eu/transparencyregister/public/PUBLIC/ORGANISATION/5749958415-41"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-eu-transparency-register"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2025-12-31"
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
            "di.lei-registration-lapsed"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "GLEIF holds LEI 5493005AKRE38Z596314 for 'DI' in DK, FULLY_CORROBORATED and validated as 16077593 at RA000170 (the Danish CVR) -- the entity is ACTIVE but the LEI registration status is LAPSED, initially registered 2021-03-11, next renewal due 2022-01-25 and last updated 2023-10-19"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "di"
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
            "DNK"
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
            "https://api.gleif.org/api/v1/lei-records/5493005AKRE38Z596314"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-gleif"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2021-03-11"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "association-rule"
            },
            "2023-10-19"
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
                  "name": "identifier"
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
