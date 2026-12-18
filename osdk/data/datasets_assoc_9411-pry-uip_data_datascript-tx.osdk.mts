// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-pry-uip/data/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-pry-uip/data/datascript-tx.edn",
  "sourceSha256": "02690700a3aff22ede3ebfa212d8598107e4c6c4a1d36096c1f8ddb2b21b592a",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "DataDatascriptTxEntry76"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":association-rule/association",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "association",
    "osdkProperty": "associationRuleAssociation",
    "occurrences": 38
  },
  {
    "ednKey": ":association-rule/country",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "country",
    "osdkProperty": "associationRuleCountry",
    "occurrences": 38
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
    "occurrences": 27
  },
  {
    "ednKey": ":association-rule/established-date",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "established-date",
    "osdkProperty": "associationRuleEstablishedDate",
    "occurrences": 10
  },
  {
    "ednKey": ":association-rule/id",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "id",
    "osdkProperty": "associationRuleId",
    "occurrences": 38
  },
  {
    "ednKey": ":association-rule/isic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "isic",
    "osdkProperty": "associationRuleIsic",
    "occurrences": 38
  },
  {
    "ednKey": ":association-rule/kind",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "kind",
    "osdkProperty": "associationRuleKind",
    "occurrences": 38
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
    "occurrences": 38
  },
  {
    "ednKey": ":association-rule/source-article",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "source-article",
    "osdkProperty": "associationRuleSourceArticle",
    "occurrences": 38
  },
  {
    "ednKey": ":association-rule/source-quote",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "source-quote",
    "osdkProperty": "associationRuleSourceQuote",
    "occurrences": 38
  },
  {
    "ednKey": ":association-rule/title",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "title",
    "osdkProperty": "associationRuleTitle",
    "occurrences": 38
  },
  {
    "ednKey": ":association-rule/topic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "topic",
    "osdkProperty": "associationRuleTopic",
    "occurrences": 38
  },
  {
    "ednKey": ":association-rule/url",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url",
    "osdkProperty": "associationRuleUrl",
    "occurrences": 38
  },
  {
    "ednKey": ":association-rule/url-provenance",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url-provenance",
    "osdkProperty": "associationRuleUrlProvenance",
    "occurrences": 38
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "DataDatascriptTxEntry76",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[0]",
      "associationRuleId": "uip.initial-meeting-1936-07-08",
      "associationRuleTitle": "Owners and representatives of 55 industries met at the Banco de la República on 8 July 1936, the initial step toward founding UIP",
      "associationRuleAssociation": "uip",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uip.org.py/historia/",
      "associationRuleUrlProvenance": ":official-uip-org-py",
      "associationRuleSourceArticle": "Historia page, third paragraph",
      "associationRuleSourceQuote": "Al fin, el 8 de julio de 1936 se reunían en el Banco de la República, los propietarios y representantes de 55 industrias",
      "associationRuleEstablishedDate": "1936-07-08",
      "associationRuleDatePrecision": ":day",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":history\",\":governance\"]",
      "associationRuleDateUnknownBecause": "",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry76",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[1]",
      "associationRuleId": "uip.founding-1936-09-20",
      "associationRuleTitle": "The Unión Industrial Paraguaya (UIP) was definitively constituted on 20 September 1936, at an assembly that also accepted its bylaws",
      "associationRuleAssociation": "uip",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uip.org.py/institucional/",
      "associationRuleUrlProvenance": ":official-uip-org-py",
      "associationRuleSourceArticle": "Institucional page, Nuestra historia, 'Constitución de la UIP'",
      "associationRuleSourceQuote": "El 20 de septiembre de 1936, se llevó a cabo una asamblea que culminó con la constitución definitiva de la UIP y la aceptación de sus estatutos sociales",
      "associationRuleEstablishedDate": "1936-09-20",
      "associationRuleDatePrecision": ":day",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":history\",\":governance\",\":constitution\"]",
      "associationRuleDateUnknownBecause": "",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry76",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[2]",
      "associationRuleId": "uip.first-preliminary-assembly-1936-07-28",
      "associationRuleTitle": "UIP's first preliminary assembly was held on 28 July 1936 and recommended forming a steering committee",
      "associationRuleAssociation": "uip",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uip.org.py/institucional/",
      "associationRuleUrlProvenance": ":official-uip-org-py",
      "associationRuleSourceArticle": "Institucional page, Nuestra historia, 'Primera Asamblea Preliminar'",
      "associationRuleSourceQuote": "El 28 de julio de 1936, se celebró la primera asamblea preliminar, donde se recomendó la formación de una comisión directiva.",
      "associationRuleEstablishedDate": "1936-07-28",
      "associationRuleDatePrecision": ":day",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":history\",\":governance\"]",
      "associationRuleDateUnknownBecause": "",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry76",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[3]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[3]",
      "associationRuleId": "uip.mission",
      "associationRuleTitle": "UIP's mission: a business association representing the interests of the industrial sector, driving its development and competitiveness nationally and internationally",
      "associationRuleAssociation": "uip",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uip.org.py/institucional/",
      "associationRuleUrlProvenance": ":official-uip-org-py",
      "associationRuleSourceArticle": "Institucional page, Misión",
      "associationRuleSourceQuote": "Somos un gremio empresarial, que representa los intereses del sector industrial impulsando su desarrollo y competitividad, a nivel nacional e internacional.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\",\":policy\"]",
      "associationRuleDateUnknownBecause": ":page-does-not-date-it",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry76",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[4]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[4]",
      "associationRuleId": "uip.vision",
      "associationRuleTitle": "UIP's vision: to consolidate itself as a leading, internationally recognized business association contributing to the country's industrial development",
      "associationRuleAssociation": "uip",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uip.org.py/institucional/",
      "associationRuleUrlProvenance": ":official-uip-org-py",
      "associationRuleSourceArticle": "Institucional page, Visión",
      "associationRuleSourceQuote": "Consolidarnos como gremio empresarial líder, reconocido a nivel internacional, contribuyendo al desarrollo industrial del país.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\",\":policy\"]",
      "associationRuleDateUnknownBecause": ":page-does-not-date-it",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry76",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[5]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[5]",
      "associationRuleId": "uip.value-integrity",
      "associationRuleTitle": "UIP value 'Integridad': it fosters ethical and transparent working practices among members, maintaining high standards of conduct",
      "associationRuleAssociation": "uip",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uip.org.py/institucional/",
      "associationRuleUrlProvenance": ":official-uip-org-py",
      "associationRuleSourceArticle": "Institucional page, Nuestros valores, Integridad",
      "associationRuleSourceQuote": "Fomentamos prácticas de trabajo éticas y transparentes entre los miembros del gremio, manteniendo altos estándares de conducta.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":ethics\",\":membership\"]",
      "associationRuleDateUnknownBecause": ":page-does-not-date-it",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry76",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[6]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[6]",
      "associationRuleId": "uip.value-commitment",
      "associationRuleTitle": "UIP value 'Compromiso': it takes positions defending national industry, the environment, formal work, women's empowerment and the elimination of child labour",
      "associationRuleAssociation": "uip",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uip.org.py/institucional/",
      "associationRuleUrlProvenance": ":official-uip-org-py",
      "associationRuleSourceArticle": "Institucional page, Nuestros valores, Compromiso",
      "associationRuleSourceQuote": "Asumimos posturas en defensa de la industria nacional, el medio ambiente, el trabajo formal, el empoderamiento de la mujer y la eliminación del trabajo infantil.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":labor\",\":policy\"]",
      "associationRuleDateUnknownBecause": ":page-does-not-date-it",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry76",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[7]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[7]",
      "associationRuleId": "uip.axis-representation",
      "associationRuleTitle": "UIP strategic axis 'Representatividad': it defends the association's interests before government, advocating policies favourable to industrial development",
      "associationRuleAssociation": "uip",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uip.org.py/institucional/",
      "associationRuleUrlProvenance": ":official-uip-org-py",
      "associationRuleSourceArticle": "Institucional page, Ejes estratégicos, Representatividad",
      "associationRuleSourceQuote": "Defendemos los intereses del gremio a nivel gubernamental, abogando por políticas que favorezcan el desarrollo de la industria y la creación de un entorno empresarial favorable.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":policy\",\":governance\"]",
      "associationRuleDateUnknownBecause": ":page-does-not-date-it",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry76",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[8]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[8]",
      "associationRuleId": "uip.branches-guaira-alto-parana",
      "associationRuleTitle": "UIP has a branch in the Guairá department and an office for administrative procedures and certificates of origin in the Alto Paraná department",
      "associationRuleAssociation": "uip",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uip.org.py/institucional/",
      "associationRuleUrlProvenance": ":official-uip-org-py",
      "associationRuleSourceArticle": "Institucional page, Filiales",
      "associationRuleSourceQuote": "La Unión Industrial Paraguaya cuenta con una filial en el departamento de Guairá y una oficina para trámites administrativos y de emisión de certificados de origen en el Departamento de Alto Paraná.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\",\":trade\"]",
      "associationRuleDateUnknownBecause": ":page-does-not-date-it",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry76",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[9]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[9]",
      "associationRuleId": "uip.statute-art1-legal-nature",
      "associationRuleTitle": "Statute Art. 1: UIP is a non-profit civil entity founded on 20 September 1936, with legal personality recognized by Decree No. 7197, organized as a federative association of industrial associations and companies",
      "associationRuleAssociation": "uip",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uip.org.py/wp-content/uploads/2023/12/UIP_Estatuto.pdf",
      "associationRuleUrlProvenance": ":official-uip-org-py",
      "associationRuleSourceArticle": "Estatutos de la Unión Industrial Paraguaya, Capítulo I, Art. 1°",
      "associationRuleSourceQuote": "La UNIÓN INDUSTRIAL PARAGUAYA (UIP), es una entidad civil sin fines de lucro, fundada el 20 de Setiembre de 1936, con personería jurídica reconocida por Decreto N° 7197 del 3 de diciembre del mismo año, organizada como Asociación Federativa que se integra con gremios y empresas industriales",
      "associationRuleEstablishedDate": "1936-09-20",
      "associationRuleDatePrecision": ":day",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":constitution\"]",
      "associationRuleDateUnknownBecause": "",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry76",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[10]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[10]",
      "associationRuleId": "uip.statute-art2-domicile",
      "associationRuleTitle": "Statute Art. 2: UIP's legal domicile is the capital of the Republic",
      "associationRuleAssociation": "uip",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uip.org.py/wp-content/uploads/2023/12/UIP_Estatuto.pdf",
      "associationRuleUrlProvenance": ":official-uip-org-py",
      "associationRuleSourceArticle": "Estatutos, Capítulo I, Art. 2°",
      "associationRuleSourceQuote": "La Unión Industrial Paraguaya, tendrá su domicilio legal en la Capital de la República.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":constitution\"]",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry76",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[11]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[11]",
      "associationRuleId": "uip.statute-art3-industrial-development",
      "associationRuleTitle": "Statute Art. 3(a): UIP's first aim is to further the country's industrial development, promoting suitable laws of defence and promotion",
      "associationRuleAssociation": "uip",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uip.org.py/wp-content/uploads/2023/12/UIP_Estatuto.pdf",
      "associationRuleUrlProvenance": ":official-uip-org-py",
      "associationRuleSourceArticle": "Estatutos, Capítulo I, Finalidades, Art. 3° a.",
      "associationRuleSourceQuote": "Propender al desarrollo industrial del país, su progreso, perfeccionamiento y consolidación, propiciando la sanción de adecuadas leyes de defensa y fomento.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":policy\"]",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry76",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[12]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[12]",
      "associationRuleId": "uip.statute-art3-worker-skills",
      "associationRuleTitle": "Statute Art. 3(b): UIP promotes measures to raise the professional and technical capacity of industrial workers",
      "associationRuleAssociation": "uip",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uip.org.py/wp-content/uploads/2023/12/UIP_Estatuto.pdf",
      "associationRuleUrlProvenance": ":official-uip-org-py",
      "associationRuleSourceArticle": "Estatutos, Capítulo I, Finalidades, Art. 3° b.",
      "associationRuleSourceQuote": "Promover medidas tendientes a elevar el nivel de la capacidad profesional y técnica del trabajador industrial, para aumentar su productividad y mejorar su nivel de vida y bienestar.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":labor\",\":education\"]",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry76",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[13]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[13]",
      "associationRuleId": "uip.statute-art3-no-politics",
      "associationRuleTitle": "Statute Art. 3(i): UIP must prevent political or religious activities and racial discrimination within it",
      "associationRuleAssociation": "uip",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uip.org.py/wp-content/uploads/2023/12/UIP_Estatuto.pdf",
      "associationRuleUrlProvenance": ":official-uip-org-py",
      "associationRuleSourceArticle": "Estatutos, Capítulo I, Finalidades, Art. 3° i.",
      "associationRuleSourceQuote": "Evitar que, en su seno, se realicen actividades de índole política y religiosa o discriminación racial.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":ethics\"]",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry76",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[14]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[14]",
      "associationRuleId": "uip.statute-art3-labor-conflicts",
      "associationRuleTitle": "Statute Art. 3(j): UIP studies conflicts between capital and labour and may organize conciliation or arbitration tribunals",
      "associationRuleAssociation": "uip",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uip.org.py/wp-content/uploads/2023/12/UIP_Estatuto.pdf",
      "associationRuleUrlProvenance": ":official-uip-org-py",
      "associationRuleSourceArticle": "Estatutos, Capítulo I, Finalidades, Art. 3° j.",
      "associationRuleSourceQuote": "Estudiar los conflictos entre el capital, el trabajo y los recursos humanos, perseguir la mejor armonía entre estos factores y buscar soluciones concordantes con la justicia y las leyes del país. Para el efecto, podrá organizar tribunales de conciliación o de arbitraje",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":labor\"]",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry76",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[15]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[15]",
      "associationRuleId": "uip.statute-art13-member-categories",
      "associationRuleTitle": "Statute Art. 13: there are three membership categories -- active, adherent and honorary; active members are industrial companies and associations",
      "associationRuleAssociation": "uip",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uip.org.py/wp-content/uploads/2023/12/UIP_Estatuto.pdf",
      "associationRuleUrlProvenance": ":official-uip-org-py",
      "associationRuleSourceArticle": "Estatutos, Capítulo II, Categorías, Art. 13°",
      "associationRuleSourceQuote": "Habrá 3 (tres) categorías de socios: activos, adherentes y honorarios. Los socios activos serán empresas y gremios industriales.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":membership\"]",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry76",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[16]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[16]",
      "associationRuleId": "uip.statute-art27-arrears",
      "associationRuleTitle": "Statute Art. 27(a): failure to pay six overdue monthly dues is a cause for losing membership",
      "associationRuleAssociation": "uip",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uip.org.py/wp-content/uploads/2023/12/UIP_Estatuto.pdf",
      "associationRuleUrlProvenance": ":official-uip-org-py",
      "associationRuleSourceArticle": "Estatutos, Capítulo II, Art. 27° a.",
      "associationRuleSourceQuote": "Son causales para perder el carácter de asociado: a. La falta de pago de 6 (seis) mensualidades vencidas.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":membership\"]",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry76",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[17]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[17]",
      "associationRuleId": "uip.statute-art36-assembly-supreme",
      "associationRuleTitle": "Statute Art. 36: the Assembly is UIP's highest authority",
      "associationRuleAssociation": "uip",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uip.org.py/wp-content/uploads/2023/12/UIP_Estatuto.pdf",
      "associationRuleUrlProvenance": ":official-uip-org-py",
      "associationRuleSourceArticle": "Estatutos, Capítulo V, De las Asambleas, Art. 36°",
      "associationRuleSourceQuote": "La Asamblea es la máxima autoridad de la UIP.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":governance\"]",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry76",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[18]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[18]",
      "associationRuleId": "uip.statute-art58-president-term",
      "associationRuleTitle": "Statute Art. 58: UIP's President serves a three-year term, re-electable for one further three-year term",
      "associationRuleAssociation": "uip",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uip.org.py/wp-content/uploads/2023/12/UIP_Estatuto.pdf",
      "associationRuleUrlProvenance": ":official-uip-org-py",
      "associationRuleSourceArticle": "Estatutos, Capítulo V, Duración en sus funciones, Art. 58°",
      "associationRuleSourceQuote": "El Presidente de la Unión Industrial Paraguaya durará en su mandato 3 (tres) años y podrá ser reelecto por un periodo más de 3 (tres) años",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":governance\"]",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry76",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[19]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[19]",
      "associationRuleId": "uip.statute-art81-honor-tribunal",
      "associationRuleTitle": "Statute Art. 81: the Tribunal de Honor interprets and assesses the ethical conduct of members and authorities under the Statute and the Code of Conduct",
      "associationRuleAssociation": "uip",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uip.org.py/wp-content/uploads/2023/12/UIP_Estatuto.pdf",
      "associationRuleUrlProvenance": ":official-uip-org-py",
      "associationRuleSourceArticle": "Estatutos, Capítulo VI, Del Tribunal de Honor, Art. 81°",
      "associationRuleSourceQuote": "El Tribunal de Honor es un órgano que tendrá por función la interpretación y valoración de la de conducta ética de los socios y autoridades de la UIP, de acuerdo a este Estatuto, el Código de Conducta",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":ethics\"]",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry76",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[20]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[20]",
      "associationRuleId": "uip.statute-art82-dissolution",
      "associationRuleTitle": "Statute Art. 82: dissolution only by an extraordinary general assembly with a three-quarters quorum and a two-thirds favourable vote",
      "associationRuleAssociation": "uip",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uip.org.py/wp-content/uploads/2023/12/UIP_Estatuto.pdf",
      "associationRuleUrlProvenance": ":official-uip-org-py",
      "associationRuleSourceArticle": "Estatutos, Capítulo VII, Disolución, Art. 82°",
      "associationRuleSourceQuote": "La disolución de la Unión Industrial Paraguaya solo podrá ser resuelta por una asamblea general extraordinaria, convocada al efecto, requiriéndose un quórum de las tres cuartas partes de los asociados en actividad y la resolución favorable de dos tercios de los asociados.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":constitution\"]",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry76",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[21]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[21]",
      "associationRuleId": "uip.statute-approved-1936-09-20",
      "associationRuleTitle": "The Statute was approved by the general assembly of members of 20 September 1936 (the Statute's closing approval note)",
      "associationRuleAssociation": "uip",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uip.org.py/wp-content/uploads/2023/12/UIP_Estatuto.pdf",
      "associationRuleUrlProvenance": ":official-uip-org-py",
      "associationRuleSourceArticle": "Estatutos, closing approval note",
      "associationRuleSourceQuote": "ESTE ESTATUTO FUE APROBADO POR LA ASAMBLEA GENERAL DE SOCIOS DEL DÍA 20/IX/1936",
      "associationRuleEstablishedDate": "1936-09-20",
      "associationRuleDatePrecision": ":day",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":history\"]",
      "associationRuleDateUnknownBecause": "",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry76",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[22]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[22]",
      "associationRuleId": "uip.statute-current-reform-2023-03-13",
      "associationRuleTitle": "The current Statute reforms were adopted by an extraordinary general assembly of 25 January 2022 and approved by Executive Decree No. 8953 of 13 March 2023",
      "associationRuleAssociation": "uip",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uip.org.py/wp-content/uploads/2023/12/UIP_Estatuto.pdf",
      "associationRuleUrlProvenance": ":official-uip-org-py",
      "associationRuleSourceArticle": "Estatutos, closing approval note",
      "associationRuleSourceQuote": "LAS ACTUALES REFORMAS POR ASAMBLEA GENERAL EXTAORDINARIA DE FECHA 25/I/2022 Y POR DECRETO DEL PODER EJECUTIVO N° 8953 DE FECHA 13/III/2023",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": ":day",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":governance\"]",
      "associationRuleDateUnknownBecause": "",
      "associationRuleLastRevisedDate": "2023-03-13"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry76",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[23]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[23]",
      "associationRuleId": "uip.code-of-conduct-2019-12-17",
      "associationRuleTitle": "UIP's Code of Conduct was examined and approved by the Consejo Directivo in ordinary session on 17 December 2019",
      "associationRuleAssociation": "uip",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uip.org.py/wp-content/uploads/2023/12/UIP_Codigo_Conducta.pdf",
      "associationRuleUrlProvenance": ":official-uip-org-py",
      "associationRuleSourceArticle": "Código de Conducta de la Unión Industrial Paraguaya, preamble",
      "associationRuleSourceQuote": "En la ciudad de Asunción, a los 17 días del mes de diciembre del año 2019 se reúne el Consejo Directivo en Sesión Ordinaria",
      "associationRuleEstablishedDate": "2019-12-17",
      "associationRuleDatePrecision": ":day",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":ethics\",\":governance\"]",
      "associationRuleDateUnknownBecause": "",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry76",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[24]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[24]",
      "associationRuleId": "uip.code-transparency",
      "associationRuleTitle": "Code of Conduct Art. 7: UIP's governing bodies observe the principle of transparency in their management",
      "associationRuleAssociation": "uip",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uip.org.py/wp-content/uploads/2023/12/UIP_Codigo_Conducta.pdf",
      "associationRuleUrlProvenance": ":official-uip-org-py",
      "associationRuleSourceArticle": "Código de Conducta, Artículo 7 (Principios de conducta), Transparencia",
      "associationRuleSourceQuote": "Los Órganos de Gobierno de la Unión Industrial Paraguaya observarán el principio de transparencia en su gestión.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":ethics\",\":governance\"]",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry76",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[25]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[25]",
      "associationRuleId": "uip.code-conflict-of-interest",
      "associationRuleTitle": "Code of Conduct Art. 8: a governing-body member with a personal or professional interest must abstain from taking part, voting and being present during the decision",
      "associationRuleAssociation": "uip",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uip.org.py/wp-content/uploads/2023/12/UIP_Codigo_Conducta.pdf",
      "associationRuleUrlProvenance": ":official-uip-org-py",
      "associationRuleSourceArticle": "Código de Conducta, Artículo 8, Situación de conflictos de interés",
      "associationRuleSourceQuote": "Ante la existencia de cualquier interés personal o profesional, el miembro de los Órganos de Gobierno o cargo de la institución deberá abstenerse no solo de intervenir y votar, sino también de hallarse presente durante la toma de decisión.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":ethics\",\":compliance\"]",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry76",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[26]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[26]",
      "associationRuleId": "uip.quality-policy-iso-9001",
      "associationRuleTitle": "UIP's Quality Policy commits to excellence and innovation based on the continual-improvement principles of ISO 9001:2015",
      "associationRuleAssociation": "uip",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uip.org.py/wp-content/uploads/2024/08/PoliticaDeCalidad.pdf",
      "associationRuleUrlProvenance": ":official-uip-org-py",
      "associationRuleSourceArticle": "Política de Calidad (signed statement)",
      "associationRuleSourceQuote": "Trabajamos en función de la excelencia y la innovación, basándonos en los principios de mejora continua de norma internacional ISO 9001:2015.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":compliance\",\":governance\"]",
      "associationRuleDateUnknownBecause": ":date-is-separated-from-span-by-a-signatory-name",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry76",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[27]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[27]",
      "associationRuleId": "uip.communication-policy-2024-12-10",
      "associationRuleTitle": "UIP's Communication and Institutional Image Policy was presented and approved in session No. 9 of the Consejo Directivo on 10 December 2024",
      "associationRuleAssociation": "uip",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uip.org.py/wp-content/uploads/2025/02/POLITICA-DE-COMUNICACION-E-IMAGEN-INSTITUCIONAL.pdf",
      "associationRuleUrlProvenance": ":official-uip-org-py",
      "associationRuleSourceArticle": "Política de Comunicación de la Unión Industrial Paraguaya, closing line",
      "associationRuleSourceQuote": "Documento presentado y aprobado en sesión del Consejo Directivo N° 9. 10 de diciembre de 2024.",
      "associationRuleEstablishedDate": "2024-12-10",
      "associationRuleDatePrecision": ":day",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\",\":policy\"]",
      "associationRuleDateUnknownBecause": "",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry76",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[28]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[28]",
      "associationRuleId": "uip.communication-policy-logo-restrictions",
      "associationRuleTitle": "Communication Policy 3.1: use of the UIP logo is prohibited in political or religious activities or those implying conflicts of interest",
      "associationRuleAssociation": "uip",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uip.org.py/wp-content/uploads/2025/02/POLITICA-DE-COMUNICACION-E-IMAGEN-INSTITUCIONAL.pdf",
      "associationRuleUrlProvenance": ":official-uip-org-py",
      "associationRuleSourceArticle": "Política de Comunicación, 3.1 Uso del Logo e Imagen Institucional, Limitaciones",
      "associationRuleSourceQuote": "Queda prohibido el uso del logo en: • Actividades políticas, religiosas o que impliquen conflictos de interés.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":ethics\",\":policy\"]",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry76",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[29]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[29]",
      "associationRuleId": "uip.certificates-of-origin",
      "associationRuleTitle": "UIP issues Certificates of Origin for the whole tariff universe except wood and its derivatives",
      "associationRuleAssociation": "uip",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uip.org.py/certificaciones/",
      "associationRuleUrlProvenance": ":official-uip-org-py",
      "associationRuleSourceArticle": "Dpto. de Certificaciones page, Certificado de Origen",
      "associationRuleSourceQuote": "La Unión Industrial Paraguaya (UIP), presta el servicio de expedición del Certificado de Origen, para el universo arancelario, excepto madera y sus derivados.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":trade\",\":compliance\"]",
      "associationRuleDateUnknownBecause": ":page-does-not-date-it",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry76",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[30]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[30]",
      "associationRuleId": "uip.cee-economic-studies",
      "associationRuleTitle": "UIP's Centro de Estudios Económicos (CEE) promotes better business decision-making in Paraguay based on research and economic analysis",
      "associationRuleAssociation": "uip",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uip.org.py/cee/",
      "associationRuleUrlProvenance": ":official-uip-org-py",
      "associationRuleSourceArticle": "Centro de Estudios Económicos page",
      "associationRuleSourceQuote": "El Centro de Estudios Económicos (CEE) de la UIP es el órgano que promueve la permanente mejora en la toma decisiones a nivel empresarial del Paraguay, basada en la investigación, la prospección y el análisis exhaustivo de la realidad económica del país",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":policy\",\":education\"]",
      "associationRuleDateUnknownBecause": ":page-does-not-date-it",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry76",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[31]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[31]",
      "associationRuleId": "uip.paraguayo-como-vos-2015",
      "associationRuleTitle": "UIP Joven's 'Paraguayo Como Vos' campaign, the largest national campaign promoting Paraguayan industry, was born in 2015 in an alliance with the Ministry of Industry and Commerce and the supermarket chamber",
      "associationRuleAssociation": "uip",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uip.org.py/uip-joven/",
      "associationRuleUrlProvenance": ":official-uip-org-py",
      "associationRuleSourceArticle": "UIP Joven page, Actividades Destacadas, Campaña Paraguayo Como Vos",
      "associationRuleSourceQuote": "Se trata de la mayor campaña nacional de promoción de la industria paraguaya que nace en el año 2015 en el marco de una alianza con el Ministerio de Industria y Comercio y la Cámara Paraguaya de Supermercados",
      "associationRuleEstablishedDate": "2015",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":trade\",\":policy\"]",
      "associationRuleDateUnknownBecause": "",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry76",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[32]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[32]",
      "associationRuleId": "uip.child-labour-drawing-contest-2013",
      "associationRuleTitle": "The Comisión de Damas page states UIP's annual 'No al Trabajo Infantil' drawing contest began in 2013 and has run yearly except in pandemic years (the contest's own page says 'Desde 2016'; see uip.child-labour-drawing-contest-since-2016)",
      "associationRuleAssociation": "uip",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uip.org.py/comision-de-damas/",
      "associationRuleUrlProvenance": ":official-uip-org-py",
      "associationRuleSourceArticle": "Comisión de Damas page, Actividad destacada",
      "associationRuleSourceQuote": "El concurso tuvo sus inicios en el año 2013 y desde entonces se realiza de forma anual, con la excepción de los años afectados por la pandemia del COVID.",
      "associationRuleEstablishedDate": "2013",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":labor\",\":history\"]",
      "associationRuleDateUnknownBecause": "",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry76",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[33]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[33]",
      "associationRuleId": "uip.child-labour-drawing-contest-since-2016",
      "associationRuleTitle": "The contest's own page states that since 2016 thousands of children have taken part in UIP's 'No al Trabajo Infantil' drawing initiative (the Comisión de Damas page gives 2013; both are recorded as each page states them)",
      "associationRuleAssociation": "uip",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uip.org.py/no-al-trabajo-infantil/",
      "associationRuleUrlProvenance": ":official-uip-org-py",
      "associationRuleSourceArticle": "Concurso de Dibujo - No al Trabajo Infantil page, 'Diez años de compromiso'",
      "associationRuleSourceQuote": "Desde 2016, miles de niños y niñas han participado con sus dibujos en esta iniciativa que se ha convertido en un referente de compromiso social de la UIP.",
      "associationRuleEstablishedDate": "2016",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":labor\",\":history\"]",
      "associationRuleDateUnknownBecause": "",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry76",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[34]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[34]",
      "associationRuleId": "uip.fundacion-industrial",
      "associationRuleTitle": "The Fundación Industrial is a UIP financial instrument that seeks to accelerate the growth of industries and companies through accessible services",
      "associationRuleAssociation": "uip",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uip.org.py/fundacion-industrial/",
      "associationRuleUrlProvenance": ":official-uip-org-py",
      "associationRuleSourceArticle": "Fundación Industrial page, Misión",
      "associationRuleSourceQuote": "Somos una herramienta financiera de la UIP, que busca acelerar el crecimiento de las industrias y empresas de otros sectores a través de servicios innovadores y accesibles.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":finance\",\":governance\"]",
      "associationRuleDateUnknownBecause": ":page-does-not-date-it",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry76",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[35]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[35]",
      "associationRuleId": "uip.centro-mipyme-cumple",
      "associationRuleTitle": "Centro Mi Pyme Cumple is an initiative of UIP, CNCSP, CAPACO, UCA and the ILO supporting Paraguayan MSMEs in their transition to the formal economy",
      "associationRuleAssociation": "uip",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uip.org.py/centro-mipyme-cumple/",
      "associationRuleUrlProvenance": ":official-uip-org-py",
      "associationRuleSourceArticle": "Centro Mi Pyme Cumple page, Sobre el centro",
      "associationRuleSourceQuote": "El Centro Mi Pyme Cumple es una iniciativa de la UIP, CNCSP, CAPACO, UCA y la OIT que busca apoyar a las mipymes de Paraguay en su transición hacia la economía formal.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":labor\",\":compliance\"]",
      "associationRuleDateUnknownBecause": ":page-does-not-date-it",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry76",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[36]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[36]",
      "associationRuleId": "uip.90th-anniversary",
      "associationRuleTitle": "UIP marked 90 years of institutional life with an anniversary dinner (UIP news post of 17/09/2026; the post does not date the dinner itself)",
      "associationRuleAssociation": "uip",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uip.org.py/2026/09/17/la-uip-celebro-sus-90-anos-con-una-mirada-sobre-la-idustria-paraguaya-y-nuevos-anuncios-para-el-sector/",
      "associationRuleUrlProvenance": ":official-uip-org-py",
      "associationRuleSourceArticle": "Noticias: 'La UIP celebró sus 90 años ...' (17/09/2026)",
      "associationRuleSourceQuote": "La Unión Industrial Paraguaya (UIP) conmemoró sus 90 años de vida institucional con una cena aniversario",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":history\",\":governance\"]",
      "associationRuleDateUnknownBecause": ":post-does-not-date-the-event",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry76",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[37]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/data/datascript-tx.edn#item[37]",
      "associationRuleId": "uip.fogain-decree-at-90th",
      "associationRuleTitle": "The decree creating the Fondo de Garantía Industrial (FOGAIN) was signed by the President of the Republic during UIP's 90th-anniversary celebration",
      "associationRuleAssociation": "uip",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PRY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://uip.org.py/2026/09/17/la-uip-celebro-sus-90-anos-con-una-mirada-sobre-la-idustria-paraguaya-y-nuevos-anuncios-para-el-sector/",
      "associationRuleUrlProvenance": ":official-uip-org-py",
      "associationRuleSourceArticle": "Noticias: 'La UIP celebró sus 90 años ...', FOGAIN paragraph",
      "associationRuleSourceQuote": "A esta herramienta se suma el Fondo de Garantía Industrial (FOGAIN), cuyo decreto de creación fue firmado durante la celebración por el presidente de la República,",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":finance\",\":policy\"]",
      "associationRuleDateUnknownBecause": ":post-does-not-date-the-event",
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
            "uip.initial-meeting-1936-07-08"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Owners and representatives of 55 industries met at the Banco de la República on 8 July 1936, the initial step toward founding UIP"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uip"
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
            "PRY"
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
            "https://uip.org.py/historia/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uip-org-py"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Historia page, third paragraph"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Al fin, el 8 de julio de 1936 se reunían en el Banco de la República, los propietarios y representantes de 55 industrias"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1936-07-08"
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
            "uip.founding-1936-09-20"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Unión Industrial Paraguaya (UIP) was definitively constituted on 20 September 1936, at an assembly that also accepted its bylaws"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uip"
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
            "PRY"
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
            "https://uip.org.py/institucional/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uip-org-py"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Institucional page, Nuestra historia, 'Constitución de la UIP'"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "El 20 de septiembre de 1936, se llevó a cabo una asamblea que culminó con la constitución definitiva de la UIP y la aceptación de sus estatutos sociales"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1936-09-20"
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
            "uip.first-preliminary-assembly-1936-07-28"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "UIP's first preliminary assembly was held on 28 July 1936 and recommended forming a steering committee"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uip"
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
            "PRY"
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
            "https://uip.org.py/institucional/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uip-org-py"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Institucional page, Nuestra historia, 'Primera Asamblea Preliminar'"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "El 28 de julio de 1936, se celebró la primera asamblea preliminar, donde se recomendó la formación de una comisión directiva."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1936-07-28"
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
            "uip.mission"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "UIP's mission: a business association representing the interests of the industrial sector, driving its development and competitiveness nationally and internationally"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uip"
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
            "PRY"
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
            "https://uip.org.py/institucional/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uip-org-py"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Institucional page, Misión"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Somos un gremio empresarial, que representa los intereses del sector industrial impulsando su desarrollo y competitividad, a nivel nacional e internacional."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-does-not-date-it"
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
            "uip.vision"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "UIP's vision: to consolidate itself as a leading, internationally recognized business association contributing to the country's industrial development"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uip"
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
            "PRY"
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
            "https://uip.org.py/institucional/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uip-org-py"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Institucional page, Visión"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Consolidarnos como gremio empresarial líder, reconocido a nivel internacional, contribuyendo al desarrollo industrial del país."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-does-not-date-it"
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
            "uip.value-integrity"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "UIP value 'Integridad': it fosters ethical and transparent working practices among members, maintaining high standards of conduct"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uip"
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
            "PRY"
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
            "https://uip.org.py/institucional/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uip-org-py"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Institucional page, Nuestros valores, Integridad"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Fomentamos prácticas de trabajo éticas y transparentes entre los miembros del gremio, manteniendo altos estándares de conducta."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-does-not-date-it"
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
            "uip.value-commitment"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "UIP value 'Compromiso': it takes positions defending national industry, the environment, formal work, women's empowerment and the elimination of child labour"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uip"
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
            "PRY"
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
            "https://uip.org.py/institucional/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uip-org-py"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Institucional page, Nuestros valores, Compromiso"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Asumimos posturas en defensa de la industria nacional, el medio ambiente, el trabajo formal, el empoderamiento de la mujer y la eliminación del trabajo infantil."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-does-not-date-it"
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
            "uip.axis-representation"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "UIP strategic axis 'Representatividad': it defends the association's interests before government, advocating policies favourable to industrial development"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uip"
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
            "PRY"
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
            "https://uip.org.py/institucional/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uip-org-py"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Institucional page, Ejes estratégicos, Representatividad"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Defendemos los intereses del gremio a nivel gubernamental, abogando por políticas que favorezcan el desarrollo de la industria y la creación de un entorno empresarial favorable."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-does-not-date-it"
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
            "uip.branches-guaira-alto-parana"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "UIP has a branch in the Guairá department and an office for administrative procedures and certificates of origin in the Alto Paraná department"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uip"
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
            "PRY"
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
            "https://uip.org.py/institucional/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uip-org-py"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Institucional page, Filiales"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "La Unión Industrial Paraguaya cuenta con una filial en el departamento de Guairá y una oficina para trámites administrativos y de emisión de certificados de origen en el Departamento de Alto Paraná."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-does-not-date-it"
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
            "uip.statute-art1-legal-nature"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statute Art. 1: UIP is a non-profit civil entity founded on 20 September 1936, with legal personality recognized by Decree No. 7197, organized as a federative association of industrial associations and companies"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uip"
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
            "PRY"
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
            "https://uip.org.py/wp-content/uploads/2023/12/UIP_Estatuto.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uip-org-py"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatutos de la Unión Industrial Paraguaya, Capítulo I, Art. 1°"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "La UNIÓN INDUSTRIAL PARAGUAYA (UIP), es una entidad civil sin fines de lucro, fundada el 20 de Setiembre de 1936, con personería jurídica reconocida por Decreto N° 7197 del 3 de diciembre del mismo año, organizada como Asociación Federativa que se integra con gremios y empresas industriales"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1936-09-20"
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
            "uip.statute-art2-domicile"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statute Art. 2: UIP's legal domicile is the capital of the Republic"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uip"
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
            "PRY"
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
            "https://uip.org.py/wp-content/uploads/2023/12/UIP_Estatuto.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uip-org-py"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatutos, Capítulo I, Art. 2°"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "La Unión Industrial Paraguaya, tendrá su domicilio legal en la Capital de la República."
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
            "uip.statute-art3-industrial-development"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statute Art. 3(a): UIP's first aim is to further the country's industrial development, promoting suitable laws of defence and promotion"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uip"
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
            "PRY"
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
            "https://uip.org.py/wp-content/uploads/2023/12/UIP_Estatuto.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uip-org-py"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatutos, Capítulo I, Finalidades, Art. 3° a."
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Propender al desarrollo industrial del país, su progreso, perfeccionamiento y consolidación, propiciando la sanción de adecuadas leyes de defensa y fomento."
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
            "uip.statute-art3-worker-skills"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statute Art. 3(b): UIP promotes measures to raise the professional and technical capacity of industrial workers"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uip"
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
            "PRY"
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
            "https://uip.org.py/wp-content/uploads/2023/12/UIP_Estatuto.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uip-org-py"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatutos, Capítulo I, Finalidades, Art. 3° b."
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Promover medidas tendientes a elevar el nivel de la capacidad profesional y técnica del trabajador industrial, para aumentar su productividad y mejorar su nivel de vida y bienestar."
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
                  "name": "labor"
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
            "uip.statute-art3-no-politics"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statute Art. 3(i): UIP must prevent political or religious activities and racial discrimination within it"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uip"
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
            "PRY"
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
            "https://uip.org.py/wp-content/uploads/2023/12/UIP_Estatuto.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uip-org-py"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatutos, Capítulo I, Finalidades, Art. 3° i."
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Evitar que, en su seno, se realicen actividades de índole política y religiosa o discriminación racial."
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
            "uip.statute-art3-labor-conflicts"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statute Art. 3(j): UIP studies conflicts between capital and labour and may organize conciliation or arbitration tribunals"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uip"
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
            "PRY"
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
            "https://uip.org.py/wp-content/uploads/2023/12/UIP_Estatuto.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uip-org-py"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatutos, Capítulo I, Finalidades, Art. 3° j."
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Estudiar los conflictos entre el capital, el trabajo y los recursos humanos, perseguir la mejor armonía entre estos factores y buscar soluciones concordantes con la justicia y las leyes del país. Para el efecto, podrá organizar tribunales de conciliación o de arbitraje"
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
            "uip.statute-art13-member-categories"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statute Art. 13: there are three membership categories -- active, adherent and honorary; active members are industrial companies and associations"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uip"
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
            "PRY"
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
            "https://uip.org.py/wp-content/uploads/2023/12/UIP_Estatuto.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uip-org-py"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatutos, Capítulo II, Categorías, Art. 13°"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Habrá 3 (tres) categorías de socios: activos, adherentes y honorarios. Los socios activos serán empresas y gremios industriales."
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
            "uip.statute-art27-arrears"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statute Art. 27(a): failure to pay six overdue monthly dues is a cause for losing membership"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uip"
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
            "PRY"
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
            "https://uip.org.py/wp-content/uploads/2023/12/UIP_Estatuto.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uip-org-py"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatutos, Capítulo II, Art. 27° a."
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Son causales para perder el carácter de asociado: a. La falta de pago de 6 (seis) mensualidades vencidas."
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
            "uip.statute-art36-assembly-supreme"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statute Art. 36: the Assembly is UIP's highest authority"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uip"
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
            "PRY"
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
            "https://uip.org.py/wp-content/uploads/2023/12/UIP_Estatuto.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uip-org-py"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatutos, Capítulo V, De las Asambleas, Art. 36°"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "La Asamblea es la máxima autoridad de la UIP."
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
            "uip.statute-art58-president-term"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statute Art. 58: UIP's President serves a three-year term, re-electable for one further three-year term"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uip"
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
            "PRY"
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
            "https://uip.org.py/wp-content/uploads/2023/12/UIP_Estatuto.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uip-org-py"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatutos, Capítulo V, Duración en sus funciones, Art. 58°"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "El Presidente de la Unión Industrial Paraguaya durará en su mandato 3 (tres) años y podrá ser reelecto por un periodo más de 3 (tres) años"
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
            "uip.statute-art81-honor-tribunal"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statute Art. 81: the Tribunal de Honor interprets and assesses the ethical conduct of members and authorities under the Statute and the Code of Conduct"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uip"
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
            "PRY"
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
            "https://uip.org.py/wp-content/uploads/2023/12/UIP_Estatuto.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uip-org-py"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatutos, Capítulo VI, Del Tribunal de Honor, Art. 81°"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "El Tribunal de Honor es un órgano que tendrá por función la interpretación y valoración de la de conducta ética de los socios y autoridades de la UIP, de acuerdo a este Estatuto, el Código de Conducta"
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
            "uip.statute-art82-dissolution"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statute Art. 82: dissolution only by an extraordinary general assembly with a three-quarters quorum and a two-thirds favourable vote"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uip"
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
            "PRY"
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
            "https://uip.org.py/wp-content/uploads/2023/12/UIP_Estatuto.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uip-org-py"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatutos, Capítulo VII, Disolución, Art. 82°"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "La disolución de la Unión Industrial Paraguaya solo podrá ser resuelta por una asamblea general extraordinaria, convocada al efecto, requiriéndose un quórum de las tres cuartas partes de los asociados en actividad y la resolución favorable de dos tercios de los asociados."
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
            "uip.statute-approved-1936-09-20"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Statute was approved by the general assembly of members of 20 September 1936 (the Statute's closing approval note)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uip"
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
            "PRY"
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
            "https://uip.org.py/wp-content/uploads/2023/12/UIP_Estatuto.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uip-org-py"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatutos, closing approval note"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "ESTE ESTATUTO FUE APROBADO POR LA ASAMBLEA GENERAL DE SOCIOS DEL DÍA 20/IX/1936"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1936-09-20"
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
                  "name": "statute"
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
            "uip.statute-current-reform-2023-03-13"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The current Statute reforms were adopted by an extraordinary general assembly of 25 January 2022 and approved by Executive Decree No. 8953 of 13 March 2023"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uip"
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
            "PRY"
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
            "https://uip.org.py/wp-content/uploads/2023/12/UIP_Estatuto.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uip-org-py"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatutos, closing approval note"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "LAS ACTUALES REFORMAS POR ASAMBLEA GENERAL EXTAORDINARIA DE FECHA 25/I/2022 Y POR DECRETO DEL PODER EJECUTIVO N° 8953 DE FECHA 13/III/2023"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "association-rule"
            },
            "2023-03-13"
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
            "uip.code-of-conduct-2019-12-17"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "UIP's Code of Conduct was examined and approved by the Consejo Directivo in ordinary session on 17 December 2019"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uip"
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
            "PRY"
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
            "https://uip.org.py/wp-content/uploads/2023/12/UIP_Codigo_Conducta.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uip-org-py"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Código de Conducta de la Unión Industrial Paraguaya, preamble"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "En la ciudad de Asunción, a los 17 días del mes de diciembre del año 2019 se reúne el Consejo Directivo en Sesión Ordinaria"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2019-12-17"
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
            "uip.code-transparency"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Code of Conduct Art. 7: UIP's governing bodies observe the principle of transparency in their management"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uip"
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
            "PRY"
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
            "https://uip.org.py/wp-content/uploads/2023/12/UIP_Codigo_Conducta.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uip-org-py"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Código de Conducta, Artículo 7 (Principios de conducta), Transparencia"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Los Órganos de Gobierno de la Unión Industrial Paraguaya observarán el principio de transparencia en su gestión."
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
            "uip.code-conflict-of-interest"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Code of Conduct Art. 8: a governing-body member with a personal or professional interest must abstain from taking part, voting and being present during the decision"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uip"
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
            "PRY"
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
            "https://uip.org.py/wp-content/uploads/2023/12/UIP_Codigo_Conducta.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uip-org-py"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Código de Conducta, Artículo 8, Situación de conflictos de interés"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Ante la existencia de cualquier interés personal o profesional, el miembro de los Órganos de Gobierno o cargo de la institución deberá abstenerse no solo de intervenir y votar, sino también de hallarse presente durante la toma de decisión."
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
            "uip.quality-policy-iso-9001"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "UIP's Quality Policy commits to excellence and innovation based on the continual-improvement principles of ISO 9001:2015"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uip"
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
            "PRY"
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
            "https://uip.org.py/wp-content/uploads/2024/08/PoliticaDeCalidad.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uip-org-py"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Política de Calidad (signed statement)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Trabajamos en función de la excelencia y la innovación, basándonos en los principios de mejora continua de norma internacional ISO 9001:2015."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "date-is-separated-from-span-by-a-signatory-name"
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
                  "name": "compliance"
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
            "uip.communication-policy-2024-12-10"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "UIP's Communication and Institutional Image Policy was presented and approved in session No. 9 of the Consejo Directivo on 10 December 2024"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uip"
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
            "PRY"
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
            "https://uip.org.py/wp-content/uploads/2025/02/POLITICA-DE-COMUNICACION-E-IMAGEN-INSTITUCIONAL.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uip-org-py"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Política de Comunicación de la Unión Industrial Paraguaya, closing line"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Documento presentado y aprobado en sesión del Consejo Directivo N° 9. 10 de diciembre de 2024."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2024-12-10"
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
            "uip.communication-policy-logo-restrictions"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Communication Policy 3.1: use of the UIP logo is prohibited in political or religious activities or those implying conflicts of interest"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uip"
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
            "PRY"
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
            "https://uip.org.py/wp-content/uploads/2025/02/POLITICA-DE-COMUNICACION-E-IMAGEN-INSTITUCIONAL.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uip-org-py"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Política de Comunicación, 3.1 Uso del Logo e Imagen Institucional, Limitaciones"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Queda prohibido el uso del logo en: • Actividades políticas, religiosas o que impliquen conflictos de interés."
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
            "uip.certificates-of-origin"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "UIP issues Certificates of Origin for the whole tariff universe except wood and its derivatives"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uip"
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
            "PRY"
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
            "https://uip.org.py/certificaciones/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uip-org-py"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Dpto. de Certificaciones page, Certificado de Origen"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "La Unión Industrial Paraguaya (UIP), presta el servicio de expedición del Certificado de Origen, para el universo arancelario, excepto madera y sus derivados."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-does-not-date-it"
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
                  "name": "trade"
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
            "uip.cee-economic-studies"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "UIP's Centro de Estudios Económicos (CEE) promotes better business decision-making in Paraguay based on research and economic analysis"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uip"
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
            "PRY"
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
            "https://uip.org.py/cee/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uip-org-py"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Centro de Estudios Económicos page"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "El Centro de Estudios Económicos (CEE) de la UIP es el órgano que promueve la permanente mejora en la toma decisiones a nivel empresarial del Paraguay, basada en la investigación, la prospección y el análisis exhaustivo de la realidad económica del país"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-does-not-date-it"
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
            "uip.paraguayo-como-vos-2015"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "UIP Joven's 'Paraguayo Como Vos' campaign, the largest national campaign promoting Paraguayan industry, was born in 2015 in an alliance with the Ministry of Industry and Commerce and the supermarket chamber"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uip"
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
            "PRY"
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
            "https://uip.org.py/uip-joven/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uip-org-py"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "UIP Joven page, Actividades Destacadas, Campaña Paraguayo Como Vos"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Se trata de la mayor campaña nacional de promoción de la industria paraguaya que nace en el año 2015 en el marco de una alianza con el Ministerio de Industria y Comercio y la Cámara Paraguaya de Supermercados"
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
                  "name": "trade"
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
            "uip.child-labour-drawing-contest-2013"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Comisión de Damas page states UIP's annual 'No al Trabajo Infantil' drawing contest began in 2013 and has run yearly except in pandemic years (the contest's own page says 'Desde 2016'; see uip.child-labour-drawing-contest-since-2016)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uip"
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
            "PRY"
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
            "https://uip.org.py/comision-de-damas/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uip-org-py"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Comisión de Damas page, Actividad destacada"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "El concurso tuvo sus inicios en el año 2013 y desde entonces se realiza de forma anual, con la excepción de los años afectados por la pandemia del COVID."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2013"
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
                  "name": "labor"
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
            "uip.child-labour-drawing-contest-since-2016"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The contest's own page states that since 2016 thousands of children have taken part in UIP's 'No al Trabajo Infantil' drawing initiative (the Comisión de Damas page gives 2013; both are recorded as each page states them)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uip"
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
            "PRY"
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
            "https://uip.org.py/no-al-trabajo-infantil/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uip-org-py"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Concurso de Dibujo - No al Trabajo Infantil page, 'Diez años de compromiso'"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Desde 2016, miles de niños y niñas han participado con sus dibujos en esta iniciativa que se ha convertido en un referente de compromiso social de la UIP."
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
                  "name": "labor"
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
            "uip.fundacion-industrial"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Fundación Industrial is a UIP financial instrument that seeks to accelerate the growth of industries and companies through accessible services"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uip"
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
            "PRY"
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
            "https://uip.org.py/fundacion-industrial/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uip-org-py"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Fundación Industrial page, Misión"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Somos una herramienta financiera de la UIP, que busca acelerar el crecimiento de las industrias y empresas de otros sectores a través de servicios innovadores y accesibles."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-does-not-date-it"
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
                  "name": "finance"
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
            "uip.centro-mipyme-cumple"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Centro Mi Pyme Cumple is an initiative of UIP, CNCSP, CAPACO, UCA and the ILO supporting Paraguayan MSMEs in their transition to the formal economy"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uip"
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
            "PRY"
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
            "https://uip.org.py/centro-mipyme-cumple/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uip-org-py"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Centro Mi Pyme Cumple page, Sobre el centro"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "El Centro Mi Pyme Cumple es una iniciativa de la UIP, CNCSP, CAPACO, UCA y la OIT que busca apoyar a las mipymes de Paraguay en su transición hacia la economía formal."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-does-not-date-it"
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
                  "name": "labor"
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
            "uip.90th-anniversary"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "UIP marked 90 years of institutional life with an anniversary dinner (UIP news post of 17/09/2026; the post does not date the dinner itself)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uip"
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
            "PRY"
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
            "https://uip.org.py/2026/09/17/la-uip-celebro-sus-90-anos-con-una-mirada-sobre-la-idustria-paraguaya-y-nuevos-anuncios-para-el-sector/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uip-org-py"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Noticias: 'La UIP celebró sus 90 años ...' (17/09/2026)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "La Unión Industrial Paraguaya (UIP) conmemoró sus 90 años de vida institucional con una cena aniversario"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "post-does-not-date-the-event"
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
            "uip.fogain-decree-at-90th"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The decree creating the Fondo de Garantía Industrial (FOGAIN) was signed by the President of the Republic during UIP's 90th-anniversary celebration"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uip"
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
            "PRY"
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
            "https://uip.org.py/2026/09/17/la-uip-celebro-sus-90-anos-con-una-mirada-sobre-la-idustria-paraguaya-y-nuevos-anuncios-para-el-sector/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uip-org-py"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Noticias: 'La UIP celebró sus 90 años ...', FOGAIN paragraph"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "A esta herramienta se suma el Fondo de Garantía Industrial (FOGAIN), cuyo decreto de creación fue firmado durante la celebración por el presidente de la República,"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "post-does-not-date-the-event"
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
                  "name": "finance"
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
      }
    ]
  }
] as const;
