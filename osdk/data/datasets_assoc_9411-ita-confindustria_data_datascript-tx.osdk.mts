// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn",
  "sourceSha256": "049b02e79197fdc8c061a51773a0397970ae08f8b61d1be1cb843d9b8d3639d8",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "DataDatascriptTxEntry66"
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
    "ednKey": ":association-rule/date-precision",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "date-precision",
    "osdkProperty": "associationRuleDatePrecision",
    "occurrences": 11
  },
  {
    "ednKey": ":association-rule/date-unknown-because",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "date-unknown-because",
    "osdkProperty": "associationRuleDateUnknownBecause",
    "occurrences": 9
  },
  {
    "ednKey": ":association-rule/established-date",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "established-date",
    "osdkProperty": "associationRuleEstablishedDate",
    "occurrences": 11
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
    "ednKey": ":association-rule/source-article",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "source-article",
    "osdkProperty": "associationRuleSourceArticle",
    "occurrences": 20
  },
  {
    "ednKey": ":association-rule/source-quote",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "source-quote",
    "osdkProperty": "associationRuleSourceQuote",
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
    "objectApiName": "DataDatascriptTxEntry66",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn#item[0]",
      "associationRuleId": "confindustria.founding-1910-turin",
      "associationRuleTitle": "The 'Confederazione Italiana dell'Industria' (Confindustria's founding name) was founded on 5 May 1910, with its first seat at the Lega Industriali di Torino in Turin",
      "associationRuleAssociation": "confindustria",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ITA",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.confindustria.it/storia",
      "associationRuleUrlProvenance": ":official-confindustria-it",
      "associationRuleSourceArticle": "Storia (Le Sedi di Confindustria)",
      "associationRuleSourceQuote": "La prima sede della “Confederazione Italiana dell’Industria”, fondata il 5 maggio 1910, fu presso la Lega Industriali di Torino",
      "associationRuleEstablishedDate": "1910-05-05",
      "associationRuleDatePrecision": ":day",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\",\":history\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry66",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn#item[1]",
      "associationRuleId": "confindustria.founding-purpose-1910",
      "associationRuleTitle": "Confindustria was born on 5 May 1910 to coordinate employers' initiatives nationally, both towards the Government and local administrations and towards the trade unions",
      "associationRuleAssociation": "confindustria",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ITA",
      "associationRuleKind": ":constitution",
      "associationRuleUrl": "https://www.confindustria.it/storia",
      "associationRuleUrlProvenance": ":official-confindustria-it",
      "associationRuleSourceArticle": "Storia (Le origini di Confindustria)",
      "associationRuleSourceQuote": "nacque, il 5 maggio 1910, la “Confederazione italiana dell’industria”, con il fine di coordinare a livello nazionale le iniziative degli imprenditori sia nei rapporti con il Governo e le amministrazioni locali, sia nei riguardi delle Organizzazioni sindacali",
      "associationRuleEstablishedDate": "1910-05-05",
      "associationRuleDatePrecision": ":day",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":constitution\",\":history\",\":labor\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry66",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn#item[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn#item[2]",
      "associationRuleId": "confindustria.hq-moved-rome-1919",
      "associationRuleTitle": "Confindustria was first seated in Turin and from 1919 in Rome",
      "associationRuleAssociation": "confindustria",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ITA",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.confindustria.it/storia",
      "associationRuleUrlProvenance": ":official-confindustria-it",
      "associationRuleSourceArticle": "Storia (Le origini di Confindustria)",
      "associationRuleSourceQuote": "Prima con sede a Torino – e successivamente dal 1919 a Roma",
      "associationRuleEstablishedDate": "1919",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\",\":history\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry66",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn#item[3]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn#item[3]",
      "associationRuleId": "confindustria.new-statute-1919",
      "associationRuleTitle": "On 8 April 1919 the industrialists met in Rome to approve a new statute, the name 'Confederazione Generale dell'Industria Italiana' and a new provisional seat",
      "associationRuleAssociation": "confindustria",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ITA",
      "associationRuleKind": ":statute",
      "associationRuleUrl": "https://www.confindustria.it/storia",
      "associationRuleUrlProvenance": ":official-confindustria-it",
      "associationRuleSourceArticle": "Storia (Le Sedi di Confindustria)",
      "associationRuleSourceQuote": "L’8 aprile 1919, presso la sede di Assonime di Via Lata, gli industriali si riunirono per approvare il nuovo statuto, il logo “Confederazione Generale dell’Industria Italiana” e la nuova sede provvisoria in Via Vicenza 7",
      "associationRuleEstablishedDate": "1919-04-08",
      "associationRuleDatePrecision": ":day",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\",\":history\",\":statute\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry66",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn#item[4]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn#item[4]",
      "associationRuleId": "confindustria.dissolution-1943",
      "associationRuleTitle": "The present Confederazione Generale dell'Industria Italiana followed the dissolution of its predecessor in November 1943",
      "associationRuleAssociation": "confindustria",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ITA",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.confindustria.it/storia",
      "associationRuleUrlProvenance": ":official-confindustria-it",
      "associationRuleSourceArticle": "Storia (Le Sedi di Confindustria)",
      "associationRuleSourceQuote": "la nuova Confederazione Generale dell’Industria Italiana, frutto dello scioglimento avvenuto nel novembre 1943",
      "associationRuleEstablishedDate": "1943-11",
      "associationRuleDatePrecision": ":month",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\",\":history\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry66",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn#item[5]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn#item[5]",
      "associationRuleId": "confindustria.brussels-office-1958",
      "associationRuleTitle": "On 21 March 1958 Confindustria made official to its System the establishment of its own office in Brussels",
      "associationRuleAssociation": "confindustria",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ITA",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.confindustria.it/storia",
      "associationRuleUrlProvenance": ":official-confindustria-it",
      "associationRuleSourceArticle": "Storia (Le Sedi di Confindustria)",
      "associationRuleSourceQuote": "il 21 marzo 1958, Confindustria ufficializzò al Sistema l’istituzione di un proprio ufficio a Bruxelles",
      "associationRuleEstablishedDate": "1958-03-21",
      "associationRuleDatePrecision": ":day",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":history\",\":international\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry66",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn#item[6]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn#item[6]",
      "associationRuleId": "confindustria.eur-seat-1972",
      "associationRuleTitle": "In 1972 Confindustria moved from its historic seat in Piazza Venezia to the EUR district of Rome",
      "associationRuleAssociation": "confindustria",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ITA",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.confindustria.it/storia",
      "associationRuleUrlProvenance": ":official-confindustria-it",
      "associationRuleSourceArticle": "Storia (Le Sedi di Confindustria)",
      "associationRuleSourceQuote": "Nel 1972 Confindustria si trasferì dalla storica sede di Piazza Venezia nel quartiere dell’E.U.R. a Roma",
      "associationRuleEstablishedDate": "1972",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\",\":history\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry66",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn#item[7]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn#item[7]",
      "associationRuleId": "confindustria.congress-centre-2016",
      "associationRuleTitle": "In 2016 Confindustria's new Congress Centre (Auditorium della Tecnica, exhibition areas and meeting rooms) opened",
      "associationRuleAssociation": "confindustria",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ITA",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.confindustria.it/storia",
      "associationRuleUrlProvenance": ":official-confindustria-it",
      "associationRuleSourceArticle": "Storia (Le Sedi di Confindustria)",
      "associationRuleSourceQuote": "Nel 2016 ha visto la luce il nuovo Centro Congressi di Confindustria, composto dall’Auditorium della Tecnica, dalle aree espositive e dalle sale riunioni.",
      "associationRuleEstablishedDate": "2016",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":history\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry66",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn#item[8]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn#item[8]",
      "associationRuleId": "confindustria.statute-1944",
      "associationRuleTitle": "Confindustria's Statute, originally approved in 1944, is its fundamental document",
      "associationRuleAssociation": "confindustria",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ITA",
      "associationRuleKind": ":statute",
      "associationRuleUrl": "https://www.confindustria.it/statuto-e-codice-etico",
      "associationRuleUrlProvenance": ":official-confindustria-it",
      "associationRuleSourceArticle": "Regole di sistema (Statuto)",
      "associationRuleSourceQuote": "Lo Statuto, approvato originariamente nel 1944, è il documento fondamentale di Confindustria.",
      "associationRuleEstablishedDate": "1944",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":constitution\",\":statute\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry66",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn#item[9]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn#item[9]",
      "associationRuleId": "confindustria.implementing-regulation",
      "associationRuleTitle": "An implementing Regulation governs in detail how the confederal Statute's provisions are applied",
      "associationRuleAssociation": "confindustria",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ITA",
      "associationRuleKind": ":statute",
      "associationRuleUrl": "https://www.confindustria.it/statuto-e-codice-etico",
      "associationRuleUrlProvenance": ":official-confindustria-it",
      "associationRuleSourceArticle": "Regole di sistema (Regolamento di attuazione)",
      "associationRuleSourceQuote": "Il Regolamento di attuazione disciplina in dettaglio le modalità operative con cui vengono applicate le disposizioni dello Statuto confederale.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\",\":statute\"]",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry66",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn#item[10]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn#item[10]",
      "associationRuleId": "confindustria.self-description",
      "associationRuleTitle": "Confindustria describes itself as the main association representing manufacturing and service companies in Italy",
      "associationRuleAssociation": "confindustria",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ITA",
      "associationRuleKind": ":constitution",
      "associationRuleUrl": "https://www.confindustria.it/valori",
      "associationRuleUrlProvenance": ":official-confindustria-it",
      "associationRuleSourceArticle": "Valori e Mission",
      "associationRuleSourceQuote": "Confindustria è la principale associazione di rappresentanza delle imprese manifatturiere e di servizi in Italia.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":constitution\",\":membership\"]",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry66",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn#item[11]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn#item[11]",
      "associationRuleId": "confindustria.non-derogable-values",
      "associationRuleTitle": "Legality and respect for the associative rules at every level are non-derogable values of Confindustria",
      "associationRuleAssociation": "confindustria",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ITA",
      "associationRuleKind": ":constitution",
      "associationRuleUrl": "https://www.confindustria.it/valori",
      "associationRuleUrlProvenance": ":official-confindustria-it",
      "associationRuleSourceArticle": "Valori e Mission",
      "associationRuleSourceQuote": "Costituiscono valori inderogabili la legalità e il rispetto delle regole associative ad ogni livello",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":constitution\"]",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry66",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn#item[12]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn#item[12]",
      "associationRuleId": "confindustria.assembly-composition",
      "associationRuleTitle": "The Assembly, the highest representative organ, is made up of the Presidents of all the Organisations that form the confederal System",
      "associationRuleAssociation": "confindustria",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ITA",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.confindustria.it/organi",
      "associationRuleUrlProvenance": ":official-confindustria-it",
      "associationRuleSourceArticle": "Organi (Assemblea)",
      "associationRuleSourceQuote": "Massimo organo di rappresentanza della base associativa, l’Assemblea è composta dai Presidenti di tutte le Organizzazioni che formano il Sistema confederale.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\",\":membership\"]",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry66",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn#item[13]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn#item[13]",
      "associationRuleId": "confindustria.assembly-powers",
      "associationRuleTitle": "The Assembly meets in ordinary session at least twice a year, elects the President, the Vice Presidents, twenty General Council members, the Probiviri and the Auditors, and approves statutory amendments",
      "associationRuleAssociation": "confindustria",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ITA",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.confindustria.it/organi",
      "associationRuleUrlProvenance": ":official-confindustria-it",
      "associationRuleSourceArticle": "Organi (Assemblea)",
      "associationRuleSourceQuote": "Si riunisce in convocazione ordinaria almeno due volte all’anno. Elegge il Presidente di Confindustria, i Vice Presidenti, venti componenti del Consiglio Generale, i Probiviri ed i Revisori. È l’organo deputato all’approvazione delle modifiche statutarie.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\",\":statute\"]",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry66",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn#item[14]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn#item[14]",
      "associationRuleId": "confindustria.general-council",
      "associationRuleTitle": "The General Council (COGE) is the Confederation's political steering body and designates the Presidency team for the Assembly vote",
      "associationRuleAssociation": "confindustria",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ITA",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.confindustria.it/organi",
      "associationRuleUrlProvenance": ":official-confindustria-it",
      "associationRuleSourceArticle": "Organi (Consiglio Generale)",
      "associationRuleSourceQuote": "E’ il consesso di indirizzo politico della Confederazione. Designa la squadra di Presidenza per il voto assembleare",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry66",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn#item[15]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn#item[15]",
      "associationRuleId": "confindustria.probiviri",
      "associationRuleTitle": "The Probiviri interpret the confederal rules, oversee elections and hold disciplinary powers over conduct contrary to the associative rules",
      "associationRuleAssociation": "confindustria",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ITA",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.confindustria.it/organi",
      "associationRuleUrlProvenance": ":official-confindustria-it",
      "associationRuleSourceArticle": "Organi (Probiviri)",
      "associationRuleSourceQuote": "Interpretano la normativa confederale, vigilano sui passaggi elettorali e dispongono di poteri disciplinari in caso di comportamenti in contrasto con le regole associative.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\",\":statute\"]",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry66",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn#item[16]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn#item[16]",
      "associationRuleId": "confindustria.voluntary-system",
      "associationRuleTitle": "Confindustria states that its associative System is founded on a voluntary, private basis and is structured in 211 organisations",
      "associationRuleAssociation": "confindustria",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ITA",
      "associationRuleKind": ":constitution",
      "associationRuleUrl": "https://www.confindustria.it/sistema-confindustria",
      "associationRuleUrlProvenance": ":official-confindustria-it",
      "associationRuleSourceArticle": "Sistema Confindustria",
      "associationRuleSourceQuote": "Fondato su base volontaria e privatistica, si struttura in 211 organizzazioni",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":constitution\",\":membership\"]",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry66",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn#item[17]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn#item[17]",
      "associationRuleId": "confindustria.piccola-industria",
      "associationRuleTitle": "Piccola Industria protects the specific interests and values of smaller enterprises within Confindustria",
      "associationRuleAssociation": "confindustria",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ITA",
      "associationRuleKind": ":policy-program",
      "associationRuleUrl": "https://www.confindustria.it/piccola-industria",
      "associationRuleUrlProvenance": ":official-confindustria-it",
      "associationRuleSourceArticle": "Piccola industria",
      "associationRuleSourceQuote": "Piccola Industria tutela gli interessi e i valori specifici delle imprese di minori dimensioni",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":membership\",\":policy\"]",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry66",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn#item[18]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn#item[18]",
      "associationRuleId": "confindustria.csc-eurostat-2016",
      "associationRuleTitle": "In 2016 the Centro Studi Confindustria was recognised by Eurostat as an economic research body, which Confindustria calls the first such case in Europe for an employers' organisation",
      "associationRuleAssociation": "confindustria",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ITA",
      "associationRuleKind": ":policy-program",
      "associationRuleUrl": "https://www.confindustria.it/centro-studi",
      "associationRuleUrlProvenance": ":official-confindustria-it",
      "associationRuleSourceArticle": "Centro Studi Confindustria",
      "associationRuleSourceQuote": "nel 2016, ha ottenuto il riconoscimento di ente di ricerca economica da Eurostat, primo caso in Europa per un’organizzazione imprenditoriale.",
      "associationRuleEstablishedDate": "2016",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":history\",\":policy\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry66",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn#item[19]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/data/datascript-tx.edn#item[19]",
      "associationRuleId": "confindustria.budget-2025-approved",
      "associationRuleTitle": "Confindustria states that its 2025 accounts were approved unanimously by its private Assembly on 21 May 2026, showing an operating and financial surplus of 2.7 million euro",
      "associationRuleAssociation": "confindustria",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ITA",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.confindustria.it/trasparenza",
      "associationRuleUrlProvenance": ":official-confindustria-it",
      "associationRuleSourceArticle": "Trasparenza (Bilanci)",
      "associationRuleSourceQuote": "Il Bilancio 2025, approvato all’unanimità il 21 maggio 2026 dall’Assemblea privata di Confindustria, rileva un avanzo della gestione operativa e finanziaria di 2,7 milioni euro",
      "associationRuleEstablishedDate": "2026-05-21",
      "associationRuleDatePrecision": ":day",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\"]",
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
            "confindustria.founding-1910-turin"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The 'Confederazione Italiana dell'Industria' (Confindustria's founding name) was founded on 5 May 1910, with its first seat at the Lega Industriali di Torino in Turin"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "confindustria"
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
            "ITA"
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
            "https://www.confindustria.it/storia"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-confindustria-it"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Storia (Le Sedi di Confindustria)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "La prima sede della “Confederazione Italiana dell’Industria”, fondata il 5 maggio 1910, fu presso la Lega Industriali di Torino"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1910-05-05"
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
            "confindustria.founding-purpose-1910"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Confindustria was born on 5 May 1910 to coordinate employers' initiatives nationally, both towards the Government and local administrations and towards the trade unions"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "confindustria"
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
            "ITA"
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
            "https://www.confindustria.it/storia"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-confindustria-it"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Storia (Le origini di Confindustria)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "nacque, il 5 maggio 1910, la “Confederazione italiana dell’industria”, con il fine di coordinare a livello nazionale le iniziative degli imprenditori sia nei rapporti con il Governo e le amministrazioni locali, sia nei riguardi delle Organizzazioni sindacali"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1910-05-05"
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
                  "name": "constitution"
                },
                {
                  "$edn": "kw",
                  "name": "history"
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
            "confindustria.hq-moved-rome-1919"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Confindustria was first seated in Turin and from 1919 in Rome"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "confindustria"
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
            "ITA"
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
            "https://www.confindustria.it/storia"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-confindustria-it"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Storia (Le origini di Confindustria)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Prima con sede a Torino – e successivamente dal 1919 a Roma"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1919"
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
            "confindustria.new-statute-1919"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "On 8 April 1919 the industrialists met in Rome to approve a new statute, the name 'Confederazione Generale dell'Industria Italiana' and a new provisional seat"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "confindustria"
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
            "ITA"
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
            "https://www.confindustria.it/storia"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-confindustria-it"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Storia (Le Sedi di Confindustria)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "L’8 aprile 1919, presso la sede di Assonime di Via Lata, gli industriali si riunirono per approvare il nuovo statuto, il logo “Confederazione Generale dell’Industria Italiana” e la nuova sede provvisoria in Via Vicenza 7"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1919-04-08"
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
                  "name": "history"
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
            "confindustria.dissolution-1943"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The present Confederazione Generale dell'Industria Italiana followed the dissolution of its predecessor in November 1943"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "confindustria"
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
            "ITA"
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
            "https://www.confindustria.it/storia"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-confindustria-it"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Storia (Le Sedi di Confindustria)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "la nuova Confederazione Generale dell’Industria Italiana, frutto dello scioglimento avvenuto nel novembre 1943"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1943-11"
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
            "confindustria.brussels-office-1958"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "On 21 March 1958 Confindustria made official to its System the establishment of its own office in Brussels"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "confindustria"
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
            "ITA"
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
            "https://www.confindustria.it/storia"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-confindustria-it"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Storia (Le Sedi di Confindustria)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "il 21 marzo 1958, Confindustria ufficializzò al Sistema l’istituzione di un proprio ufficio a Bruxelles"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1958-03-21"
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
            "confindustria.eur-seat-1972"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "In 1972 Confindustria moved from its historic seat in Piazza Venezia to the EUR district of Rome"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "confindustria"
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
            "ITA"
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
            "https://www.confindustria.it/storia"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-confindustria-it"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Storia (Le Sedi di Confindustria)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Nel 1972 Confindustria si trasferì dalla storica sede di Piazza Venezia nel quartiere dell’E.U.R. a Roma"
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
            "confindustria.congress-centre-2016"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "In 2016 Confindustria's new Congress Centre (Auditorium della Tecnica, exhibition areas and meeting rooms) opened"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "confindustria"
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
            "ITA"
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
            "https://www.confindustria.it/storia"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-confindustria-it"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Storia (Le Sedi di Confindustria)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Nel 2016 ha visto la luce il nuovo Centro Congressi di Confindustria, composto dall’Auditorium della Tecnica, dalle aree espositive e dalle sale riunioni."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2016"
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
            "confindustria.statute-1944"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Confindustria's Statute, originally approved in 1944, is its fundamental document"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "confindustria"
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
            "ITA"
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
            "https://www.confindustria.it/statuto-e-codice-etico"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-confindustria-it"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Regole di sistema (Statuto)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Lo Statuto, approvato originariamente nel 1944, è il documento fondamentale di Confindustria."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1944"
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
            "confindustria.implementing-regulation"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "An implementing Regulation governs in detail how the confederal Statute's provisions are applied"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "confindustria"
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
            "ITA"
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
            "https://www.confindustria.it/statuto-e-codice-etico"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-confindustria-it"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Regole di sistema (Regolamento di attuazione)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Il Regolamento di attuazione disciplina in dettaglio le modalità operative con cui vengono applicate le disposizioni dello Statuto confederale."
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
            "confindustria.self-description"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Confindustria describes itself as the main association representing manufacturing and service companies in Italy"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "confindustria"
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
            "ITA"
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
            "https://www.confindustria.it/valori"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-confindustria-it"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Valori e Mission"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Confindustria è la principale associazione di rappresentanza delle imprese manifatturiere e di servizi in Italia."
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
                  "name": "constitution"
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
            "confindustria.non-derogable-values"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Legality and respect for the associative rules at every level are non-derogable values of Confindustria"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "confindustria"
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
            "ITA"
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
            "https://www.confindustria.it/valori"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-confindustria-it"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Valori e Mission"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Costituiscono valori inderogabili la legalità e il rispetto delle regole associative ad ogni livello"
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
            "confindustria.assembly-composition"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Assembly, the highest representative organ, is made up of the Presidents of all the Organisations that form the confederal System"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "confindustria"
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
            "ITA"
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
            "https://www.confindustria.it/organi"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-confindustria-it"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Organi (Assemblea)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Massimo organo di rappresentanza della base associativa, l’Assemblea è composta dai Presidenti di tutte le Organizzazioni che formano il Sistema confederale."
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
            "confindustria.assembly-powers"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Assembly meets in ordinary session at least twice a year, elects the President, the Vice Presidents, twenty General Council members, the Probiviri and the Auditors, and approves statutory amendments"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "confindustria"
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
            "ITA"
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
            "https://www.confindustria.it/organi"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-confindustria-it"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Organi (Assemblea)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Si riunisce in convocazione ordinaria almeno due volte all’anno. Elegge il Presidente di Confindustria, i Vice Presidenti, venti componenti del Consiglio Generale, i Probiviri ed i Revisori. È l’organo deputato all’approvazione delle modifiche statutarie."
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
            "confindustria.general-council"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The General Council (COGE) is the Confederation's political steering body and designates the Presidency team for the Assembly vote"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "confindustria"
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
            "ITA"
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
            "https://www.confindustria.it/organi"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-confindustria-it"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Organi (Consiglio Generale)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "E’ il consesso di indirizzo politico della Confederazione. Designa la squadra di Presidenza per il voto assembleare"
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
            "confindustria.probiviri"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Probiviri interpret the confederal rules, oversee elections and hold disciplinary powers over conduct contrary to the associative rules"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "confindustria"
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
            "ITA"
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
            "https://www.confindustria.it/organi"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-confindustria-it"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Organi (Probiviri)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Interpretano la normativa confederale, vigilano sui passaggi elettorali e dispongono di poteri disciplinari in caso di comportamenti in contrasto con le regole associative."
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
            "confindustria.voluntary-system"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Confindustria states that its associative System is founded on a voluntary, private basis and is structured in 211 organisations"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "confindustria"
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
            "ITA"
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
            "https://www.confindustria.it/sistema-confindustria"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-confindustria-it"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Sistema Confindustria"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Fondato su base volontaria e privatistica, si struttura in 211 organizzazioni"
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
                  "name": "constitution"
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
            "confindustria.piccola-industria"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Piccola Industria protects the specific interests and values of smaller enterprises within Confindustria"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "confindustria"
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
            "ITA"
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
            "https://www.confindustria.it/piccola-industria"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-confindustria-it"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Piccola industria"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Piccola Industria tutela gli interessi e i valori specifici delle imprese di minori dimensioni"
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
            "confindustria.csc-eurostat-2016"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "In 2016 the Centro Studi Confindustria was recognised by Eurostat as an economic research body, which Confindustria calls the first such case in Europe for an employers' organisation"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "confindustria"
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
            "ITA"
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
            "https://www.confindustria.it/centro-studi"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-confindustria-it"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Centro Studi Confindustria"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "nel 2016, ha ottenuto il riconoscimento di ente di ricerca economica da Eurostat, primo caso in Europa per un’organizzazione imprenditoriale."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2016"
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
            "confindustria.budget-2025-approved"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Confindustria states that its 2025 accounts were approved unanimously by its private Assembly on 21 May 2026, showing an operating and financial surplus of 2.7 million euro"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "confindustria"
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
            "ITA"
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
            "https://www.confindustria.it/trasparenza"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-confindustria-it"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Trasparenza (Bilanci)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Il Bilancio 2025, approvato all’unanimità il 21 maggio 2026 dall’Assemblea privata di Confindustria, rileva un avanzo della gestione operativa e finanziaria di 2,7 milioni euro"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2026-05-21"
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
