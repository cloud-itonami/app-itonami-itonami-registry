// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn",
  "sourceSha256": "0dd1ab6b6ddc125f92271329e0ace1e0daa91803f9da477215a421031101e936",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "DataDatascriptTxEntry70"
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
    "occurrences": 6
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
    "occurrences": 6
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
    "objectApiName": "DataDatascriptTxEntry70",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn#item[0]",
      "associationRuleId": "coparmex.founding-1929",
      "associationRuleTitle": "COPARMEX (Confederación Patronal de la República Mexicana) was born in Mexico City on 26 September 1929",
      "associationRuleAssociation": "coparmex",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "MEX",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://coparmex.org.mx/nuestra-historia/",
      "associationRuleUrlProvenance": ":official-coparmex-org-mx",
      "associationRuleSourceArticle": "Nuestra Historia",
      "associationRuleSourceQuote": "Coparmex nace en la Ciudad de México el 26 de septiembre de 1929",
      "associationRuleEstablishedDate": "1929-09-26",
      "associationRuleDatePrecision": ":day",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\",\":history\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry70",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn#item[1]",
      "associationRuleId": "coparmex.founded-independent-voluntary",
      "associationRuleTitle": "At its founding COPARMEX was conceived as an independent organisation of voluntary affiliation, distinct from the chambers constituted by legal mandate",
      "associationRuleAssociation": "coparmex",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "MEX",
      "associationRuleKind": ":constitution",
      "associationRuleUrl": "https://coparmex.org.mx/nuestra-historia/",
      "associationRuleUrlProvenance": ":official-coparmex-org-mx",
      "associationRuleSourceArticle": "Nuestra Historia",
      "associationRuleSourceQuote": "La novedad era que sería una organización independiente de afiliación voluntaria, distinta las cámaras constituidas por disposición legal.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":constitution\",\":history\"]",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry70",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn#item[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn#item[2]",
      "associationRuleId": "coparmex.employers-union-form",
      "associationRuleTitle": "COPARMEX took the legal form of an employers' union (sindicato patronal), which its founders chose as the form that allowed freedom and autonomy",
      "associationRuleAssociation": "coparmex",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "MEX",
      "associationRuleKind": ":constitution",
      "associationRuleUrl": "https://coparmex.org.mx/nuestra-historia/",
      "associationRuleUrlProvenance": ":official-coparmex-org-mx",
      "associationRuleSourceArticle": "Nuestra Historia (¿Por qué somos un sindicato patronal?)",
      "associationRuleSourceQuote": "nuestros fundadores encontraron en la figura “sindical” la forma jurídica que permitía libertad y autonomía",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":constitution\",\":labor\"]",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry70",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn#item[3]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn#item[3]",
      "associationRuleId": "coparmex.electoral-observer-1989",
      "associationRuleTitle": "In 1989 COPARMEX began work as an electoral observer",
      "associationRuleAssociation": "coparmex",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "MEX",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://coparmex.org.mx/nuestra-historia/",
      "associationRuleUrlProvenance": ":official-coparmex-org-mx",
      "associationRuleSourceArticle": "Nuestra Historia (Liderazgo e incidencia en nuestra historia)",
      "associationRuleSourceQuote": "1989: Trabajos de observación electoral Coparmex inicia trabajos como observador electoral.",
      "associationRuleEstablishedDate": "1989",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\",\":history\",\":policy\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry70",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn#item[4]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn#item[4]",
      "associationRuleId": "coparmex.conacon-2004",
      "associationRuleTitle": "In 2004 the National Taxpayers' Convention (CONACON) was started",
      "associationRuleAssociation": "coparmex",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "MEX",
      "associationRuleKind": ":policy-program",
      "associationRuleUrl": "https://coparmex.org.mx/nuestra-historia/",
      "associationRuleUrlProvenance": ":official-coparmex-org-mx",
      "associationRuleSourceArticle": "Nuestra Historia (Liderazgo e incidencia en nuestra historia)",
      "associationRuleSourceQuote": "2004: Convención Nacional de Contribuyentes Se inicia la Convención Nacional de Contribuyentes (CONACON)",
      "associationRuleEstablishedDate": "2004",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":history\",\":policy\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry70",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn#item[5]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn#item[5]",
      "associationRuleId": "coparmex.dual-training-model-2015",
      "associationRuleTitle": "In 2015 the Mexican Dual Training Model (MMFD), promoted by COPARMEX since 2013, was published as public policy in the DOF",
      "associationRuleAssociation": "coparmex",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "MEX",
      "associationRuleKind": ":policy-program",
      "associationRuleUrl": "https://coparmex.org.mx/nuestra-historia/",
      "associationRuleUrlProvenance": ":official-coparmex-org-mx",
      "associationRuleSourceArticle": "Nuestra Historia (Liderazgo e incidencia en nuestra historia)",
      "associationRuleSourceQuote": "2015: Formación Dual (MMFD) Gracias al impulso de Coparmex desde 2013 como organismo articulador escuela – empresa, el Modelo Mexicano de Formación Dual (MMFD) se publica como política pública en el DOF",
      "associationRuleEstablishedDate": "2015",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":history\",\":policy\",\":labor\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry70",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn#item[6]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn#item[6]",
      "associationRuleId": "coparmex.anticorruption-route-2016",
      "associationRuleTitle": "In 2016 COPARMEX started the Route Against Corruption (Ruta Contra la Corrupción)",
      "associationRuleAssociation": "coparmex",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "MEX",
      "associationRuleKind": ":policy-program",
      "associationRuleUrl": "https://coparmex.org.mx/nuestra-historia/",
      "associationRuleUrlProvenance": ":official-coparmex-org-mx",
      "associationRuleSourceArticle": "Nuestra Historia (Liderazgo e incidencia en nuestra historia)",
      "associationRuleSourceQuote": "2016: Ruta contra la corrupción Coparmex inicia la Ruta Contra la Corrupción.",
      "associationRuleEstablishedDate": "2016",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":history\",\":policy\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry70",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn#item[7]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn#item[7]",
      "associationRuleId": "coparmex.self-description",
      "associationRuleTitle": "COPARMEX describes itself as an independent, non-partisan employers' union of voluntary affiliation that brings together employers of all sizes and sectors",
      "associationRuleAssociation": "coparmex",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "MEX",
      "associationRuleKind": ":constitution",
      "associationRuleUrl": "https://coparmex.org.mx/quienes-somos/",
      "associationRuleUrlProvenance": ":official-coparmex-org-mx",
      "associationRuleSourceArticle": "¿Quiénes somos?",
      "associationRuleSourceQuote": "Somos un sindicato patronal independiente, apartidista y de afiliación voluntaria que reúne a empresarios de todos tamaños y sectores",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":constitution\",\":membership\"]",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry70",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn#item[8]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn#item[8]",
      "associationRuleId": "coparmex.assembly-supreme-organ",
      "associationRuleTitle": "The Assembly is the supreme organ of the Confederation, made up of the affiliated employers' unions, the direct member companies and the associations, and meets at least twice a year",
      "associationRuleAssociation": "coparmex",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "MEX",
      "associationRuleKind": ":organisational-structure",
      "associationRuleUrl": "https://coparmex.org.mx/estructura-nacional/asamblea/",
      "associationRuleUrlProvenance": ":official-coparmex-org-mx",
      "associationRuleSourceArticle": "Estructura Nacional » Asamblea",
      "associationRuleSourceQuote": "La Asamblea es el órgano supremo de la Confederación, está integrada por los Sindicatos Patronales afiliados, las empresas socias directas y las asociaciones. Sesiona al menos 2 veces al año.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry70",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn#item[9]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn#item[9]",
      "associationRuleId": "coparmex.board-of-directors",
      "associationRuleTitle": "The National Board of Directors (Consejo Directivo) is in charge of the public agenda and of ensuring strict compliance with the Confederation's governing documents",
      "associationRuleAssociation": "coparmex",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "MEX",
      "associationRuleKind": ":organisational-structure",
      "associationRuleUrl": "https://coparmex.org.mx/estructura-nacional/consejo-nacional-directivo/",
      "associationRuleUrlProvenance": ":official-coparmex-org-mx",
      "associationRuleSourceArticle": "Estructura Nacional » Consejo Nacional Directivo",
      "associationRuleSourceQuote": "El Consejo Directivo se encarga de la agenda pública y de velar por el estricto cumplimiento a los documentos rectores de la Confederación",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry70",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn#item[10]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn#item[10]",
      "associationRuleId": "coparmex.executive-commission",
      "associationRuleTitle": "The Executive Commission is responsible for the proper running of the Confederation, ensuring operational continuity and financial sustainability",
      "associationRuleAssociation": "coparmex",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "MEX",
      "associationRuleKind": ":organisational-structure",
      "associationRuleUrl": "https://coparmex.org.mx/estructura-nacional/comision-ejecutiva/",
      "associationRuleUrlProvenance": ":official-coparmex-org-mx",
      "associationRuleSourceArticle": "Estructura Nacional » Comisión Ejecutiva",
      "associationRuleSourceQuote": "La Comisión Ejecutiva es el órgano responsable de la buena marcha de la Confederación conduciendo las acciones de sus voluntarios y profesionales a cargo de ello, y asegurando continuidad operativa y la sustentabilidad financiera de la Confederación.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry70",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn#item[11]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn#item[11]",
      "associationRuleId": "coparmex.federations-registered-with-stps",
      "associationRuleTitle": "COPARMEX federations are union bodies with their own legal personality, to be registered only at the Confederation's instance and before the Ministry of Labour and Social Welfare (STPS)",
      "associationRuleAssociation": "coparmex",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "MEX",
      "associationRuleKind": ":constitution",
      "associationRuleUrl": "https://coparmex.org.mx/estructura-nacional/federaciones/",
      "associationRuleUrlProvenance": ":official-coparmex-org-mx",
      "associationRuleSourceArticle": "Estructura Nacional » Federaciones y Centros Empresariales",
      "associationRuleSourceQuote": "Las Federaciones deberán registrarse únicamente a instancia de la Confederación y ante la Secretaria del Trabajo y Previsión Social",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\",\":labor\",\":statute\"]",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry70",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn#item[12]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn#item[12]",
      "associationRuleId": "coparmex.71-centres-14-federations",
      "associationRuleTitle": "COPARMEX states that its 71 Business Centres, grouped in 14 Federations, form its local representation across the country",
      "associationRuleAssociation": "coparmex",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "MEX",
      "associationRuleKind": ":organisational-structure",
      "associationRuleUrl": "https://coparmex.org.mx/coparmex-en-tu-estado/",
      "associationRuleUrlProvenance": ":official-coparmex-org-mx",
      "associationRuleSourceArticle": "Coparmex en tu Estado",
      "associationRuleSourceQuote": "Nuestros 71 Centros Empresariales, reunidos a través de 14 Federaciones a lo largo y ancho de la República, conforman la representación local y la fuerza nacional de la Confederación.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\",\":membership\"]",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry70",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn#item[13]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn#item[13]",
      "associationRuleId": "coparmex.21-working-commissions",
      "associationRuleTitle": "COPARMEX states that it currently has 21 national Working Commissions (Comisiones de Trabajo)",
      "associationRuleAssociation": "coparmex",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "MEX",
      "associationRuleKind": ":organisational-structure",
      "associationRuleUrl": "https://coparmex.org.mx/estructura-nacional/comisiones-de-trabajo/",
      "associationRuleUrlProvenance": ":official-coparmex-org-mx",
      "associationRuleSourceArticle": "Estructura Nacional » Comisiones de Trabajo",
      "associationRuleSourceQuote": "Actualmente a nivel nacional, Coparmex cuenta con 21 Comisiones de Trabajo",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\",\":policy\"]",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry70",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn#item[14]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn#item[14]",
      "associationRuleId": "coparmex.statutes-under-federal-labour-law",
      "associationRuleTitle": "COPARMEX's statutes determine the functions, obligations and rights of the members of the Confederation, in accordance with the Federal Labour Law; the page gives their last reform as 12/6/25",
      "associationRuleAssociation": "coparmex",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "MEX",
      "associationRuleKind": ":constitution",
      "associationRuleUrl": "https://coparmex.org.mx/documentos-base/",
      "associationRuleUrlProvenance": ":official-coparmex-org-mx",
      "associationRuleSourceArticle": "Documentos Base (Estatutos de la Confederación Patronal de la República Mexicana)",
      "associationRuleSourceQuote": "atendiendo lo que establece la Ley Federal del Trabajo, respetando nuestra autonomía. Vigentes y actualizados, última reforma 12/6/25",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":constitution\",\":statute\",\":labor\"]",
      "associationRuleDateUnknownBecause": ":source-writes-two-digit-year-in-short-numeric-form"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry70",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn#item[15]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn#item[15]",
      "associationRuleId": "coparmex.transparency-committee-2016",
      "associationRuleTitle": "COPARMEX's Transparency Committee was constituted by an act of integration dated 9 September 2016",
      "associationRuleAssociation": "coparmex",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "MEX",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://coparmex.org.mx/transparencia/",
      "associationRuleUrlProvenance": ":official-coparmex-org-mx",
      "associationRuleSourceArticle": "Transparencia (Comité de Transparencia, Actas de Comité)",
      "associationRuleSourceQuote": "Acta de integración de comité de transparencia – 9 de septiembre de 2016",
      "associationRuleEstablishedDate": "2016-09-09",
      "associationRuleDatePrecision": ":day",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\",\":statute\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry70",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn#item[16]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn#item[16]",
      "associationRuleId": "coparmex.membership-36000",
      "associationRuleTitle": "COPARMEX states that it has more than 36,000 member employers, responsible for 30% of GDP and 4.8 million formal jobs",
      "associationRuleAssociation": "coparmex",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "MEX",
      "associationRuleKind": ":membership-rule",
      "associationRuleUrl": "https://coparmex.org.mx/ser-socio-coparmex/",
      "associationRuleUrlProvenance": ":official-coparmex-org-mx",
      "associationRuleSourceArticle": "Ser Socio Coparmex",
      "associationRuleSourceQuote": "Los más de 36,000 empresarios socios en todo el país, responsables del 30% del PIB y de 4.8 millones de empleos formales en el territorio nacional",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":membership\"]",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry70",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn#item[17]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-mex-coparmex/data/datascript-tx.edn#item[17]",
      "associationRuleId": "coparmex.international-peer-organisations",
      "associationRuleTitle": "COPARMEX states that it collaborates with counterpart employers' organisations abroad, naming MEDEF (France), BDI (Germany), UCCAEP (Costa Rica), ANDI (Colombia), CEOE (Spain) and AOTS (Japan)",
      "associationRuleAssociation": "coparmex",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "MEX",
      "associationRuleKind": ":international-affiliation",
      "associationRuleUrl": "https://coparmex.org.mx/representacion-nacional-e-internacional/",
      "associationRuleUrlProvenance": ":official-coparmex-org-mx",
      "associationRuleSourceArticle": "Representación Nacional e Internacional (Representación internacional)",
      "associationRuleSourceQuote": "desarrollamos una importante vinculación y colaboración con organismos empresariales homólogas a COPARMEX en otros países del mundo, como por ejemplo: MEDEF (Francia), BDI (Alemania), UCCAEP (Costa Rica), ANDI (Colombia), CEOE (España), AOTS (Japón).",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":international\"]",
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
            "coparmex.founding-1929"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "COPARMEX (Confederación Patronal de la República Mexicana) was born in Mexico City on 26 September 1929"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "coparmex"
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
            "MEX"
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
            "https://coparmex.org.mx/nuestra-historia/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-coparmex-org-mx"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Nuestra Historia"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Coparmex nace en la Ciudad de México el 26 de septiembre de 1929"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1929-09-26"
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
            "coparmex.founded-independent-voluntary"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "At its founding COPARMEX was conceived as an independent organisation of voluntary affiliation, distinct from the chambers constituted by legal mandate"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "coparmex"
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
            "MEX"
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
            "https://coparmex.org.mx/nuestra-historia/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-coparmex-org-mx"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Nuestra Historia"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "La novedad era que sería una organización independiente de afiliación voluntaria, distinta las cámaras constituidas por disposición legal."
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
            "coparmex.employers-union-form"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "COPARMEX took the legal form of an employers' union (sindicato patronal), which its founders chose as the form that allowed freedom and autonomy"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "coparmex"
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
            "MEX"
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
            "https://coparmex.org.mx/nuestra-historia/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-coparmex-org-mx"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Nuestra Historia (¿Por qué somos un sindicato patronal?)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "nuestros fundadores encontraron en la figura “sindical” la forma jurídica que permitía libertad y autonomía"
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
            "coparmex.electoral-observer-1989"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "In 1989 COPARMEX began work as an electoral observer"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "coparmex"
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
            "MEX"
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
            "https://coparmex.org.mx/nuestra-historia/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-coparmex-org-mx"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Nuestra Historia (Liderazgo e incidencia en nuestra historia)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "1989: Trabajos de observación electoral Coparmex inicia trabajos como observador electoral."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1989"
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
            "coparmex.conacon-2004"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "In 2004 the National Taxpayers' Convention (CONACON) was started"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "coparmex"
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
            "MEX"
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
            "https://coparmex.org.mx/nuestra-historia/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-coparmex-org-mx"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Nuestra Historia (Liderazgo e incidencia en nuestra historia)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "2004: Convención Nacional de Contribuyentes Se inicia la Convención Nacional de Contribuyentes (CONACON)"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2004"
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
            "coparmex.dual-training-model-2015"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "In 2015 the Mexican Dual Training Model (MMFD), promoted by COPARMEX since 2013, was published as public policy in the DOF"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "coparmex"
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
            "MEX"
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
            "https://coparmex.org.mx/nuestra-historia/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-coparmex-org-mx"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Nuestra Historia (Liderazgo e incidencia en nuestra historia)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "2015: Formación Dual (MMFD) Gracias al impulso de Coparmex desde 2013 como organismo articulador escuela – empresa, el Modelo Mexicano de Formación Dual (MMFD) se publica como política pública en el DOF"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2015"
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
            "coparmex.anticorruption-route-2016"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "In 2016 COPARMEX started the Route Against Corruption (Ruta Contra la Corrupción)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "coparmex"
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
            "MEX"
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
            "https://coparmex.org.mx/nuestra-historia/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-coparmex-org-mx"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Nuestra Historia (Liderazgo e incidencia en nuestra historia)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "2016: Ruta contra la corrupción Coparmex inicia la Ruta Contra la Corrupción."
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
            "coparmex.self-description"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "COPARMEX describes itself as an independent, non-partisan employers' union of voluntary affiliation that brings together employers of all sizes and sectors"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "coparmex"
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
            "MEX"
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
            "https://coparmex.org.mx/quienes-somos/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-coparmex-org-mx"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "¿Quiénes somos?"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Somos un sindicato patronal independiente, apartidista y de afiliación voluntaria que reúne a empresarios de todos tamaños y sectores"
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
            "coparmex.assembly-supreme-organ"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Assembly is the supreme organ of the Confederation, made up of the affiliated employers' unions, the direct member companies and the associations, and meets at least twice a year"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "coparmex"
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
            "MEX"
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
            "https://coparmex.org.mx/estructura-nacional/asamblea/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-coparmex-org-mx"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estructura Nacional » Asamblea"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "La Asamblea es el órgano supremo de la Confederación, está integrada por los Sindicatos Patronales afiliados, las empresas socias directas y las asociaciones. Sesiona al menos 2 veces al año."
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
            "coparmex.board-of-directors"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The National Board of Directors (Consejo Directivo) is in charge of the public agenda and of ensuring strict compliance with the Confederation's governing documents"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "coparmex"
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
            "MEX"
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
            "https://coparmex.org.mx/estructura-nacional/consejo-nacional-directivo/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-coparmex-org-mx"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estructura Nacional » Consejo Nacional Directivo"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "El Consejo Directivo se encarga de la agenda pública y de velar por el estricto cumplimiento a los documentos rectores de la Confederación"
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
            "coparmex.executive-commission"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Executive Commission is responsible for the proper running of the Confederation, ensuring operational continuity and financial sustainability"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "coparmex"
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
            "MEX"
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
            "https://coparmex.org.mx/estructura-nacional/comision-ejecutiva/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-coparmex-org-mx"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estructura Nacional » Comisión Ejecutiva"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "La Comisión Ejecutiva es el órgano responsable de la buena marcha de la Confederación conduciendo las acciones de sus voluntarios y profesionales a cargo de ello, y asegurando continuidad operativa y la sustentabilidad financiera de la Confederación."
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
            "coparmex.federations-registered-with-stps"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "COPARMEX federations are union bodies with their own legal personality, to be registered only at the Confederation's instance and before the Ministry of Labour and Social Welfare (STPS)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "coparmex"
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
            "MEX"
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
            "https://coparmex.org.mx/estructura-nacional/federaciones/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-coparmex-org-mx"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estructura Nacional » Federaciones y Centros Empresariales"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Las Federaciones deberán registrarse únicamente a instancia de la Confederación y ante la Secretaria del Trabajo y Previsión Social"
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
                  "name": "labor"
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
            "coparmex.71-centres-14-federations"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "COPARMEX states that its 71 Business Centres, grouped in 14 Federations, form its local representation across the country"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "coparmex"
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
            "MEX"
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
            "https://coparmex.org.mx/coparmex-en-tu-estado/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-coparmex-org-mx"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Coparmex en tu Estado"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Nuestros 71 Centros Empresariales, reunidos a través de 14 Federaciones a lo largo y ancho de la República, conforman la representación local y la fuerza nacional de la Confederación."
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
            "coparmex.21-working-commissions"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "COPARMEX states that it currently has 21 national Working Commissions (Comisiones de Trabajo)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "coparmex"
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
            "MEX"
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
            "https://coparmex.org.mx/estructura-nacional/comisiones-de-trabajo/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-coparmex-org-mx"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estructura Nacional » Comisiones de Trabajo"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Actualmente a nivel nacional, Coparmex cuenta con 21 Comisiones de Trabajo"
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
            "coparmex.statutes-under-federal-labour-law"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "COPARMEX's statutes determine the functions, obligations and rights of the members of the Confederation, in accordance with the Federal Labour Law; the page gives their last reform as 12/6/25"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "coparmex"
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
            "MEX"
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
            "https://coparmex.org.mx/documentos-base/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-coparmex-org-mx"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Documentos Base (Estatutos de la Confederación Patronal de la República Mexicana)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "atendiendo lo que establece la Ley Federal del Trabajo, respetando nuestra autonomía. Vigentes y actualizados, última reforma 12/6/25"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "source-writes-two-digit-year-in-short-numeric-form"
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
            "coparmex.transparency-committee-2016"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "COPARMEX's Transparency Committee was constituted by an act of integration dated 9 September 2016"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "coparmex"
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
            "MEX"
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
            "https://coparmex.org.mx/transparencia/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-coparmex-org-mx"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Transparencia (Comité de Transparencia, Actas de Comité)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Acta de integración de comité de transparencia – 9 de septiembre de 2016"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2016-09-09"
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
            "coparmex.membership-36000"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "COPARMEX states that it has more than 36,000 member employers, responsible for 30% of GDP and 4.8 million formal jobs"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "coparmex"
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
            "MEX"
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
            "https://coparmex.org.mx/ser-socio-coparmex/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-coparmex-org-mx"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Ser Socio Coparmex"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Los más de 36,000 empresarios socios en todo el país, responsables del 30% del PIB y de 4.8 millones de empleos formales en el territorio nacional"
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
            "coparmex.international-peer-organisations"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "COPARMEX states that it collaborates with counterpart employers' organisations abroad, naming MEDEF (France), BDI (Germany), UCCAEP (Costa Rica), ANDI (Colombia), CEOE (Spain) and AOTS (Japan)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "coparmex"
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
            "MEX"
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
            "https://coparmex.org.mx/representacion-nacional-e-internacional/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-coparmex-org-mx"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Representación Nacional e Internacional (Representación internacional)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "desarrollamos una importante vinculación y colaboración con organismos empresariales homólogas a COPARMEX en otros países del mundo, como por ejemplo: MEDEF (Francia), BDI (Alemania), UCCAEP (Costa Rica), ANDI (Colombia), CEOE (España), AOTS (Japón)."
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
