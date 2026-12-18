// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-arg-uia/data/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-arg-uia/data/datascript-tx.edn",
  "sourceSha256": "88e966c2171b26d8672558e4b020aba0faaadb308f520484c4f1505b98ea3fd8",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "DataDatascriptTxEntry46"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":association-rule/association",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "association",
    "osdkProperty": "associationRuleAssociation",
    "occurrences": 23
  },
  {
    "ednKey": ":association-rule/country",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "country",
    "osdkProperty": "associationRuleCountry",
    "occurrences": 23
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
    "occurrences": 12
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
    "occurrences": 23
  },
  {
    "ednKey": ":association-rule/isic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "isic",
    "osdkProperty": "associationRuleIsic",
    "occurrences": 23
  },
  {
    "ednKey": ":association-rule/kind",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "kind",
    "osdkProperty": "associationRuleKind",
    "occurrences": 23
  },
  {
    "ednKey": ":association-rule/retrieved-at",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "retrieved-at",
    "osdkProperty": "associationRuleRetrievedAt",
    "occurrences": 23
  },
  {
    "ednKey": ":association-rule/source-article",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "source-article",
    "osdkProperty": "associationRuleSourceArticle",
    "occurrences": 23
  },
  {
    "ednKey": ":association-rule/source-quote",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "source-quote",
    "osdkProperty": "associationRuleSourceQuote",
    "occurrences": 23
  },
  {
    "ednKey": ":association-rule/title",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "title",
    "osdkProperty": "associationRuleTitle",
    "occurrences": 23
  },
  {
    "ednKey": ":association-rule/topic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "topic",
    "osdkProperty": "associationRuleTopic",
    "occurrences": 23
  },
  {
    "ednKey": ":association-rule/url",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url",
    "osdkProperty": "associationRuleUrl",
    "occurrences": 23
  },
  {
    "ednKey": ":association-rule/url-provenance",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url-provenance",
    "osdkProperty": "associationRuleUrlProvenance",
    "occurrences": 23
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "DataDatascriptTxEntry46",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[0]",
      "associationRuleId": "uia.founding-1887-02-07",
      "associationRuleTitle": "Unión Industrial Argentina (UIA) founded 7 February 1887 at an assembly of 900 people (Argentine government founding-day note; the July uia.org.ar '130 años' citation now answers 404)",
      "associationRuleAssociation": "uia",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ARG",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.argentina.gob.ar/noticias/7-de-febrero-fundacion-de-la-union-industrial-argentina",
      "associationRuleUrlProvenance": ":government-argentina-gob-ar",
      "associationRuleSourceArticle": "argentina.gob.ar Noticias, '7 de Febrero - Fundación de la Unión Industrial Argentina', first sentence",
      "associationRuleSourceQuote": "Un 7 de febrero de 1887, con la celebración de una asamblea que convocó a 900 personas, se dio origen a la Unión Industrial Argentina",
      "associationRuleEstablishedDate": "1887-02-07",
      "associationRuleDatePrecision": ":day",
      "associationRuleRetrievedAt": "2026-09-25",
      "associationRuleTopic": "[\":history\",\":governance\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry46",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[1]",
      "associationRuleId": "uia.first-own-headquarters-1913",
      "associationRuleTitle": "UIA inaugurated its first own headquarters, at Cangallo 2461 (today Presidente Perón), Buenos Aires, on 27 September 1913 (es.wikipedia.org -- a secondary source)",
      "associationRuleAssociation": "uia",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ARG",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://es.wikipedia.org/wiki/Uni%C3%B3n_Industrial_Argentina",
      "associationRuleUrlProvenance": ":wikipedia-es",
      "associationRuleSourceArticle": "es.wikipedia.org 'Unión Industrial Argentina', Historia section",
      "associationRuleSourceQuote": "El 27 de setiembre de 1913, la UIA inaugura su primera sede propia, que estaba ubicada en la calle Cangallo 2461, hoy Presidente Perón",
      "associationRuleEstablishedDate": "1913-09-27",
      "associationRuleDatePrecision": ":day",
      "associationRuleRetrievedAt": "2026-09-25",
      "associationRuleTopic": "[\":history\",\":governance\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry46",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[2]",
      "associationRuleId": "uia.industrial-policy-since-1887",
      "associationRuleTitle": "UIA states it has promoted policies for a strong, federal and competitive industrial model since 1887",
      "associationRuleAssociation": "uia",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ARG",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uia.org.ar/uia/que-es-la-uia/",
      "associationRuleUrlProvenance": ":official-uia-org-ar",
      "associationRuleSourceArticle": "¿Qué es la UIA? page, opening statement",
      "associationRuleSourceQuote": "Desde 1887, promovemos políticas para alcanzar un modelo industrial fuerte, federal y competitivo",
      "associationRuleEstablishedDate": "1887",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-25",
      "associationRuleTopic": "[\":history\",\":policy\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry46",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[3]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[3]",
      "associationRuleId": "uia.member-network",
      "associationRuleTitle": "UIA groups and represents the industrial sector through a network of more than 1100 companies, sectoral and regional chambers, and industrial associations",
      "associationRuleAssociation": "uia",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ARG",
      "associationRuleKind": ":membership-program",
      "associationRuleUrl": "https://uia.org.ar/uia/que-es-la-uia/",
      "associationRuleUrlProvenance": ":official-uia-org-ar",
      "associationRuleSourceArticle": "¿Qué es la UIA? page, Presentación",
      "associationRuleSourceQuote": "Nucleamos y representamos a todos los actores del entramado productivo a través de una red conformada por más de 1100 empresas, cámaras sectoriales y regionales, y asociaciones industriales",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-25",
      "associationRuleTopic": "[\":membership\",\":governance\"]",
      "associationRuleDateUnknownBecause": ":page-states-no-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry46",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[4]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[4]",
      "associationRuleId": "uia.technical-departments",
      "associationRuleTitle": "UIA organises the follow-up of its technical agenda into departments and working commissions staffed by professionals and representatives of member chambers and companies",
      "associationRuleAssociation": "uia",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ARG",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uia.org.ar/departamentos/",
      "associationRuleUrlProvenance": ":official-uia-org-ar",
      "associationRuleSourceArticle": "Departamentos page, '¿Qué son los departamentos técnicos?'",
      "associationRuleSourceQuote": "Integramos equipos de profesionales y representantes de nuestras cámaras y empresas socias, a través de los que organizamos en departamentos y comisiones de trabajo el seguimiento de la agenda técnica",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-25",
      "associationRuleTopic": "[\":governance\",\":membership\"]",
      "associationRuleDateUnknownBecause": ":page-states-no-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry46",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[5]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[5]",
      "associationRuleId": "uia.technical-representation",
      "associationRuleTitle": "UIA represents industry technically in bodies convened by the national Executive and Congress",
      "associationRuleAssociation": "uia",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ARG",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uia.org.ar/departamentos/",
      "associationRuleUrlProvenance": ":official-uia-org-ar",
      "associationRuleSourceArticle": "Departamentos page, '¿Qué son los departamentos técnicos?'",
      "associationRuleSourceQuote": "También representamos técnicamente a la industria en espacios de representación convocados por el Poder Ejecutivo y el Congreso Nacional",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-25",
      "associationRuleTopic": "[\":governance\",\":policy\"]",
      "associationRuleDateUnknownBecause": ":page-states-no-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry46",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[6]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[6]",
      "associationRuleId": "uia.ceu-research-centre",
      "associationRuleTitle": "The Centro de Estudios UIA (CEU) is UIA's analysis, research and knowledge-generation unit",
      "associationRuleAssociation": "uia",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ARG",
      "associationRuleKind": ":research-program",
      "associationRuleUrl": "https://uia.org.ar/centro-de-estudios/que-es-el-ceu/",
      "associationRuleUrlProvenance": ":official-uia-org-ar",
      "associationRuleSourceArticle": "¿Qué es el CEU? page, Presentación",
      "associationRuleSourceQuote": "El Centro de Estudios de la Unión Industrial Argentina (CEU) es el espacio de análisis, investigación y generación de conocimiento de la UIA",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-25",
      "associationRuleTopic": "[\":research\"]",
      "associationRuleDateUnknownBecause": ":page-states-no-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry46",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[7]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[7]",
      "associationRuleId": "uia.environment-department",
      "associationRuleTitle": "UIA: Its Environment and Sustainable Development department analyses environmental legislation in force and bills from the Executive and Legislature",
      "associationRuleAssociation": "uia",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ARG",
      "associationRuleKind": ":department",
      "associationRuleUrl": "https://uia.org.ar/departamentos/ambiente-y-desarrollo-sustentable/",
      "associationRuleUrlProvenance": ":official-uia-org-ar",
      "associationRuleSourceArticle": "Department page 'ambiente-y-desarrollo-sustentable', Presentación",
      "associationRuleSourceQuote": "Analizamos el alcance de la legislación ambiental vigente y de los proyectos propuestos por los Poderes Ejecutivo y Legislativo teniendo en cuenta la aplicabilidad y el costo-beneficio",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-25",
      "associationRuleTopic": "[\":environment\",\":policy\"]",
      "associationRuleDateUnknownBecause": ":page-states-no-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry46",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[8]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[8]",
      "associationRuleId": "uia.trade-department",
      "associationRuleTitle": "UIA: Its Trade and International Negotiations department monitors trade negotiations and analyses their impact on industry",
      "associationRuleAssociation": "uia",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ARG",
      "associationRuleKind": ":department",
      "associationRuleUrl": "https://uia.org.ar/departamentos/comercio-y-negociaciones-internacionales/",
      "associationRuleUrlProvenance": ":official-uia-org-ar",
      "associationRuleSourceArticle": "Department page 'comercio-y-negociaciones-internacionales', Presentación",
      "associationRuleSourceQuote": "Monitoreamos el avance de negociaciones comerciales y analizamos su impacto, desafíos y oportunidades para el sector industrial y nuestras cadenas de valor",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-25",
      "associationRuleTopic": "[\":trade\"]",
      "associationRuleDateUnknownBecause": ":page-states-no-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry46",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[9]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[9]",
      "associationRuleId": "uia.tax-department",
      "associationRuleTitle": "UIA: Its Tax Policy department promotes tax simplification with incentives for compliance and fair competition",
      "associationRuleAssociation": "uia",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ARG",
      "associationRuleKind": ":department",
      "associationRuleUrl": "https://uia.org.ar/departamentos/poltica-tributaria/",
      "associationRuleUrlProvenance": ":official-uia-org-ar",
      "associationRuleSourceArticle": "Department page 'poltica-tributaria', Presentación",
      "associationRuleSourceQuote": "Promovemos la simplificación y agilidad tributaria, con incentivos al cumplimiento y la competencia leal",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-25",
      "associationRuleTopic": "[\":tax\",\":compliance\"]",
      "associationRuleDateUnknownBecause": ":page-states-no-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry46",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[10]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[10]",
      "associationRuleId": "uia.social-policy-department",
      "associationRuleTitle": "UIA: Its Social Policy department promotes the productivity agenda within tripartite social dialogue",
      "associationRuleAssociation": "uia",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ARG",
      "associationRuleKind": ":department",
      "associationRuleUrl": "https://uia.org.ar/departamentos/poltica-social/",
      "associationRuleUrlProvenance": ":official-uia-org-ar",
      "associationRuleSourceArticle": "Department page 'poltica-social', Presentación",
      "associationRuleSourceQuote": "Promovemos la agenda de productividad en el marco del diálogo social tripartito",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-25",
      "associationRuleTopic": "[\":labor\"]",
      "associationRuleDateUnknownBecause": ":page-states-no-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry46",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[11]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[11]",
      "associationRuleId": "uia.parliamentary-department",
      "associationRuleTitle": "UIA: Its Parliamentary Relations department monitors and analyses draft bills of interest to the productive sector",
      "associationRuleAssociation": "uia",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ARG",
      "associationRuleKind": ":department",
      "associationRuleUrl": "https://uia.org.ar/departamentos/relaciones-parlamentarias/",
      "associationRuleUrlProvenance": ":official-uia-org-ar",
      "associationRuleSourceArticle": "Department page 'relaciones-parlamentarias', Presentación",
      "associationRuleSourceQuote": "Monitoreamos y analizamos en forma temprana los anteproyectos y proyectos de ley de interés para contribuir al diseño de la legislación vinculada al sector productivo",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-25",
      "associationRuleTopic": "[\":policy\"]",
      "associationRuleDateUnknownBecause": ":page-states-no-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry46",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[12]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[12]",
      "associationRuleId": "uia.energy-department",
      "associationRuleTitle": "UIA: Its Energy department monitors regulatory change and energy-infrastructure investment and its impact on industrial users",
      "associationRuleAssociation": "uia",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ARG",
      "associationRuleKind": ":department",
      "associationRuleUrl": "https://uia.org.ar/departamentos/energa/",
      "associationRuleUrlProvenance": ":official-uia-org-ar",
      "associationRuleSourceArticle": "Department page 'energa', Presentación",
      "associationRuleSourceQuote": "Monitoreamos los cambios normativos y los procesos de inversión y desarrollo de infraestructura del sector energético",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-25",
      "associationRuleTopic": "[\":energy\",\":policy\"]",
      "associationRuleDateUnknownBecause": ":page-states-no-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry46",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[13]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[13]",
      "associationRuleId": "uia.sme-department",
      "associationRuleTitle": "UIA: Its Pymi and Regional Development department promotes a simplified regulatory framework for SMEs",
      "associationRuleAssociation": "uia",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ARG",
      "associationRuleKind": ":department",
      "associationRuleUrl": "https://uia.org.ar/departamentos/pymi-y-desarrollo-regional/",
      "associationRuleUrlProvenance": ":official-uia-org-ar",
      "associationRuleSourceArticle": "Department page 'pymi-y-desarrollo-regional', Presentación",
      "associationRuleSourceQuote": "Promovemos la generación de un marco normativo simplificado para las pymes, incentivos para las inversiones y mayores instrumentos de financiamiento volcados a este segmento",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-25",
      "associationRuleTopic": "[\":sme\",\":policy\"]",
      "associationRuleDateUnknownBecause": ":page-states-no-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry46",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[14]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[14]",
      "associationRuleId": "uia.education-department",
      "associationRuleTitle": "UIA: Its Education, Technology and Productive Innovation department promotes links between education and business, centred on vocational training",
      "associationRuleAssociation": "uia",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ARG",
      "associationRuleKind": ":department",
      "associationRuleUrl": "https://uia.org.ar/departamentos/educacin-tecnologa-e-innovacin-productiva/",
      "associationRuleUrlProvenance": ":official-uia-org-ar",
      "associationRuleSourceArticle": "Department page 'educacin-tecnologa-e-innovacin-productiva', Presentación",
      "associationRuleSourceQuote": "Generamos iniciativas y propuestas para promover el vínculo entre el ámbito educativo y empresarial, con eje en la formación profesional",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-25",
      "associationRuleTopic": "[\":education\"]",
      "associationRuleDateUnknownBecause": ":page-states-no-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry46",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[15]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[15]",
      "associationRuleId": "uia.dia-de-la-industria-since-1941",
      "associationRuleTitle": "Argentina's Día de la Industria, which UIA celebrates yearly, commemorates the first export from the port of Buenos Aires in 1587 and since 1941 honours those in the productive sector",
      "associationRuleAssociation": "uia",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ARG",
      "associationRuleKind": ":observance",
      "associationRuleUrl": "https://uia.org.ar/uia/agenda/dia-de-la-industria/",
      "associationRuleUrlProvenance": ":official-uia-org-ar",
      "associationRuleSourceArticle": "Agenda page 'Día de la Industria'",
      "associationRuleSourceQuote": "una fecha que conmemora la primera exportación realizada desde el puerto de Buenos Aires en 1587 y que desde 1941, rinde homenaje al trabajo de quienes forman parte del entramado productivo argentino",
      "associationRuleEstablishedDate": "1941",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-25",
      "associationRuleTopic": "[\":history\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry46",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[16]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[16]",
      "associationRuleId": "uia.junta-directiva-2026-08-25",
      "associationRuleTitle": "UIA's Junta Directiva met on 25 August 2026 to address the industrial agenda and the economic situation",
      "associationRuleAssociation": "uia",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ARG",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uia.org.ar/uia/novedades/se-reunio-la-junta-directiva-de-la-uia/",
      "associationRuleUrlProvenance": ":official-uia-org-ar",
      "associationRuleSourceArticle": "Novedades post 'se-reunio-la-junta-directiva-de-la-uia', dateline",
      "associationRuleSourceQuote": "Buenos Aires, 25 de agosto de 2026. La Junta Directiva de la Unión Industrial Argentina (UIA) se reunió este martes para abordar la agenda industrial y analizar la coyuntura económica",
      "associationRuleEstablishedDate": "2026-08-25",
      "associationRuleDatePrecision": ":day",
      "associationRuleRetrievedAt": "2026-09-25",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry46",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[17]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[17]",
      "associationRuleId": "uia.packaging-law-commitment-2026-05-20",
      "associationRuleTitle": "On 20 May 2026 UIA led 13 business chambers in signing a sectoral commitment to promote a national packaging-management law",
      "associationRuleAssociation": "uia",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ARG",
      "associationRuleKind": ":policy-position",
      "associationRuleUrl": "https://uia.org.ar/uia/novedades/la-uia-y-13-camaras-sectoriales-firmaron-un-compro/",
      "associationRuleUrlProvenance": ":official-uia-org-ar",
      "associationRuleSourceArticle": "Novedades post 'la-uia-y-13-camaras-sectoriales-firmaron-un-compro', dateline",
      "associationRuleSourceQuote": "20 de mayo de 2026. La Unión Industrial Argentina (UIA) encabezó hoy la firma de un compromiso sectorial sin precedentes junto a 13 cámaras empresarias representativas de toda la cadena de valor de los envases, con el objetivo de promover la sanción de una Ley Nacional de Gestión Integral de Envases",
      "associationRuleEstablishedDate": "2026-05-20",
      "associationRuleDatePrecision": ":day",
      "associationRuleRetrievedAt": "2026-09-25",
      "associationRuleTopic": "[\":environment\",\":policy\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry46",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[18]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[18]",
      "associationRuleId": "uia.labor-modernization-law-2026-03-31",
      "associationRuleTitle": "On 31 March 2026 UIA expressed concern at the precautionary suspension of 82 articles of Labour Modernization Law 27.802",
      "associationRuleAssociation": "uia",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ARG",
      "associationRuleKind": ":policy-position",
      "associationRuleUrl": "https://uia.org.ar/uia/novedades/la-uia-llama-a-preservar-la-vigencia-de-la-ley-de/",
      "associationRuleUrlProvenance": ":official-uia-org-ar",
      "associationRuleSourceArticle": "Novedades post 'la-uia-llama-a-preservar-la-vigencia-de-la-ley-de', dateline",
      "associationRuleSourceQuote": "31 de marzo de 2026. La Unión Industrial Argentina (UIA) expresa su preocupación ante la suspensión cautelar de 82 artículos de la Ley N.º 27.802 de Modernización Laboral",
      "associationRuleEstablishedDate": "2026-03-31",
      "associationRuleDatePrecision": ":day",
      "associationRuleRetrievedAt": "2026-09-25",
      "associationRuleTopic": "[\":labor\",\":policy\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry46",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[19]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[19]",
      "associationRuleId": "uia.ilo-conference-2026-06-05",
      "associationRuleTitle": "UIA took part in the 114th International Labour Conference of the ILO in Geneva (dateline 5 June 2026)",
      "associationRuleAssociation": "uia",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ARG",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uia.org.ar/uia/novedades/la-uia-destaco-en-ginebra-la-importancia-de-la-mod/",
      "associationRuleUrlProvenance": ":official-uia-org-ar",
      "associationRuleSourceArticle": "Novedades post 'la-uia-destaco-en-ginebra-la-importancia-de-la-mod', dateline",
      "associationRuleSourceQuote": "Ginebra, 5 de junio de 2026. La Unión Industrial Argentina (UIA) participó de la 114ª Conferencia Internacional del Trabajo de la OIT",
      "associationRuleEstablishedDate": "2026-06-05",
      "associationRuleDatePrecision": ":day",
      "associationRuleRetrievedAt": "2026-09-25",
      "associationRuleTopic": "[\":labor\",\":trade\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry46",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[20]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[20]",
      "associationRuleId": "uia.industria-inspira-2026-05-14",
      "associationRuleTitle": "UIA's youth department launched the 2026 edition of Industria Inspira, an initiative created in 2021 linking industry with technical schools",
      "associationRuleAssociation": "uia",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ARG",
      "associationRuleKind": ":education-program",
      "associationRuleUrl": "https://uia.org.ar/uia/novedades/con-un-nuevo-esquema-federal-uia-joven-lanzo-la-ed/",
      "associationRuleUrlProvenance": ":official-uia-org-ar",
      "associationRuleSourceArticle": "Novedades post 'con-un-nuevo-esquema-federal-uia-joven-lanzo-la-ed', dateline",
      "associationRuleSourceQuote": "14 de mayo de 2026. El Departamento Joven de la Unión Industrial Argentina (UIA) lanzó la edición 2026 de Industria Inspira, la iniciativa creada en 2021 que busca vincular el mundo industrial con las escuelas técnicas de todo el país",
      "associationRuleEstablishedDate": "2026-05-14",
      "associationRuleDatePrecision": ":day",
      "associationRuleRetrievedAt": "2026-09-25",
      "associationRuleTopic": "[\":education\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry46",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[21]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[21]",
      "associationRuleId": "uia.fortalecimiento-course-2026-04-28",
      "associationRuleTitle": "On 28 April 2026 UIA presented the first edition of its free virtual 'Curso de Fortalecimiento Industrial'",
      "associationRuleAssociation": "uia",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ARG",
      "associationRuleKind": ":education-program",
      "associationRuleUrl": "https://uia.org.ar/uia/novedades/la-uia-lanza-la-primera-edicion-del-curso-de-forta/",
      "associationRuleUrlProvenance": ":official-uia-org-ar",
      "associationRuleSourceArticle": "Novedades post 'la-uia-lanza-la-primera-edicion-del-curso-de-forta', dateline",
      "associationRuleSourceQuote": "28 de abril de 2026. La Unión Industrial Argentina (UIA) presenta el \"Curso de Fortalecimiento Industrial\"",
      "associationRuleEstablishedDate": "2026-04-28",
      "associationRuleDatePrecision": ":day",
      "associationRuleRetrievedAt": "2026-09-25",
      "associationRuleTopic": "[\":education\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry46",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[22]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-arg-uia/data/datascript-tx.edn#item[22]",
      "associationRuleId": "uia.summit-sustainable-2026-04-14",
      "associationRuleTitle": "On 14 April 2026 UIA held its 3rd Summit Industria Inteligente y Sustentable",
      "associationRuleAssociation": "uia",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ARG",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uia.org.ar/uia/novedades/la-uia-presento-herramientas-para-le-medicion-de-l/",
      "associationRuleUrlProvenance": ":official-uia-org-ar",
      "associationRuleSourceArticle": "Novedades post 'la-uia-presento-herramientas-para-le-medicion-de-l', dateline",
      "associationRuleSourceQuote": "14 de abril de 2026. La UIA llevó a cabo el 3.er Summit Industria Inteligente y Sustentable",
      "associationRuleEstablishedDate": "2026-04-14",
      "associationRuleDatePrecision": ":day",
      "associationRuleRetrievedAt": "2026-09-25",
      "associationRuleTopic": "[\":environment\",\":education\"]",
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
            "uia.founding-1887-02-07"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Unión Industrial Argentina (UIA) founded 7 February 1887 at an assembly of 900 people (Argentine government founding-day note; the July uia.org.ar '130 años' citation now answers 404)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uia"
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
            "ARG"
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
            "https://www.argentina.gob.ar/noticias/7-de-febrero-fundacion-de-la-union-industrial-argentina"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "government-argentina-gob-ar"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "argentina.gob.ar Noticias, '7 de Febrero - Fundación de la Unión Industrial Argentina', first sentence"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Un 7 de febrero de 1887, con la celebración de una asamblea que convocó a 900 personas, se dio origen a la Unión Industrial Argentina"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1887-02-07"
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
            "2026-09-25"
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
            "uia.first-own-headquarters-1913"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "UIA inaugurated its first own headquarters, at Cangallo 2461 (today Presidente Perón), Buenos Aires, on 27 September 1913 (es.wikipedia.org -- a secondary source)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uia"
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
            "ARG"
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
            "https://es.wikipedia.org/wiki/Uni%C3%B3n_Industrial_Argentina"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "wikipedia-es"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "es.wikipedia.org 'Unión Industrial Argentina', Historia section"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "El 27 de setiembre de 1913, la UIA inaugura su primera sede propia, que estaba ubicada en la calle Cangallo 2461, hoy Presidente Perón"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1913-09-27"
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
            "2026-09-25"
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
            "uia.industrial-policy-since-1887"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "UIA states it has promoted policies for a strong, federal and competitive industrial model since 1887"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uia"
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
            "ARG"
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
            "https://uia.org.ar/uia/que-es-la-uia/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uia-org-ar"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "¿Qué es la UIA? page, opening statement"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Desde 1887, promovemos políticas para alcanzar un modelo industrial fuerte, federal y competitivo"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1887"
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
            "2026-09-25"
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
            "uia.member-network"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "UIA groups and represents the industrial sector through a network of more than 1100 companies, sectoral and regional chambers, and industrial associations"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uia"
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
            "ARG"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "membership-program"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://uia.org.ar/uia/que-es-la-uia/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uia-org-ar"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "¿Qué es la UIA? page, Presentación"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Nucleamos y representamos a todos los actores del entramado productivo a través de una red conformada por más de 1100 empresas, cámaras sectoriales y regionales, y asociaciones industriales"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-states-no-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-25"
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
            "uia.technical-departments"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "UIA organises the follow-up of its technical agenda into departments and working commissions staffed by professionals and representatives of member chambers and companies"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uia"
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
            "ARG"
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
            "https://uia.org.ar/departamentos/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uia-org-ar"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Departamentos page, '¿Qué son los departamentos técnicos?'"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Integramos equipos de profesionales y representantes de nuestras cámaras y empresas socias, a través de los que organizamos en departamentos y comisiones de trabajo el seguimiento de la agenda técnica"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-states-no-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-25"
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
            "uia.technical-representation"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "UIA represents industry technically in bodies convened by the national Executive and Congress"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uia"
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
            "ARG"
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
            "https://uia.org.ar/departamentos/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uia-org-ar"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Departamentos page, '¿Qué son los departamentos técnicos?'"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "También representamos técnicamente a la industria en espacios de representación convocados por el Poder Ejecutivo y el Congreso Nacional"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-states-no-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-25"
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
            "uia.ceu-research-centre"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Centro de Estudios UIA (CEU) is UIA's analysis, research and knowledge-generation unit"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uia"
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
            "ARG"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "research-program"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://uia.org.ar/centro-de-estudios/que-es-el-ceu/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uia-org-ar"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "¿Qué es el CEU? page, Presentación"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "El Centro de Estudios de la Unión Industrial Argentina (CEU) es el espacio de análisis, investigación y generación de conocimiento de la UIA"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-states-no-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-25"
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
                  "name": "research"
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
            "uia.environment-department"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "UIA: Its Environment and Sustainable Development department analyses environmental legislation in force and bills from the Executive and Legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uia"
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
            "ARG"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "department"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://uia.org.ar/departamentos/ambiente-y-desarrollo-sustentable/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uia-org-ar"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Department page 'ambiente-y-desarrollo-sustentable', Presentación"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Analizamos el alcance de la legislación ambiental vigente y de los proyectos propuestos por los Poderes Ejecutivo y Legislativo teniendo en cuenta la aplicabilidad y el costo-beneficio"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-states-no-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-25"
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
            "uia.trade-department"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "UIA: Its Trade and International Negotiations department monitors trade negotiations and analyses their impact on industry"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uia"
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
            "ARG"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "department"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://uia.org.ar/departamentos/comercio-y-negociaciones-internacionales/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uia-org-ar"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Department page 'comercio-y-negociaciones-internacionales', Presentación"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Monitoreamos el avance de negociaciones comerciales y analizamos su impacto, desafíos y oportunidades para el sector industrial y nuestras cadenas de valor"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-states-no-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-25"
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
            "uia.tax-department"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "UIA: Its Tax Policy department promotes tax simplification with incentives for compliance and fair competition"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uia"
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
            "ARG"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "department"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://uia.org.ar/departamentos/poltica-tributaria/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uia-org-ar"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Department page 'poltica-tributaria', Presentación"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Promovemos la simplificación y agilidad tributaria, con incentivos al cumplimiento y la competencia leal"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-states-no-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-25"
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
                  "name": "tax"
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
            "uia.social-policy-department"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "UIA: Its Social Policy department promotes the productivity agenda within tripartite social dialogue"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uia"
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
            "ARG"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "department"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://uia.org.ar/departamentos/poltica-social/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uia-org-ar"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Department page 'poltica-social', Presentación"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Promovemos la agenda de productividad en el marco del diálogo social tripartito"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-states-no-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-25"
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
            "uia.parliamentary-department"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "UIA: Its Parliamentary Relations department monitors and analyses draft bills of interest to the productive sector"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uia"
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
            "ARG"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "department"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://uia.org.ar/departamentos/relaciones-parlamentarias/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uia-org-ar"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Department page 'relaciones-parlamentarias', Presentación"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Monitoreamos y analizamos en forma temprana los anteproyectos y proyectos de ley de interés para contribuir al diseño de la legislación vinculada al sector productivo"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-states-no-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-25"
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
            "uia.energy-department"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "UIA: Its Energy department monitors regulatory change and energy-infrastructure investment and its impact on industrial users"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uia"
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
            "ARG"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "department"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://uia.org.ar/departamentos/energa/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uia-org-ar"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Department page 'energa', Presentación"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Monitoreamos los cambios normativos y los procesos de inversión y desarrollo de infraestructura del sector energético"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-states-no-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-25"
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
            "uia.sme-department"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "UIA: Its Pymi and Regional Development department promotes a simplified regulatory framework for SMEs"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uia"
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
            "ARG"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "department"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://uia.org.ar/departamentos/pymi-y-desarrollo-regional/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uia-org-ar"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Department page 'pymi-y-desarrollo-regional', Presentación"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Promovemos la generación de un marco normativo simplificado para las pymes, incentivos para las inversiones y mayores instrumentos de financiamiento volcados a este segmento"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-states-no-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-25"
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
                  "name": "sme"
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
            "uia.education-department"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "UIA: Its Education, Technology and Productive Innovation department promotes links between education and business, centred on vocational training"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uia"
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
            "ARG"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "department"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://uia.org.ar/departamentos/educacin-tecnologa-e-innovacin-productiva/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uia-org-ar"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Department page 'educacin-tecnologa-e-innovacin-productiva', Presentación"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Generamos iniciativas y propuestas para promover el vínculo entre el ámbito educativo y empresarial, con eje en la formación profesional"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-states-no-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-25"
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
            "uia.dia-de-la-industria-since-1941"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Argentina's Día de la Industria, which UIA celebrates yearly, commemorates the first export from the port of Buenos Aires in 1587 and since 1941 honours those in the productive sector"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uia"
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
            "ARG"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "observance"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://uia.org.ar/uia/agenda/dia-de-la-industria/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uia-org-ar"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Agenda page 'Día de la Industria'"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "una fecha que conmemora la primera exportación realizada desde el puerto de Buenos Aires en 1587 y que desde 1941, rinde homenaje al trabajo de quienes forman parte del entramado productivo argentino"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1941"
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
            "2026-09-25"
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
            "uia.junta-directiva-2026-08-25"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "UIA's Junta Directiva met on 25 August 2026 to address the industrial agenda and the economic situation"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uia"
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
            "ARG"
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
            "https://uia.org.ar/uia/novedades/se-reunio-la-junta-directiva-de-la-uia/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uia-org-ar"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Novedades post 'se-reunio-la-junta-directiva-de-la-uia', dateline"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Buenos Aires, 25 de agosto de 2026. La Junta Directiva de la Unión Industrial Argentina (UIA) se reunió este martes para abordar la agenda industrial y analizar la coyuntura económica"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2026-08-25"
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
            "2026-09-25"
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
            "uia.packaging-law-commitment-2026-05-20"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "On 20 May 2026 UIA led 13 business chambers in signing a sectoral commitment to promote a national packaging-management law"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uia"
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
            "ARG"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "policy-position"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://uia.org.ar/uia/novedades/la-uia-y-13-camaras-sectoriales-firmaron-un-compro/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uia-org-ar"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Novedades post 'la-uia-y-13-camaras-sectoriales-firmaron-un-compro', dateline"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "20 de mayo de 2026. La Unión Industrial Argentina (UIA) encabezó hoy la firma de un compromiso sectorial sin precedentes junto a 13 cámaras empresarias representativas de toda la cadena de valor de los envases, con el objetivo de promover la sanción de una Ley Nacional de Gestión Integral de Envases"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2026-05-20"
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
            "2026-09-25"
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
            "uia.labor-modernization-law-2026-03-31"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "On 31 March 2026 UIA expressed concern at the precautionary suspension of 82 articles of Labour Modernization Law 27.802"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uia"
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
            "ARG"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "policy-position"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://uia.org.ar/uia/novedades/la-uia-llama-a-preservar-la-vigencia-de-la-ley-de/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uia-org-ar"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Novedades post 'la-uia-llama-a-preservar-la-vigencia-de-la-ley-de', dateline"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "31 de marzo de 2026. La Unión Industrial Argentina (UIA) expresa su preocupación ante la suspensión cautelar de 82 artículos de la Ley N.º 27.802 de Modernización Laboral"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2026-03-31"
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
            "2026-09-25"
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
                  "name": "labor"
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
            "uia.ilo-conference-2026-06-05"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "UIA took part in the 114th International Labour Conference of the ILO in Geneva (dateline 5 June 2026)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uia"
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
            "ARG"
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
            "https://uia.org.ar/uia/novedades/la-uia-destaco-en-ginebra-la-importancia-de-la-mod/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uia-org-ar"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Novedades post 'la-uia-destaco-en-ginebra-la-importancia-de-la-mod', dateline"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Ginebra, 5 de junio de 2026. La Unión Industrial Argentina (UIA) participó de la 114ª Conferencia Internacional del Trabajo de la OIT"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2026-06-05"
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
            "2026-09-25"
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
                  "name": "labor"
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
            "uia.industria-inspira-2026-05-14"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "UIA's youth department launched the 2026 edition of Industria Inspira, an initiative created in 2021 linking industry with technical schools"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uia"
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
            "ARG"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "education-program"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://uia.org.ar/uia/novedades/con-un-nuevo-esquema-federal-uia-joven-lanzo-la-ed/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uia-org-ar"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Novedades post 'con-un-nuevo-esquema-federal-uia-joven-lanzo-la-ed', dateline"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "14 de mayo de 2026. El Departamento Joven de la Unión Industrial Argentina (UIA) lanzó la edición 2026 de Industria Inspira, la iniciativa creada en 2021 que busca vincular el mundo industrial con las escuelas técnicas de todo el país"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2026-05-14"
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
            "2026-09-25"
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
            "uia.fortalecimiento-course-2026-04-28"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "On 28 April 2026 UIA presented the first edition of its free virtual 'Curso de Fortalecimiento Industrial'"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uia"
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
            "ARG"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "education-program"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://uia.org.ar/uia/novedades/la-uia-lanza-la-primera-edicion-del-curso-de-forta/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uia-org-ar"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Novedades post 'la-uia-lanza-la-primera-edicion-del-curso-de-forta', dateline"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "28 de abril de 2026. La Unión Industrial Argentina (UIA) presenta el \"Curso de Fortalecimiento Industrial\""
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2026-04-28"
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
            "2026-09-25"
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
            "uia.summit-sustainable-2026-04-14"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "On 14 April 2026 UIA held its 3rd Summit Industria Inteligente y Sustentable"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uia"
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
            "ARG"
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
            "https://uia.org.ar/uia/novedades/la-uia-presento-herramientas-para-le-medicion-de-l/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uia-org-ar"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Novedades post 'la-uia-presento-herramientas-para-le-medicion-de-l', dateline"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "14 de abril de 2026. La UIA llevó a cabo el 3.er Summit Industria Inteligente y Sustentable"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2026-04-14"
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
            "2026-09-25"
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
                },
                {
                  "$edn": "kw",
                  "name": "education"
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
