// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn",
  "sourceSha256": "371490c149250f5ebd62bee7852c950622a46b864f56abc70fddf2305b414645",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "DataDatascriptTxEntry51"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":association-rule/association",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "association",
    "osdkProperty": "associationRuleAssociation",
    "occurrences": 30
  },
  {
    "ednKey": ":association-rule/country",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "country",
    "osdkProperty": "associationRuleCountry",
    "occurrences": 30
  },
  {
    "ednKey": ":association-rule/date-precision",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "date-precision",
    "osdkProperty": "associationRuleDatePrecision",
    "occurrences": 6
  },
  {
    "ednKey": ":association-rule/date-unknown-because",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "date-unknown-because",
    "osdkProperty": "associationRuleDateUnknownBecause",
    "occurrences": 24
  },
  {
    "ednKey": ":association-rule/established-date",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "established-date",
    "osdkProperty": "associationRuleEstablishedDate",
    "occurrences": 5
  },
  {
    "ednKey": ":association-rule/id",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "id",
    "osdkProperty": "associationRuleId",
    "occurrences": 30
  },
  {
    "ednKey": ":association-rule/isic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "isic",
    "osdkProperty": "associationRuleIsic",
    "occurrences": 30
  },
  {
    "ednKey": ":association-rule/kind",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "kind",
    "osdkProperty": "associationRuleKind",
    "occurrences": 30
  },
  {
    "ednKey": ":association-rule/last-revised-date",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "last-revised-date",
    "osdkProperty": "associationRuleLastRevisedDate",
    "occurrences": 1
  },
  {
    "ednKey": ":association-rule/retrieved-at",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "retrieved-at",
    "osdkProperty": "associationRuleRetrievedAt",
    "occurrences": 30
  },
  {
    "ednKey": ":association-rule/source-article",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "source-article",
    "osdkProperty": "associationRuleSourceArticle",
    "occurrences": 30
  },
  {
    "ednKey": ":association-rule/source-quote",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "source-quote",
    "osdkProperty": "associationRuleSourceQuote",
    "occurrences": 30
  },
  {
    "ednKey": ":association-rule/title",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "title",
    "osdkProperty": "associationRuleTitle",
    "occurrences": 30
  },
  {
    "ednKey": ":association-rule/topic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "topic",
    "osdkProperty": "associationRuleTopic",
    "occurrences": 30
  },
  {
    "ednKey": ":association-rule/url",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url",
    "osdkProperty": "associationRuleUrl",
    "occurrences": 30
  },
  {
    "ednKey": ":association-rule/url-provenance",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url-provenance",
    "osdkProperty": "associationRuleUrlProvenance",
    "occurrences": 30
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "DataDatascriptTxEntry51",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[0]",
      "associationRuleId": "sofofa.founding-1883-10-07",
      "associationRuleTitle": "Sociedad de Fomento Fabril (SOFOFA) was founded in Santiago de Chile on 7 October 1883 (closing line of SOFOFA's own 2018 Ethics Charter)",
      "associationRuleAssociation": "sofofa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CHL",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.sofofa.cl/wp-content/uploads/2025/04/Carta-de-Etica-de-la-Sociedad-de-Fomento-Fabril-2018.pdf",
      "associationRuleUrlProvenance": ":official-sofofa-cl",
      "associationRuleSourceArticle": "Carta de Ética de la Sociedad de Fomento Fabril (2018), closing line",
      "associationRuleSourceQuote": "Sociedad de Fomento Fabril Fundada en Santiago de Chile, el 7 de Octubre de 1883",
      "associationRuleEstablishedDate": "1883-10-07",
      "associationRuleDatePrecision": ":day",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":history\",\":governance\"]",
      "associationRuleDateUnknownBecause": "",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry51",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[1]",
      "associationRuleId": "sofofa.ethics-charter-2018",
      "associationRuleTitle": "SOFOFA's Ethics Charter (Carta de Ética) is dated 2018 and subjects the private enterprise SOFOFA promotes to ethical principles",
      "associationRuleAssociation": "sofofa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CHL",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.sofofa.cl/wp-content/uploads/2025/04/Carta-de-Etica-de-la-Sociedad-de-Fomento-Fabril-2018.pdf",
      "associationRuleUrlProvenance": ":official-sofofa-cl",
      "associationRuleSourceArticle": "Carta de Ética de la Sociedad de Fomento Fabril (2018), preamble",
      "associationRuleSourceQuote": "Carta de Ética de la Sociedad de Fomento Fabril (2018) SOFOFA propicia el desarrollo de la empresa privada en Chile, sujeto a los principios éticos",
      "associationRuleEstablishedDate": "2018",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":ethics\",\":governance\"]",
      "associationRuleDateUnknownBecause": "",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry51",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[2]",
      "associationRuleId": "sofofa.ethics-members-adhere",
      "associationRuleTitle": "SOFOFA's members adhere to the principles and guidelines of the Ethics Charter",
      "associationRuleAssociation": "sofofa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CHL",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.sofofa.cl/wp-content/uploads/2025/04/Carta-de-Etica-de-la-Sociedad-de-Fomento-Fabril-2018.pdf",
      "associationRuleUrlProvenance": ":official-sofofa-cl",
      "associationRuleSourceArticle": "Carta de Ética de la Sociedad de Fomento Fabril (2018), preamble",
      "associationRuleSourceQuote": "Para lograr estos fines, los miembros de la SOFOFA adscribirán a los siguientes principios y lineamientos",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":ethics\",\":membership\"]",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry51",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[3]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[3]",
      "associationRuleId": "sofofa.ethics-non-discrimination",
      "associationRuleTitle": "Ethics Charter principle 17: always respect the principles of non-arbitrary discrimination by age, sex, race and condition, promoting equal treatment within the company",
      "associationRuleAssociation": "sofofa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CHL",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.sofofa.cl/wp-content/uploads/2025/04/Carta-de-Etica-de-la-Sociedad-de-Fomento-Fabril-2018.pdf",
      "associationRuleUrlProvenance": ":official-sofofa-cl",
      "associationRuleSourceArticle": "Carta de Ética de la Sociedad de Fomento Fabril (2018), principle 17",
      "associationRuleSourceQuote": "17.- Respetar siempre los principios de no discriminación arbitraria, de edad, sexo, raza y condición, promoviendo la igualdad de trato al interior de la empresa",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":ethics\",\":labor\"]",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry51",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[4]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[4]",
      "associationRuleId": "sofofa.statute-name-domicile",
      "associationRuleTitle": "Statute Art. 1: SOFOFA is a private-law legal person named Sociedad de Fomento Fabril Federación Gremial, domiciled in Santiago and governed by Decree-Law 2.757 of 1979",
      "associationRuleAssociation": "sofofa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CHL",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.sofofa.cl/wp-content/uploads/2025/04/Estatutos-SOFOFA.pdf",
      "associationRuleUrlProvenance": ":official-sofofa-cl",
      "associationRuleSourceArticle": "Estatutos 2024, Artículo Primero (Nombre, domicilio y vigencia)",
      "associationRuleSourceQuote": "Constituyese una persona jurídica de derecho privado con el nombre de “Sociedad de Fomento Fabril Federación Gremial”, en adelante e indistintamente “la Sociedad” o “SOFOFA”, que tendrá domicilio en la ciudad de Santiago, Región Metropolitana, y se regirá por el Decreto Ley Núm. 2.757 de 1979",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":constitution\"]",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry51",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[5]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[5]",
      "associationRuleId": "sofofa.statute-object",
      "associationRuleTitle": "Statute Art. 2: SOFOFA's principal object is to promote industrial and business activity within a framework of ethical principles and values",
      "associationRuleAssociation": "sofofa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CHL",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.sofofa.cl/wp-content/uploads/2025/04/Estatutos-SOFOFA.pdf",
      "associationRuleUrlProvenance": ":official-sofofa-cl",
      "associationRuleSourceArticle": "Estatutos 2024, Artículo Segundo (Objeto de la Sociedad)",
      "associationRuleSourceQuote": "La SOFOFA tiene como objeto principal promover la actividad industrial y empresarial, dentro de un marco de principios y valores éticos",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":governance\"]",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry51",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[6]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[6]",
      "associationRuleId": "sofofa.statute-member-categories",
      "associationRuleTitle": "Statute Art. 4: SOFOFA's members (Socios) are in three categories -- company, institutional and indirect members",
      "associationRuleAssociation": "sofofa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CHL",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.sofofa.cl/wp-content/uploads/2025/04/Estatutos-SOFOFA.pdf",
      "associationRuleUrlProvenance": ":official-sofofa-cl",
      "associationRuleSourceArticle": "Estatutos 2024, Artículo Cuarto (Categorías de Socios)",
      "associationRuleSourceQuote": "Los Socios de SOFOFA se clasificarán en las siguientes categorías: A) Socios Empresas; B) Socios Institucionales; y C) Socios Indirectos.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":membership\"]",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry51",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[7]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[7]",
      "associationRuleId": "sofofa.statute-company-members-by-isic",
      "associationRuleTitle": "Statute Art. 5: company members are legal persons whose principal activity falls in named sections of the UN International Standard Industrial Classification (ISIC)",
      "associationRuleAssociation": "sofofa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CHL",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.sofofa.cl/wp-content/uploads/2025/04/Estatutos-SOFOFA.pdf",
      "associationRuleUrlProvenance": ":official-sofofa-cl",
      "associationRuleSourceArticle": "Estatutos 2024, Artículo Quinto (Socios Empresa)",
      "associationRuleSourceQuote": "Son Socios Empresas las personas jurídicas que realizan, como giro principal, actividades económicas incluidas en las categorías A, división 03, (Pesca y Acuicultura), C (Industrias manufactureras), D (Suministro de Electricidad y Gas), E (Suministro de Agua), H (Transporte y Almacenamiento), J (Información y Comunicación) de la Clasificación Internacional Industrial Uniforme de las Naciones Unidas",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":membership\"]",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry51",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[8]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[8]",
      "associationRuleId": "sofofa.statute-general-assembly",
      "associationRuleTitle": "Statute Art. 34: the General Assembly, formed by company and institutional members, is SOFOFA's highest body",
      "associationRuleAssociation": "sofofa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CHL",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.sofofa.cl/wp-content/uploads/2025/04/Estatutos-SOFOFA.pdf",
      "associationRuleUrlProvenance": ":official-sofofa-cl",
      "associationRuleSourceArticle": "Estatutos 2024, Artículo Trigésimo Cuarto (Asambleas Generales)",
      "associationRuleSourceQuote": "La Asamblea General o “Asamblea” es el órgano superior de la Sociedad y estará conformada por los Socios categorías Empresa e Institucionales",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":governance\"]",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry51",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[9]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[9]",
      "associationRuleId": "sofofa.statute-ordinary-assembly",
      "associationRuleTitle": "Statute Art. 37: the Ordinary General Assembly is held within the second quarter of each year",
      "associationRuleAssociation": "sofofa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CHL",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.sofofa.cl/wp-content/uploads/2025/04/Estatutos-SOFOFA.pdf",
      "associationRuleUrlProvenance": ":official-sofofa-cl",
      "associationRuleSourceArticle": "Estatutos 2024, Artículo Trigésimo Séptimo (Asamblea General Ordinaria)",
      "associationRuleSourceQuote": "Dentro del segundo trimestre de cada año, se celebrará la Asamblea General Ordinaria de Socios",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":governance\"]",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry51",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[10]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[10]",
      "associationRuleId": "sofofa.statute-general-council",
      "associationRuleTitle": "Statute Art. 43: the General Council exercises SOFOFA's highest direction, without prejudice to the Executive Committee and the Board",
      "associationRuleAssociation": "sofofa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CHL",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.sofofa.cl/wp-content/uploads/2025/04/Estatutos-SOFOFA.pdf",
      "associationRuleUrlProvenance": ":official-sofofa-cl",
      "associationRuleSourceArticle": "Estatutos 2024, Artículo Cuadragésimo Tercero (Facultades del Consejo General)",
      "associationRuleSourceQuote": "La dirección superior de la Sociedad será ejercida por el Consejo General, sin perjuicio de las facultades que le corresponden al Comité Ejecutivo y la Mesa Directiva.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":governance\"]",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry51",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[11]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[11]",
      "associationRuleId": "sofofa.statute-elective-councillor-term",
      "associationRuleTitle": "Statute Art. 44: elective councillors serve four years and may be re-elected consecutively only twice",
      "associationRuleAssociation": "sofofa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CHL",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.sofofa.cl/wp-content/uploads/2025/04/Estatutos-SOFOFA.pdf",
      "associationRuleUrlProvenance": ":official-sofofa-cl",
      "associationRuleSourceArticle": "Estatutos 2024, Artículo Cuadragésimo Cuarto (Composición del Consejo General y asistencia)",
      "associationRuleSourceQuote": "Los Consejeros Electivos durarán cuatro (4) años en sus funciones, y solo podrán ser reelectos dos veces en forma consecutiva",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":governance\"]",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry51",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[12]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[12]",
      "associationRuleId": "sofofa.statute-half-renewal",
      "associationRuleTitle": "Statute Art. 48: elective councillors are renewed by halves, thirty every two years",
      "associationRuleAssociation": "sofofa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CHL",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.sofofa.cl/wp-content/uploads/2025/04/Estatutos-SOFOFA.pdf",
      "associationRuleUrlProvenance": ":official-sofofa-cl",
      "associationRuleSourceArticle": "Estatutos 2024, Artículo Cuadragésimo Octavo (Aspectos generales de la elección de Consejeros Electivos)",
      "associationRuleSourceQuote": "Los Consejeros Electivos, representantes de los Socios Empresa, se renovarán por mitades, esto es, en el número de treinta (30), cada dos años.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":governance\"]",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry51",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[13]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[13]",
      "associationRuleId": "sofofa.statute-president-election",
      "associationRuleTitle": "Statute Art. 50: the General Council elects the president from among the elective councillors, every twenty-four months",
      "associationRuleAssociation": "sofofa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CHL",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.sofofa.cl/wp-content/uploads/2025/04/Estatutos-SOFOFA.pdf",
      "associationRuleUrlProvenance": ":official-sofofa-cl",
      "associationRuleSourceArticle": "Estatutos 2024, Artículo Quincuagésimo (Elección de Presidente)",
      "associationRuleSourceQuote": "El Consejo General elegirá de entre sus miembros un presidente(a), que deberá tener la calidad de Consejero Electivo. Dicha elección será realizada cada veinticuatro meses",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":governance\"]",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry51",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[14]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[14]",
      "associationRuleId": "sofofa.statute-electoral-commission",
      "associationRuleTitle": "Statute Art. 51: an autonomous Electoral Commission supervises the elections of elective councillors",
      "associationRuleAssociation": "sofofa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CHL",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.sofofa.cl/wp-content/uploads/2025/04/Estatutos-SOFOFA.pdf",
      "associationRuleUrlProvenance": ":official-sofofa-cl",
      "associationRuleSourceArticle": "Estatutos 2024, Artículo Quincuagésimo Primero (Composición e inhabilidades)",
      "associationRuleSourceQuote": "La Comisión Electoral es una instancia autónoma que ejercerá la supervigilancia y fiscalización de los procesos electorales de Consejeros Electivos.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":governance\"]",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry51",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[15]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[15]",
      "associationRuleId": "sofofa.statute-executive-committee",
      "associationRuleTitle": "Statute Art. 54: the Executive Committee is SOFOFA's principal executive body, carrying out the General Council's and the Board's decisions",
      "associationRuleAssociation": "sofofa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CHL",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.sofofa.cl/wp-content/uploads/2025/04/Estatutos-SOFOFA.pdf",
      "associationRuleUrlProvenance": ":official-sofofa-cl",
      "associationRuleSourceArticle": "Estatutos 2024, Artículo Quincuagésimo Cuarto (Facultades del Comité Ejecutivo)",
      "associationRuleSourceQuote": "El Comité Ejecutivo es el órgano ejecutivo principal de la Sociedad, a cargo de ejecutar las políticas, medidas y acuerdos adoptados por el Consejo General y la Mesa Directiva.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":governance\"]",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry51",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[16]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[16]",
      "associationRuleId": "sofofa.statute-board-composition",
      "associationRuleTitle": "Statute Art. 57: the Board (Mesa Directiva) is formed by the President, the first and second vice-presidents, the secretary general and the general manager (offices only)",
      "associationRuleAssociation": "sofofa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CHL",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.sofofa.cl/wp-content/uploads/2025/04/Estatutos-SOFOFA.pdf",
      "associationRuleUrlProvenance": ":official-sofofa-cl",
      "associationRuleSourceArticle": "Estatutos 2024, Artículo Quincuagésimo Séptimo (Composición y funciones de la Mesa Directiva)",
      "associationRuleSourceQuote": "Esta instancia estará integrada por el Presidente de SOFOFA, el primer vicepresidente, el segundo vicepresidente, el secretario general y el gerente general de la Sociedad.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":governance\"]",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry51",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[17]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[17]",
      "associationRuleId": "sofofa.statute-ethics-commission",
      "associationRuleTitle": "Statute Art. 64: the Internal Relations and Ethics Commission oversees compliance with the Statute, the Code of Ethics and SOFOFA's regulations and policies",
      "associationRuleAssociation": "sofofa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CHL",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.sofofa.cl/wp-content/uploads/2025/04/Estatutos-SOFOFA.pdf",
      "associationRuleUrlProvenance": ":official-sofofa-cl",
      "associationRuleSourceArticle": "Estatutos 2024, Artículo Sexagésimo Cuarto (Facultades de la Comisión de Relaciones Internas y Ética)",
      "associationRuleSourceQuote": "a) Velar por el cumplimiento de estos Estatutos, Código de Ética y demás reglamentos y políticas generales de SOFOFA.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":ethics\"]",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry51",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[18]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[18]",
      "associationRuleId": "sofofa.statute-no-distribution",
      "associationRuleTitle": "Statute Art. 66: SOFOFA's income, benefits and surpluses belong to SOFOFA and may in no case be distributed to its members",
      "associationRuleAssociation": "sofofa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CHL",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.sofofa.cl/wp-content/uploads/2025/04/Estatutos-SOFOFA.pdf",
      "associationRuleUrlProvenance": ":official-sofofa-cl",
      "associationRuleSourceArticle": "Estatutos 2024, Artículo Sexagésimo Sexto (Patrimonio social)",
      "associationRuleSourceQuote": "Las rentas, beneficios o excedentes pertenecerán a SOFOFA y podrán ser invertidos en bienes muebles, inmuebles, corporales o incorporales, valores o instrumentos financieros y en ningún caso se podrán distribuir a sus afiliados",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":governance\"]",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry51",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[19]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[19]",
      "associationRuleId": "sofofa.statute-dissolution",
      "associationRuleTitle": "Statute Art. 67: on dissolution for any cause, SOFOFA's assets go to the Confederación de la Producción y del Comercio",
      "associationRuleAssociation": "sofofa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CHL",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.sofofa.cl/wp-content/uploads/2025/04/Estatutos-SOFOFA.pdf",
      "associationRuleUrlProvenance": ":official-sofofa-cl",
      "associationRuleSourceArticle": "Estatutos 2024, Artículo Sexagésimo Séptimo (Disolución de la SOFOFA)",
      "associationRuleSourceQuote": "Para el caso de disolución de la Sociedad, por cualquier causa, sus bienes se destinarán a la Confederación de la Producción y del Comercio.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":constitution\"]",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry51",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[20]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[20]",
      "associationRuleId": "sofofa.statute-electoral-changes-2025",
      "associationRuleTitle": "Statute, first transitory article: the 2024 amendments on electoral processes take effect from the 2025 period",
      "associationRuleAssociation": "sofofa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CHL",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.sofofa.cl/wp-content/uploads/2025/04/Estatutos-SOFOFA.pdf",
      "associationRuleUrlProvenance": ":official-sofofa-cl",
      "associationRuleSourceArticle": "Estatutos 2024, Primero Transitorio (Vigencia)",
      "associationRuleSourceQuote": "Las modificaciones que se refieren a procesos eleccionarios comenzarán a regir a partir del periodo 2025.",
      "associationRuleEstablishedDate": "2025",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":governance\"]",
      "associationRuleDateUnknownBecause": "",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry51",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[21]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[21]",
      "associationRuleId": "sofofa.registry-number-149",
      "associationRuleTitle": "The Subsecretaría de Economía certified on 10 June 2025 that SOFOFA F.G. is entered in the Register of Trade Associations under number 149 and that its legal personality is in force (certificate republished by SOFOFA)",
      "associationRuleAssociation": "sofofa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CHL",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.sofofa.cl/wp-content/uploads/2025/06/Certificado-de-Vigencia-de-SOFOFA-F.G._junio-2025.pdf",
      "associationRuleUrlProvenance": ":ministry-certificate-published-by-sofofa",
      "associationRuleSourceArticle": "Certificado de Vigencia, Folio CERT202510673",
      "associationRuleSourceQuote": "10-06-2025 La División de Asociatividad y Cooperativas de la Subsecretaría de Economía y Empresa de Menor tamaño certifica que, la entidad denominada SOCIEDAD DE FOMENTO FABRIL FEDERACION GREMIAL, se encuentra inscrita en el Registro de Asociaciones Gremiales con el Número 149 y que su personalidad jurídica se encuentra vigente.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": ":day",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":constitution\",\":governance\"]",
      "associationRuleDateUnknownBecause": "",
      "associationRuleLastRevisedDate": "2025-06-10"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry51",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[22]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[22]",
      "associationRuleId": "sofofa.councillor-code-of-conduct",
      "associationRuleTitle": "SOFOFA's Code of Conduct for Councillors is binding on all of SOFOFA's councillors",
      "associationRuleAssociation": "sofofa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CHL",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.sofofa.cl/wp-content/uploads/2025/06/Codigo-Conducta-Consejeros-.pdf",
      "associationRuleUrlProvenance": ":official-sofofa-cl",
      "associationRuleSourceArticle": "Código de Conducta Consejeros, III. Alcance",
      "associationRuleSourceQuote": "El presente Código de Conducta es de cumplimiento obligatorio para todos los Consejeros de SOFOFA, siendo una obligación inherente al desempeño de sus funciones.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":ethics\",\":governance\"]",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry51",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[23]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[23]",
      "associationRuleId": "sofofa.ethics-commission-regulation",
      "associationRuleTitle": "The Ethics Commission regulation makes the Internal Relations and Ethics Commission the internal body that interprets and enforces the Statute and the Ethics Charter",
      "associationRuleAssociation": "sofofa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CHL",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.sofofa.cl/wp-content/uploads/2025/04/Reglamento-Comision-de-Relaciones-Internas-y-Etica-SOFOFA.pdf",
      "associationRuleUrlProvenance": ":official-sofofa-cl",
      "associationRuleSourceArticle": "Reglamento Comisión de Relaciones Internas y Ética, 1.- Fines",
      "associationRuleSourceQuote": "es un organismo interno de la SOCIEDAD DE FOMENTO FABRIL F.G., en adelante la Sociedad o SFF, que tiene como objetivo interpretar y hacer cumplir los Estatutos y la Carta de Ética del gremio",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":ethics\",\":governance\"]",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry51",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[24]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[24]",
      "associationRuleId": "sofofa.evolucion-empresarial-2018-04",
      "associationRuleTitle": "In April 2018 SOFOFA's Business Evolution Committee issued to its member companies and guilds the Documento Evolución Empresarial, a guide to good business practice",
      "associationRuleAssociation": "sofofa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CHL",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.sofofa.cl/wp-content/uploads/2025/04/Reglamento-Comision-de-Relaciones-Internas-y-Etica-SOFOFA.pdf",
      "associationRuleUrlProvenance": ":official-sofofa-cl",
      "associationRuleSourceArticle": "Reglamento Comisión de Relaciones Internas y Ética, 1.- Fines",
      "associationRuleSourceQuote": "SFF, a través de su Comité de Evolución Empresarial, en abril 2018 puso en conocimiento de sus empresas y gremios asociados el Documento Evolución Empresarial que contiene una guía de mejores prácticas empresariales.",
      "associationRuleEstablishedDate": "2018-04",
      "associationRuleDatePrecision": ":month",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":ethics\",\":history\"]",
      "associationRuleDateUnknownBecause": "",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry51",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[25]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[25]",
      "associationRuleId": "sofofa.self-description",
      "associationRuleTitle": "SOFOFA describes itself as a trade federation with 142 years of history that has been the voice of Chile's private business sector since its beginnings (as SOFOFA states it)",
      "associationRuleAssociation": "sofofa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CHL",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.sofofa.cl/somos/",
      "associationRuleUrlProvenance": ":official-sofofa-cl",
      "associationRuleSourceArticle": "Quiénes Somos",
      "associationRuleSourceQuote": "SOFOFA es una federación gremial con 142 años de historia, que desde sus inicios ha sido la voz del mundo empresarial privado en Chile.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\",\":history\"]",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry51",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[26]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[26]",
      "associationRuleId": "sofofa.membership-size",
      "associationRuleTitle": "SOFOFA states it represents companies linked to the industrial sector and groups more than 7,000 companies, 42 sectoral associations and 21 regional guilds (figures as SOFOFA states them)",
      "associationRuleAssociation": "sofofa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CHL",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.sofofa.cl/somos/",
      "associationRuleUrlProvenance": ":official-sofofa-cl",
      "associationRuleSourceArticle": "Quiénes Somos",
      "associationRuleSourceQuote": "Representamos a las empresas vinculadas al sector industrial y agrupamos a más de 7.000 compañías, 42 asociaciones sectoriales y 21 gremios regionales",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":membership\",\":governance\"]",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry51",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[27]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[27]",
      "associationRuleId": "sofofa.liceos-since-1981",
      "associationRuleTitle": "Since 1981 SOFOFA's Corporación de Capacitación y Empleo has administered technical-professional secondary schools (Liceos SOFOFA) in Chile",
      "associationRuleAssociation": "sofofa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CHL",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.sofofa.cl/ecosistema-sofofa/liceos-sofofa/",
      "associationRuleUrlProvenance": ":official-sofofa-cl",
      "associationRuleSourceArticle": "Ecosistema SOFOFA: Liceos SOFOFA",
      "associationRuleSourceQuote": "Desde 1981, la Corporación de Capacitación y Empleo SOFOFA administra Liceos Técnicos Profesionales en Chile",
      "associationRuleEstablishedDate": "1981",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":education\",\":history\"]",
      "associationRuleDateUnknownBecause": "",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry51",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[28]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[28]",
      "associationRuleId": "sofofa.transparency-section",
      "associationRuleTitle": "SOFOFA's Transparencia section (statute, ethics, constitution, applicable law, annual reports, internal rules) was developed with the support of Chile Transparente",
      "associationRuleAssociation": "sofofa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CHL",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.sofofa.cl/transparencia/",
      "associationRuleUrlProvenance": ":official-sofofa-cl",
      "associationRuleSourceArticle": "Transparencia",
      "associationRuleSourceQuote": "Esta sección ha sido desarrollada con el apoyo de Chile Transparente.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\",\":compliance\"]",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry51",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[29]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-chl-sofofa/data/datascript-tx.edn#item[29]",
      "associationRuleId": "sofofa.public-policy-committee",
      "associationRuleTitle": "SOFOFA's Public Policy Committee sets the principles and strategic guidelines for SOFOFA's participation in public-policy debate",
      "associationRuleAssociation": "sofofa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CHL",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.sofofa.cl/politicas-publicas/",
      "associationRuleUrlProvenance": ":official-sofofa-cl",
      "associationRuleSourceArticle": "Direcciones: Políticas públicas",
      "associationRuleSourceQuote": "El Comité de Políticas Públicas define principios y establece los lineamientos estratégicos para la incidencia de SOFOFA en el debate de políticas públicas",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":policy\",\":governance\"]",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement",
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
            "sofofa.founding-1883-10-07"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Sociedad de Fomento Fabril (SOFOFA) was founded in Santiago de Chile on 7 October 1883 (closing line of SOFOFA's own 2018 Ethics Charter)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "sofofa"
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
            "CHL"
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
            "https://www.sofofa.cl/wp-content/uploads/2025/04/Carta-de-Etica-de-la-Sociedad-de-Fomento-Fabril-2018.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-sofofa-cl"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Carta de Ética de la Sociedad de Fomento Fabril (2018), closing line"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Sociedad de Fomento Fabril Fundada en Santiago de Chile, el 7 de Octubre de 1883"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1883-10-07"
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
            "sofofa.ethics-charter-2018"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "SOFOFA's Ethics Charter (Carta de Ética) is dated 2018 and subjects the private enterprise SOFOFA promotes to ethical principles"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "sofofa"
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
            "CHL"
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
            "https://www.sofofa.cl/wp-content/uploads/2025/04/Carta-de-Etica-de-la-Sociedad-de-Fomento-Fabril-2018.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-sofofa-cl"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Carta de Ética de la Sociedad de Fomento Fabril (2018), preamble"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Carta de Ética de la Sociedad de Fomento Fabril (2018) SOFOFA propicia el desarrollo de la empresa privada en Chile, sujeto a los principios éticos"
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
                  "name": "ethics"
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
            "sofofa.ethics-members-adhere"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "SOFOFA's members adhere to the principles and guidelines of the Ethics Charter"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "sofofa"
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
            "CHL"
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
            "https://www.sofofa.cl/wp-content/uploads/2025/04/Carta-de-Etica-de-la-Sociedad-de-Fomento-Fabril-2018.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-sofofa-cl"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Carta de Ética de la Sociedad de Fomento Fabril (2018), preamble"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Para lograr estos fines, los miembros de la SOFOFA adscribirán a los siguientes principios y lineamientos"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "article-does-not-date-itself"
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
                  "name": "ethics"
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
            "sofofa.ethics-non-discrimination"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Ethics Charter principle 17: always respect the principles of non-arbitrary discrimination by age, sex, race and condition, promoting equal treatment within the company"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "sofofa"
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
            "CHL"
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
            "https://www.sofofa.cl/wp-content/uploads/2025/04/Carta-de-Etica-de-la-Sociedad-de-Fomento-Fabril-2018.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-sofofa-cl"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Carta de Ética de la Sociedad de Fomento Fabril (2018), principle 17"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "17.- Respetar siempre los principios de no discriminación arbitraria, de edad, sexo, raza y condición, promoviendo la igualdad de trato al interior de la empresa"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "article-does-not-date-itself"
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
                  "name": "ethics"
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
            "sofofa.statute-name-domicile"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statute Art. 1: SOFOFA is a private-law legal person named Sociedad de Fomento Fabril Federación Gremial, domiciled in Santiago and governed by Decree-Law 2.757 of 1979"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "sofofa"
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
            "CHL"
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
            "https://www.sofofa.cl/wp-content/uploads/2025/04/Estatutos-SOFOFA.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-sofofa-cl"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatutos 2024, Artículo Primero (Nombre, domicilio y vigencia)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Constituyese una persona jurídica de derecho privado con el nombre de “Sociedad de Fomento Fabril Federación Gremial”, en adelante e indistintamente “la Sociedad” o “SOFOFA”, que tendrá domicilio en la ciudad de Santiago, Región Metropolitana, y se regirá por el Decreto Ley Núm. 2.757 de 1979"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "article-does-not-date-itself"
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
                  "name": "statute"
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
            "sofofa.statute-object"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statute Art. 2: SOFOFA's principal object is to promote industrial and business activity within a framework of ethical principles and values"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "sofofa"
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
            "CHL"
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
            "https://www.sofofa.cl/wp-content/uploads/2025/04/Estatutos-SOFOFA.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-sofofa-cl"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatutos 2024, Artículo Segundo (Objeto de la Sociedad)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "La SOFOFA tiene como objeto principal promover la actividad industrial y empresarial, dentro de un marco de principios y valores éticos"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "article-does-not-date-itself"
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
                  "name": "statute"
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
            "sofofa.statute-member-categories"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statute Art. 4: SOFOFA's members (Socios) are in three categories -- company, institutional and indirect members"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "sofofa"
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
            "CHL"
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
            "https://www.sofofa.cl/wp-content/uploads/2025/04/Estatutos-SOFOFA.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-sofofa-cl"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatutos 2024, Artículo Cuarto (Categorías de Socios)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Los Socios de SOFOFA se clasificarán en las siguientes categorías: A) Socios Empresas; B) Socios Institucionales; y C) Socios Indirectos."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "article-does-not-date-itself"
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
                  "name": "statute"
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
            "sofofa.statute-company-members-by-isic"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statute Art. 5: company members are legal persons whose principal activity falls in named sections of the UN International Standard Industrial Classification (ISIC)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "sofofa"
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
            "CHL"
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
            "https://www.sofofa.cl/wp-content/uploads/2025/04/Estatutos-SOFOFA.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-sofofa-cl"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatutos 2024, Artículo Quinto (Socios Empresa)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Son Socios Empresas las personas jurídicas que realizan, como giro principal, actividades económicas incluidas en las categorías A, división 03, (Pesca y Acuicultura), C (Industrias manufactureras), D (Suministro de Electricidad y Gas), E (Suministro de Agua), H (Transporte y Almacenamiento), J (Información y Comunicación) de la Clasificación Internacional Industrial Uniforme de las Naciones Unidas"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "article-does-not-date-itself"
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
                  "name": "statute"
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
            "sofofa.statute-general-assembly"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statute Art. 34: the General Assembly, formed by company and institutional members, is SOFOFA's highest body"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "sofofa"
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
            "CHL"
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
            "https://www.sofofa.cl/wp-content/uploads/2025/04/Estatutos-SOFOFA.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-sofofa-cl"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatutos 2024, Artículo Trigésimo Cuarto (Asambleas Generales)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "La Asamblea General o “Asamblea” es el órgano superior de la Sociedad y estará conformada por los Socios categorías Empresa e Institucionales"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "article-does-not-date-itself"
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
                  "name": "statute"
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
            "sofofa.statute-ordinary-assembly"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statute Art. 37: the Ordinary General Assembly is held within the second quarter of each year"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "sofofa"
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
            "CHL"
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
            "https://www.sofofa.cl/wp-content/uploads/2025/04/Estatutos-SOFOFA.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-sofofa-cl"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatutos 2024, Artículo Trigésimo Séptimo (Asamblea General Ordinaria)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Dentro del segundo trimestre de cada año, se celebrará la Asamblea General Ordinaria de Socios"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "article-does-not-date-itself"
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
                  "name": "statute"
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
            "sofofa.statute-general-council"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statute Art. 43: the General Council exercises SOFOFA's highest direction, without prejudice to the Executive Committee and the Board"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "sofofa"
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
            "CHL"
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
            "https://www.sofofa.cl/wp-content/uploads/2025/04/Estatutos-SOFOFA.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-sofofa-cl"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatutos 2024, Artículo Cuadragésimo Tercero (Facultades del Consejo General)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "La dirección superior de la Sociedad será ejercida por el Consejo General, sin perjuicio de las facultades que le corresponden al Comité Ejecutivo y la Mesa Directiva."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "article-does-not-date-itself"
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
                  "name": "statute"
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
            "sofofa.statute-elective-councillor-term"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statute Art. 44: elective councillors serve four years and may be re-elected consecutively only twice"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "sofofa"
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
            "CHL"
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
            "https://www.sofofa.cl/wp-content/uploads/2025/04/Estatutos-SOFOFA.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-sofofa-cl"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatutos 2024, Artículo Cuadragésimo Cuarto (Composición del Consejo General y asistencia)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Los Consejeros Electivos durarán cuatro (4) años en sus funciones, y solo podrán ser reelectos dos veces en forma consecutiva"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "article-does-not-date-itself"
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
                  "name": "statute"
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
            "sofofa.statute-half-renewal"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statute Art. 48: elective councillors are renewed by halves, thirty every two years"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "sofofa"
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
            "CHL"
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
            "https://www.sofofa.cl/wp-content/uploads/2025/04/Estatutos-SOFOFA.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-sofofa-cl"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatutos 2024, Artículo Cuadragésimo Octavo (Aspectos generales de la elección de Consejeros Electivos)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Los Consejeros Electivos, representantes de los Socios Empresa, se renovarán por mitades, esto es, en el número de treinta (30), cada dos años."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "article-does-not-date-itself"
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
                  "name": "statute"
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
            "sofofa.statute-president-election"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statute Art. 50: the General Council elects the president from among the elective councillors, every twenty-four months"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "sofofa"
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
            "CHL"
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
            "https://www.sofofa.cl/wp-content/uploads/2025/04/Estatutos-SOFOFA.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-sofofa-cl"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatutos 2024, Artículo Quincuagésimo (Elección de Presidente)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "El Consejo General elegirá de entre sus miembros un presidente(a), que deberá tener la calidad de Consejero Electivo. Dicha elección será realizada cada veinticuatro meses"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "article-does-not-date-itself"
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
                  "name": "statute"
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
            "sofofa.statute-electoral-commission"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statute Art. 51: an autonomous Electoral Commission supervises the elections of elective councillors"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "sofofa"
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
            "CHL"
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
            "https://www.sofofa.cl/wp-content/uploads/2025/04/Estatutos-SOFOFA.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-sofofa-cl"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatutos 2024, Artículo Quincuagésimo Primero (Composición e inhabilidades)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "La Comisión Electoral es una instancia autónoma que ejercerá la supervigilancia y fiscalización de los procesos electorales de Consejeros Electivos."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "article-does-not-date-itself"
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
                  "name": "statute"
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
            "sofofa.statute-executive-committee"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statute Art. 54: the Executive Committee is SOFOFA's principal executive body, carrying out the General Council's and the Board's decisions"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "sofofa"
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
            "CHL"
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
            "https://www.sofofa.cl/wp-content/uploads/2025/04/Estatutos-SOFOFA.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-sofofa-cl"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatutos 2024, Artículo Quincuagésimo Cuarto (Facultades del Comité Ejecutivo)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "El Comité Ejecutivo es el órgano ejecutivo principal de la Sociedad, a cargo de ejecutar las políticas, medidas y acuerdos adoptados por el Consejo General y la Mesa Directiva."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "article-does-not-date-itself"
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
                  "name": "statute"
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
            "sofofa.statute-board-composition"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statute Art. 57: the Board (Mesa Directiva) is formed by the President, the first and second vice-presidents, the secretary general and the general manager (offices only)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "sofofa"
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
            "CHL"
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
            "https://www.sofofa.cl/wp-content/uploads/2025/04/Estatutos-SOFOFA.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-sofofa-cl"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatutos 2024, Artículo Quincuagésimo Séptimo (Composición y funciones de la Mesa Directiva)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Esta instancia estará integrada por el Presidente de SOFOFA, el primer vicepresidente, el segundo vicepresidente, el secretario general y el gerente general de la Sociedad."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "article-does-not-date-itself"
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
                  "name": "statute"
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
            "sofofa.statute-ethics-commission"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statute Art. 64: the Internal Relations and Ethics Commission oversees compliance with the Statute, the Code of Ethics and SOFOFA's regulations and policies"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "sofofa"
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
            "CHL"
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
            "https://www.sofofa.cl/wp-content/uploads/2025/04/Estatutos-SOFOFA.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-sofofa-cl"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatutos 2024, Artículo Sexagésimo Cuarto (Facultades de la Comisión de Relaciones Internas y Ética)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "a) Velar por el cumplimiento de estos Estatutos, Código de Ética y demás reglamentos y políticas generales de SOFOFA."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "article-does-not-date-itself"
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
                  "name": "statute"
                },
                {
                  "$edn": "kw",
                  "name": "ethics"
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
            "sofofa.statute-no-distribution"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statute Art. 66: SOFOFA's income, benefits and surpluses belong to SOFOFA and may in no case be distributed to its members"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "sofofa"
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
            "CHL"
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
            "https://www.sofofa.cl/wp-content/uploads/2025/04/Estatutos-SOFOFA.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-sofofa-cl"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatutos 2024, Artículo Sexagésimo Sexto (Patrimonio social)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Las rentas, beneficios o excedentes pertenecerán a SOFOFA y podrán ser invertidos en bienes muebles, inmuebles, corporales o incorporales, valores o instrumentos financieros y en ningún caso se podrán distribuir a sus afiliados"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "article-does-not-date-itself"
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
                  "name": "statute"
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
            "sofofa.statute-dissolution"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statute Art. 67: on dissolution for any cause, SOFOFA's assets go to the Confederación de la Producción y del Comercio"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "sofofa"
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
            "CHL"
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
            "https://www.sofofa.cl/wp-content/uploads/2025/04/Estatutos-SOFOFA.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-sofofa-cl"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatutos 2024, Artículo Sexagésimo Séptimo (Disolución de la SOFOFA)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Para el caso de disolución de la Sociedad, por cualquier causa, sus bienes se destinarán a la Confederación de la Producción y del Comercio."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "article-does-not-date-itself"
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
                  "name": "statute"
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
            "sofofa.statute-electoral-changes-2025"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statute, first transitory article: the 2024 amendments on electoral processes take effect from the 2025 period"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "sofofa"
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
            "CHL"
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
            "https://www.sofofa.cl/wp-content/uploads/2025/04/Estatutos-SOFOFA.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-sofofa-cl"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatutos 2024, Primero Transitorio (Vigencia)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Las modificaciones que se refieren a procesos eleccionarios comenzarán a regir a partir del periodo 2025."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2025"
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
                  "name": "statute"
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
            "sofofa.registry-number-149"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Subsecretaría de Economía certified on 10 June 2025 that SOFOFA F.G. is entered in the Register of Trade Associations under number 149 and that its legal personality is in force (certificate republished by SOFOFA)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "sofofa"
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
            "CHL"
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
            "https://www.sofofa.cl/wp-content/uploads/2025/06/Certificado-de-Vigencia-de-SOFOFA-F.G._junio-2025.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "ministry-certificate-published-by-sofofa"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Certificado de Vigencia, Folio CERT202510673"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "10-06-2025 La División de Asociatividad y Cooperativas de la Subsecretaría de Economía y Empresa de Menor tamaño certifica que, la entidad denominada SOCIEDAD DE FOMENTO FABRIL FEDERACION GREMIAL, se encuentra inscrita en el Registro de Asociaciones Gremiales con el Número 149 y que su personalidad jurídica se encuentra vigente."
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "association-rule"
            },
            "2025-06-10"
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
            "sofofa.councillor-code-of-conduct"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "SOFOFA's Code of Conduct for Councillors is binding on all of SOFOFA's councillors"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "sofofa"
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
            "CHL"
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
            "https://www.sofofa.cl/wp-content/uploads/2025/06/Codigo-Conducta-Consejeros-.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-sofofa-cl"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Código de Conducta Consejeros, III. Alcance"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "El presente Código de Conducta es de cumplimiento obligatorio para todos los Consejeros de SOFOFA, siendo una obligación inherente al desempeño de sus funciones."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "article-does-not-date-itself"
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
                  "name": "ethics"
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
            "sofofa.ethics-commission-regulation"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Ethics Commission regulation makes the Internal Relations and Ethics Commission the internal body that interprets and enforces the Statute and the Ethics Charter"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "sofofa"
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
            "CHL"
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
            "https://www.sofofa.cl/wp-content/uploads/2025/04/Reglamento-Comision-de-Relaciones-Internas-y-Etica-SOFOFA.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-sofofa-cl"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Reglamento Comisión de Relaciones Internas y Ética, 1.- Fines"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "es un organismo interno de la SOCIEDAD DE FOMENTO FABRIL F.G., en adelante la Sociedad o SFF, que tiene como objetivo interpretar y hacer cumplir los Estatutos y la Carta de Ética del gremio"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "article-does-not-date-itself"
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
                  "name": "ethics"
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
            "sofofa.evolucion-empresarial-2018-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "In April 2018 SOFOFA's Business Evolution Committee issued to its member companies and guilds the Documento Evolución Empresarial, a guide to good business practice"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "sofofa"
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
            "CHL"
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
            "https://www.sofofa.cl/wp-content/uploads/2025/04/Reglamento-Comision-de-Relaciones-Internas-y-Etica-SOFOFA.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-sofofa-cl"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Reglamento Comisión de Relaciones Internas y Ética, 1.- Fines"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "SFF, a través de su Comité de Evolución Empresarial, en abril 2018 puso en conocimiento de sus empresas y gremios asociados el Documento Evolución Empresarial que contiene una guía de mejores prácticas empresariales."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2018-04"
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
                  "name": "ethics"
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
            "sofofa.self-description"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "SOFOFA describes itself as a trade federation with 142 years of history that has been the voice of Chile's private business sector since its beginnings (as SOFOFA states it)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "sofofa"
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
            "CHL"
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
            "https://www.sofofa.cl/somos/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-sofofa-cl"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Quiénes Somos"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "SOFOFA es una federación gremial con 142 años de historia, que desde sus inicios ha sido la voz del mundo empresarial privado en Chile."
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
            "sofofa.membership-size"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "SOFOFA states it represents companies linked to the industrial sector and groups more than 7,000 companies, 42 sectoral associations and 21 regional guilds (figures as SOFOFA states them)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "sofofa"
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
            "CHL"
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
            "https://www.sofofa.cl/somos/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-sofofa-cl"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Quiénes Somos"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Representamos a las empresas vinculadas al sector industrial y agrupamos a más de 7.000 compañías, 42 asociaciones sectoriales y 21 gremios regionales"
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
            "sofofa.liceos-since-1981"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Since 1981 SOFOFA's Corporación de Capacitación y Empleo has administered technical-professional secondary schools (Liceos SOFOFA) in Chile"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "sofofa"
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
            "CHL"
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
            "https://www.sofofa.cl/ecosistema-sofofa/liceos-sofofa/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-sofofa-cl"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Ecosistema SOFOFA: Liceos SOFOFA"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Desde 1981, la Corporación de Capacitación y Empleo SOFOFA administra Liceos Técnicos Profesionales en Chile"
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
                  "name": "education"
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
            "sofofa.transparency-section"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "SOFOFA's Transparencia section (statute, ethics, constitution, applicable law, annual reports, internal rules) was developed with the support of Chile Transparente"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "sofofa"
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
            "CHL"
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
            "https://www.sofofa.cl/transparencia/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-sofofa-cl"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Transparencia"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Esta sección ha sido desarrollada con el apoyo de Chile Transparente."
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
                  "name": "compliance"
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
            "sofofa.public-policy-committee"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "SOFOFA's Public Policy Committee sets the principles and strategic guidelines for SOFOFA's participation in public-policy debate"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "sofofa"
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
            "CHL"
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
            "https://www.sofofa.cl/politicas-publicas/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-sofofa-cl"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Direcciones: Políticas públicas"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "El Comité de Políticas Públicas define principios y establece los lineamientos estratégicos para la incidencia de SOFOFA en el debate de políticas públicas"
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
