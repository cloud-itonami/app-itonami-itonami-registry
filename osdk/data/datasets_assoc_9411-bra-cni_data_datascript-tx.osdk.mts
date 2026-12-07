// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-bra-cni/data/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-bra-cni/data/datascript-tx.edn",
  "sourceSha256": "4d307eb5dff509643b8bf065e9d7ded45090e5ad74da966cfacc0b6331da099f",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "DataDatascriptTxEntry49"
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
    "occurrences": 11
  },
  {
    "ednKey": ":association-rule/date-unknown-because",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "date-unknown-because",
    "osdkProperty": "associationRuleDateUnknownBecause",
    "occurrences": 19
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
    "objectApiName": "DataDatascriptTxEntry49",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[0]",
      "associationRuleId": "cni.self-description",
      "associationRuleTitle": "CNI describes itself as the principal representative of Brazil's industrial sector, pursuing its promotion and efficiency",
      "associationRuleAssociation": "cni",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "BRA",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://cni.portaldaindustria.com.br/pt/institucional",
      "associationRuleUrlProvenance": ":official-cni-portaldaindustria",
      "associationRuleSourceArticle": "Institucional",
      "associationRuleSourceQuote": "Somos a Confederação Nacional da Indústria (CNI), principal representante do setor industrial do Brasil, em busca da sua promoção e eficiência.",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry49",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[1]",
      "associationRuleId": "cni.confederative-system-size",
      "associationRuleTitle": "CNI states it leads the Confederative System of Industrial Union Representation, formed by the 27 state and Federal District industry federations and more than 1,350 unions (figures as CNI states them)",
      "associationRuleAssociation": "cni",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "BRA",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://cni.portaldaindustria.com.br/pt/institucional",
      "associationRuleUrlProvenance": ":official-cni-portaldaindustria",
      "associationRuleSourceArticle": "Institucional (Representação)",
      "associationRuleSourceQuote": "O Sistema Confederativo da Representação Sindical da Indústria é liderado por nós, da CNI, e formado pelas 27 federações das indústrias dos estados e do Distrito Federal e pelos mais de 1.350 sindicatos de todas as unidades federativas do país.",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\",\":membership\"]",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry49",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[2]",
      "associationRuleId": "cni.representation-mandate",
      "associationRuleTitle": "CNI represents Brazilian industry in national and foreign bodies and defends the sector's interests before the Executive, Legislative and Judiciary and international organisations",
      "associationRuleAssociation": "cni",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "BRA",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://cni.portaldaindustria.com.br/pt/institucional",
      "associationRuleUrlProvenance": ":official-cni-portaldaindustria",
      "associationRuleSourceArticle": "Institucional (Representação)",
      "associationRuleSourceQuote": "Representamos a indústria brasileira em diversas instâncias nacionais e do exterior, além de defendermos os interesses do setor junto aos poderes Executivo, Legislativo e Judiciário, bem como em organismos internacionais.",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":policy\",\":international\"]",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry49",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[3]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[3]",
      "associationRuleId": "cni.federation-autonomy",
      "associationRuleTitle": "CNI and its industry federations each have their own legal personality and patrimonial, financial and administrative autonomy",
      "associationRuleAssociation": "cni",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "BRA",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://cni.portaldaindustria.com.br/pt/institucional/sistema-confederativo",
      "associationRuleUrlProvenance": ":official-cni-portaldaindustria",
      "associationRuleSourceArticle": "Sistema Confederativo",
      "associationRuleSourceQuote": "A CNI e as nossas federações das indústria têm personalidade jurídica própria e autonomia patrimonial, financeira e administrativa.",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\",\":membership\"]",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry49",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[4]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[4]",
      "associationRuleId": "cni.union-contribution-optional-2017",
      "associationRuleTitle": "From 2017, Law 13.467/17's new wording of CLT articles 578 and 579 made the union contribution optional (as CNI states it)",
      "associationRuleAssociation": "cni",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "BRA",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://cni.portaldaindustria.com.br/pt/institucional/sistema-confederativo",
      "associationRuleUrlProvenance": ":official-cni-portaldaindustria",
      "associationRuleSourceArticle": "Sistema Confederativo (Contribuição sindical)",
      "associationRuleSourceQuote": "A partir de 2017, com a Lei 13.467/17 , a nova redação dos artigos 578 e 579 da CLT tornou a contribuição sindical facultativa",
      "associationRuleDateUnknownBecause": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":labor\",\":membership\"]",
      "associationRuleEstablishedDate": "2017",
      "associationRuleDatePrecision": ":year",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry49",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[5]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[5]",
      "associationRuleId": "cni.union-contribution-split",
      "associationRuleTitle": "CNI states the union contribution is split 60% to the category's union, 20% to the MTE Special Employment and Wage account, 15% to the state federation and 5% to CNI",
      "associationRuleAssociation": "cni",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "BRA",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://cni.portaldaindustria.com.br/pt/institucional/sistema-confederativo",
      "associationRuleUrlProvenance": ":official-cni-portaldaindustria",
      "associationRuleSourceArticle": "Sistema Confederativo (Contribuição sindical)",
      "associationRuleSourceQuote": "60% sindicato que representa a categoria 20% conta Especial Emprego e Salário do MTE 15% federação das indústrias do estado ou DF 5% Confederação Nacional da Indústria (CNI)",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":membership\",\":governance\"]",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry49",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[6]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[6]",
      "associationRuleId": "cni.national-industry-forum",
      "associationRuleTitle": "The National Industry Forum (FNI) is a consultative body of CNI's board, formed by more than 70 presidents of national sectoral industry associations",
      "associationRuleAssociation": "cni",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "BRA",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://cni.portaldaindustria.com.br/pt/institucional/foruns-e-conselhos",
      "associationRuleUrlProvenance": ":official-cni-portaldaindustria",
      "associationRuleSourceArticle": "Fóruns e Conselhos (Fórum Nacional da Indústria)",
      "associationRuleSourceQuote": "O Fórum Nacional da Indústria (FNI) é um órgão consultivo da nossa diretoria para alinhar, definir e indicar prioridades, além de orientar a ação de influência da indústria nacional. É formado por mais de 70 presidentes de associações setoriais nacionais da indústria",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\",\":policy\"]",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry49",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[7]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[7]",
      "associationRuleId": "cni.thematic-councils",
      "associationRuleTitle": "Each CNI thematic council is formed by 30 representatives of industry federations and national sectoral associations",
      "associationRuleAssociation": "cni",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "BRA",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://cni.portaldaindustria.com.br/pt/institucional/foruns-e-conselhos",
      "associationRuleUrlProvenance": ":official-cni-portaldaindustria",
      "associationRuleSourceArticle": "Fóruns e Conselhos (Conselhos temáticos)",
      "associationRuleSourceQuote": "Cada conselho é formados por 30 representantes de federações das indústrias e de associações nacionais setoriais.",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\",\":policy\"]",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry49",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[8]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[8]",
      "associationRuleId": "cni.compliance-program",
      "associationRuleTitle": "The Compliance and Integrity Programme of the national entities of the Sistema Indústria is a set of guidelines, norms and procedures for conformity with laws, regulations, ethical standards and internal policies",
      "associationRuleAssociation": "cni",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "BRA",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://cni.portaldaindustria.com.br/pt/institucional/programa-de-compliance",
      "associationRuleUrlProvenance": ":official-cni-portaldaindustria",
      "associationRuleSourceArticle": "Programa de Compliance",
      "associationRuleSourceQuote": "O Programa de Compliance e Integridade das entidades e órgãos nacionais do Sistema Indústria consiste em um conjunto de diretrizes, normas e procedimentos que visam à conformidade das atividades com leis, regulamentos, padrões éticos e políticas internas.",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\",\":compliance\"]",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry49",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[9]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[9]",
      "associationRuleId": "cni.statute-founding-1938",
      "associationRuleTitle": "CNI's statute (Art. 1) states CNI, a higher-grade union association, was founded on 12 August 1938",
      "associationRuleAssociation": "cni",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "BRA",
      "associationRuleKind": ":constitution",
      "associationRuleUrl": "https://cni.portaldaindustria.com.br/documents/d/cni/estatuto_da_cni",
      "associationRuleUrlProvenance": ":official-cni-portaldaindustria",
      "associationRuleSourceArticle": "Estatuto, Art. 1º",
      "associationRuleSourceQuote": "Art. 1º - A Confederação Nacional da Indústria, associação sindical de grau superior, fundada em 12 de agosto de 1938",
      "associationRuleDateUnknownBecause": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":constitution\",\":history\"]",
      "associationRuleEstablishedDate": "1938-08-12",
      "associationRuleDatePrecision": ":day",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry49",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[10]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[10]",
      "associationRuleId": "cni.ministerial-recognition-1938",
      "associationRuleTitle": "CNI's statute (Art. 1) states it was recognised by Ministerial Letter of 17 September 1938",
      "associationRuleAssociation": "cni",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "BRA",
      "associationRuleKind": ":constitution",
      "associationRuleUrl": "https://cni.portaldaindustria.com.br/documents/d/cni/estatuto_da_cni",
      "associationRuleUrlProvenance": ":official-cni-portaldaindustria",
      "associationRuleSourceArticle": "Estatuto, Art. 1º",
      "associationRuleSourceQuote": "reconhecida por Carta Ministerial de 17 de setembro de 1938",
      "associationRuleDateUnknownBecause": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":constitution\",\":history\"]",
      "associationRuleEstablishedDate": "1938-09-17",
      "associationRuleDatePrecision": ":day",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry49",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[11]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[11]",
      "associationRuleId": "cni.decree-ratification-1943",
      "associationRuleTitle": "CNI's statute (Art. 1) states its investiture was ratified by Federal Decree 12.321 of 30 April 1943",
      "associationRuleAssociation": "cni",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "BRA",
      "associationRuleKind": ":constitution",
      "associationRuleUrl": "https://cni.portaldaindustria.com.br/documents/d/cni/estatuto_da_cni",
      "associationRuleUrlProvenance": ":official-cni-portaldaindustria",
      "associationRuleSourceArticle": "Estatuto, Art. 1º",
      "associationRuleSourceQuote": "com investidura ratificada pelo Decreto Federal n.º12.321, de 30 de abril de 1943",
      "associationRuleDateUnknownBecause": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":constitution\",\":history\"]",
      "associationRuleEstablishedDate": "1943-04-30",
      "associationRuleDatePrecision": ":day",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry49",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[12]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[12]",
      "associationRuleId": "cni.statute-approved-2008",
      "associationRuleTitle": "The current CNI statute was approved by the Council of Representatives at meetings on 25 March and 29 April 2008 (the later meeting's date is recorded)",
      "associationRuleAssociation": "cni",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "BRA",
      "associationRuleKind": ":statute",
      "associationRuleUrl": "https://cni.portaldaindustria.com.br/documents/d/cni/estatuto_da_cni",
      "associationRuleUrlProvenance": ":official-cni-portaldaindustria",
      "associationRuleSourceArticle": "Estatuto (preâmbulo)",
      "associationRuleSourceQuote": "Aprovado pelo Conselho de Representantes em reuniões realizadas nos dias 25 de março e 29 de abril de 2008",
      "associationRuleDateUnknownBecause": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":governance\"]",
      "associationRuleEstablishedDate": "2008-04-29",
      "associationRuleDatePrecision": ":day",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry49",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[13]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[13]",
      "associationRuleId": "cni.statute-last-amended-2021",
      "associationRuleTitle": "The CNI statute was last amended by the Council of Representatives at meetings on 25 May and 29 June 2021 (the later meeting's date is recorded)",
      "associationRuleAssociation": "cni",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "BRA",
      "associationRuleKind": ":statute",
      "associationRuleUrl": "https://cni.portaldaindustria.com.br/documents/d/cni/estatuto_da_cni",
      "associationRuleUrlProvenance": ":official-cni-portaldaindustria",
      "associationRuleSourceArticle": "Estatuto (preâmbulo)",
      "associationRuleSourceQuote": "e nos dias 25 de maio de 2021 e 29 de junho de 2021",
      "associationRuleDateUnknownBecause": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":governance\"]",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": ":day",
      "associationRuleLastRevisedDate": "2021-06-29"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry49",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[14]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[14]",
      "associationRuleId": "cni.no-party-politics",
      "associationRuleTitle": "CNI's statute (Art. 7) forbids CNI from party-political activity",
      "associationRuleAssociation": "cni",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "BRA",
      "associationRuleKind": ":statute",
      "associationRuleUrl": "https://cni.portaldaindustria.com.br/documents/d/cni/estatuto_da_cni",
      "associationRuleUrlProvenance": ":official-cni-portaldaindustria",
      "associationRuleSourceArticle": "Estatuto, Art. 7º",
      "associationRuleSourceQuote": "Art. 7º - É vedado à CNI o exercício de atividades político-partidárias",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":governance\"]",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry49",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[15]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[15]",
      "associationRuleId": "cni.senai-sesi-direction",
      "associationRuleTitle": "CNI's statute (Art. 4) gives CNI the exclusive prerogative to organise, administer and direct SENAI and SESI",
      "associationRuleAssociation": "cni",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "BRA",
      "associationRuleKind": ":statute",
      "associationRuleUrl": "https://cni.portaldaindustria.com.br/documents/d/cni/estatuto_da_cni",
      "associationRuleUrlProvenance": ":official-cni-portaldaindustria",
      "associationRuleSourceArticle": "Estatuto, Art. 4º",
      "associationRuleSourceQuote": "organizar, orientar, administrar e dirigir, com exclusividade, o Serviço Nacional de Aprendizagem Industrial (SENAI) e o Serviço Social da Indústria (SESI)",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":labor\"]",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry49",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[16]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[16]",
      "associationRuleId": "cni.international-affiliation",
      "associationRuleTitle": "CNI's statute (Art. 6) allows CNI to affiliate with international entities or organisations",
      "associationRuleAssociation": "cni",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "BRA",
      "associationRuleKind": ":statute",
      "associationRuleUrl": "https://cni.portaldaindustria.com.br/documents/d/cni/estatuto_da_cni",
      "associationRuleUrlProvenance": ":official-cni-portaldaindustria",
      "associationRuleSourceArticle": "Estatuto, Art. 6º",
      "associationRuleSourceQuote": "Art. 6º - A CNI poderá filiar-se a entidades ou organismos internacionais",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":international\"]",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry49",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[17]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[17]",
      "associationRuleId": "cni.one-federation-per-state",
      "associationRuleTitle": "CNI's statute (Art. 10) admits only one industry federation per state or the Federal District",
      "associationRuleAssociation": "cni",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "BRA",
      "associationRuleKind": ":statute",
      "associationRuleUrl": "https://cni.portaldaindustria.com.br/documents/d/cni/estatuto_da_cni",
      "associationRuleUrlProvenance": ":official-cni-portaldaindustria",
      "associationRuleSourceArticle": "Estatuto, Art. 10",
      "associationRuleSourceQuote": "Somente será concedida filiação a uma única Federação das Indústrias por Estado ou no Distrito Federal.",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":membership\"]",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry49",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[18]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[18]",
      "associationRuleId": "cni.council-of-representatives",
      "associationRuleTitle": "CNI's statute (Art. 19) makes the Council of Representatives CNI's highest power, composed of two delegates from each affiliated federation",
      "associationRuleAssociation": "cni",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "BRA",
      "associationRuleKind": ":statute",
      "associationRuleUrl": "https://cni.portaldaindustria.com.br/documents/d/cni/estatuto_da_cni",
      "associationRuleUrlProvenance": ":official-cni-portaldaindustria",
      "associationRuleSourceArticle": "Estatuto, Art. 19",
      "associationRuleSourceQuote": "Art. 19 - O Conselho de Representantes, poder máximo da CNI, compõe-se de dois delegados representantes de cada Federação filiada, eleitos pelo respectivo conselho de representantes.",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":governance\"]",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry49",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[19]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[19]",
      "associationRuleId": "cni.council-meets-four-times",
      "associationRuleTitle": "CNI's statute (Art. 22) requires the Council of Representatives to meet at least four times a year",
      "associationRuleAssociation": "cni",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "BRA",
      "associationRuleKind": ":statute",
      "associationRuleUrl": "https://cni.portaldaindustria.com.br/documents/d/cni/estatuto_da_cni",
      "associationRuleUrlProvenance": ":official-cni-portaldaindustria",
      "associationRuleSourceArticle": "Estatuto, Art. 22",
      "associationRuleSourceQuote": "Art. 22 - O Conselho de Representantes se reunirá, no mínimo, 4 (quatro) vezes por ano",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":governance\"]",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry49",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[20]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[20]",
      "associationRuleId": "cni.statute-reform-supermajority",
      "associationRuleTitle": "CNI's statute (Art. 24 §1) requires approval by three fifths of affiliated federations in two extraordinary meetings to reform the statute",
      "associationRuleAssociation": "cni",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "BRA",
      "associationRuleKind": ":statute",
      "associationRuleUrl": "https://cni.portaldaindustria.com.br/documents/d/cni/estatuto_da_cni",
      "associationRuleUrlProvenance": ":official-cni-portaldaindustria",
      "associationRuleSourceArticle": "Estatuto, Art. 24 § 1º",
      "associationRuleSourceQuote": "§ 1º - Para reforma do Estatuto da CNI será exigida a aprovação de 3/5 (três quintos) das Federações filiadas, em 2 (duas) reuniões extraordinárias",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":governance\"]",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry49",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[21]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[21]",
      "associationRuleId": "cni.board-four-year-term",
      "associationRuleTitle": "CNI's statute (Art. 26 §1) elects the Board for a four-year term",
      "associationRuleAssociation": "cni",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "BRA",
      "associationRuleKind": ":statute",
      "associationRuleUrl": "https://cni.portaldaindustria.com.br/documents/d/cni/estatuto_da_cni",
      "associationRuleUrlProvenance": ":official-cni-portaldaindustria",
      "associationRuleSourceArticle": "Estatuto, Art. 26 § 1º",
      "associationRuleSourceQuote": "para um mandato de 4 (quatro) anos",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":governance\"]",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry49",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[22]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[22]",
      "associationRuleId": "cni.president-one-reelection",
      "associationRuleTitle": "CNI's statute (Art. 26 §4) allows the President to be re-elected for only one subsequent term",
      "associationRuleAssociation": "cni",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "BRA",
      "associationRuleKind": ":statute",
      "associationRuleUrl": "https://cni.portaldaindustria.com.br/documents/d/cni/estatuto_da_cni",
      "associationRuleUrlProvenance": ":official-cni-portaldaindustria",
      "associationRuleSourceArticle": "Estatuto, Art. 26 § 4º",
      "associationRuleSourceQuote": "§ 4º - O Presidente somente poderá ser reeleito para um único período subseqüente.",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":governance\"]",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry49",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[23]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[23]",
      "associationRuleId": "cni.regional-vice-presidents",
      "associationRuleTitle": "CNI's statute (Art. 26 §7) distributes the five Executive Vice-President posts across Brazil's five geographic regions",
      "associationRuleAssociation": "cni",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "BRA",
      "associationRuleKind": ":statute",
      "associationRuleUrl": "https://cni.portaldaindustria.com.br/documents/d/cni/estatuto_da_cni",
      "associationRuleUrlProvenance": ":official-cni-portaldaindustria",
      "associationRuleSourceArticle": "Estatuto, Art. 26 § 7º",
      "associationRuleSourceQuote": "§ 7º - Os cargos dos cinco Vice-Presidentes Executivos deverão ser distribuídos pelas cinco regiões geográficas do Brasil.",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":governance\"]",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry49",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[24]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[24]",
      "associationRuleId": "cni.secret-ballot",
      "associationRuleTitle": "CNI's statute (Art. 63) holds elections by secret ballot",
      "associationRuleAssociation": "cni",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "BRA",
      "associationRuleKind": ":statute",
      "associationRuleUrl": "https://cni.portaldaindustria.com.br/documents/d/cni/estatuto_da_cni",
      "associationRuleUrlProvenance": ":official-cni-portaldaindustria",
      "associationRuleSourceArticle": "Estatuto, Art. 63",
      "associationRuleSourceQuote": "Art. 63 - As eleições processar-se-ão mediante escrutínio secreto.",
      "associationRuleDateUnknownBecause": ":article-does-not-date-itself",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":statute\",\":governance\"]",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry49",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[25]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[25]",
      "associationRuleId": "cni.predecessor-cib-1933",
      "associationRuleTitle": "Confederação Industrial do Brasil (CIB), CNI's direct predecessor, founded 25 January 1933 in Rio de Janeiro (FGV CPDOC historical dictionary)",
      "associationRuleAssociation": "cni",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "BRA",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www18.fgv.br/cpdoc/acervo/dicionarios/verbete-tematico/confederacao-nacional-da-industria-cni",
      "associationRuleUrlProvenance": ":fgv-cpdoc-corroborated",
      "associationRuleSourceArticle": "Verbete temático: Confederação Nacional da Indústria (CNI) — Antecedentes",
      "associationRuleSourceQuote": "Em 25 de janeiro de 1933, por iniciativa de algumas federações estaduais, foi fundada no Rio de Janeiro, então Distrito Federal, a Confederação Industrial do Brasil (CIB)",
      "associationRuleDateUnknownBecause": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\",\":history\"]",
      "associationRuleEstablishedDate": "1933-01-25",
      "associationRuleDatePrecision": ":day",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry49",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[26]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[26]",
      "associationRuleId": "cni.founding-1938",
      "associationRuleTitle": "Confederação Nacional da Indústria (CNI) created 12 August 1938 and recognised by the Ministry of Labour, Industry and Commerce on 17 September of the same year (FGV CPDOC historical dictionary)",
      "associationRuleAssociation": "cni",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "BRA",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www18.fgv.br/cpdoc/acervo/dicionarios/verbete-tematico/confederacao-nacional-da-industria-cni",
      "associationRuleUrlProvenance": ":fgv-cpdoc-corroborated",
      "associationRuleSourceArticle": "Verbete temático: Confederação Nacional da Indústria (CNI)",
      "associationRuleSourceQuote": "criada em 12 de agosto de 1938 e reconhecida por carta do Ministério do Trabalho, Indústria e Comércio em 17 de setembro do mesmo ano",
      "associationRuleDateUnknownBecause": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\",\":history\"]",
      "associationRuleEstablishedDate": "1938-08-12",
      "associationRuleDatePrecision": ":day",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry49",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[27]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[27]",
      "associationRuleId": "cni.corporatist-decree-1939",
      "associationRuleTitle": "CNI, like all union bodies of the Estado Novo, was brought under Decree-Law 1.402 of 5 July 1939, which set up the corporatist organisation of industry (FGV CPDOC)",
      "associationRuleAssociation": "cni",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "BRA",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www18.fgv.br/cpdoc/acervo/dicionarios/verbete-tematico/confederacao-nacional-da-industria-cni",
      "associationRuleUrlProvenance": ":fgv-cpdoc-corroborated",
      "associationRuleSourceArticle": "Verbete temático: CNI — A CNI e o Decreto-Lei nº 1.402",
      "associationRuleSourceQuote": "Decreto-Lei nº 1.402, de 5 de julho de 1939, que estabelecia a organização corporativa da indústria",
      "associationRuleDateUnknownBecause": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":governance\",\":history\",\":labor\"]",
      "associationRuleEstablishedDate": "1939-07-05",
      "associationRuleDatePrecision": ":day",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry49",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[28]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[28]",
      "associationRuleId": "cni.senai-1942",
      "associationRuleTitle": "Decree-Law 4.048 of 22 January 1942 gave CNI the organisation and direction of SENAI (FGV CPDOC)",
      "associationRuleAssociation": "cni",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "BRA",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www18.fgv.br/cpdoc/acervo/dicionarios/verbete-tematico/confederacao-nacional-da-industria-cni",
      "associationRuleUrlProvenance": ":fgv-cpdoc-corroborated",
      "associationRuleSourceArticle": "Verbete temático: CNI — A CNI e a Segunda Guerra Mundial",
      "associationRuleSourceQuote": "Decreto-Lei nº 4.048, de 22 de janeiro de 1942, que atribuiu à CNI a organização e a direção do Serviço Nacional de Aprendizagem Industrial (Senai)",
      "associationRuleDateUnknownBecause": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":history\",\":labor\"]",
      "associationRuleEstablishedDate": "1942-01-22",
      "associationRuleDatePrecision": ":day",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry49",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[29]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/data/datascript-tx.edn#item[29]",
      "associationRuleId": "cni.sesi-1946",
      "associationRuleTitle": "SESI was created under CNI's charge by Decree-Law 9.043 of 1 July 1946 (FGV CPDOC)",
      "associationRuleAssociation": "cni",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "BRA",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www18.fgv.br/cpdoc/acervo/dicionarios/verbete-tematico/confederacao-nacional-da-industria-cni",
      "associationRuleUrlProvenance": ":fgv-cpdoc-corroborated",
      "associationRuleSourceArticle": "Verbete temático: CNI — A CNI e a Segunda Guerra Mundial",
      "associationRuleSourceQuote": "Em 1º de julho de 1946, pelo Decreto-Lei nº 9.043, foi criado o Serviço Social da Indústria (Sesi), a cargo da CNI",
      "associationRuleDateUnknownBecause": "",
      "associationRuleRetrievedAt": "2026-09-24",
      "associationRuleTopic": "[\":history\",\":labor\"]",
      "associationRuleEstablishedDate": "1946-07-01",
      "associationRuleDatePrecision": ":day",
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
            "cni.self-description"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CNI describes itself as the principal representative of Brazil's industrial sector, pursuing its promotion and efficiency"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cni"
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
            "BRA"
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
            "https://cni.portaldaindustria.com.br/pt/institucional"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cni-portaldaindustria"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Institucional"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Somos a Confederação Nacional da Indústria (CNI), principal representante do setor industrial do Brasil, em busca da sua promoção e eficiência."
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
            "cni.confederative-system-size"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CNI states it leads the Confederative System of Industrial Union Representation, formed by the 27 state and Federal District industry federations and more than 1,350 unions (figures as CNI states them)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cni"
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
            "BRA"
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
            "https://cni.portaldaindustria.com.br/pt/institucional"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cni-portaldaindustria"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Institucional (Representação)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "O Sistema Confederativo da Representação Sindical da Indústria é liderado por nós, da CNI, e formado pelas 27 federações das indústrias dos estados e do Distrito Federal e pelos mais de 1.350 sindicatos de todas as unidades federativas do país."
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
            "cni.representation-mandate"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CNI represents Brazilian industry in national and foreign bodies and defends the sector's interests before the Executive, Legislative and Judiciary and international organisations"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cni"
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
            "BRA"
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
            "https://cni.portaldaindustria.com.br/pt/institucional"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cni-portaldaindustria"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Institucional (Representação)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Representamos a indústria brasileira em diversas instâncias nacionais e do exterior, além de defendermos os interesses do setor junto aos poderes Executivo, Legislativo e Judiciário, bem como em organismos internacionais."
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
            "cni.federation-autonomy"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CNI and its industry federations each have their own legal personality and patrimonial, financial and administrative autonomy"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cni"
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
            "BRA"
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
            "https://cni.portaldaindustria.com.br/pt/institucional/sistema-confederativo"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cni-portaldaindustria"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Sistema Confederativo"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "A CNI e as nossas federações das indústria têm personalidade jurídica própria e autonomia patrimonial, financeira e administrativa."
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
            "cni.union-contribution-optional-2017"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "From 2017, Law 13.467/17's new wording of CLT articles 578 and 579 made the union contribution optional (as CNI states it)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cni"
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
            "BRA"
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
            "https://cni.portaldaindustria.com.br/pt/institucional/sistema-confederativo"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cni-portaldaindustria"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Sistema Confederativo (Contribuição sindical)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "A partir de 2017, com a Lei 13.467/17 , a nova redação dos artigos 578 e 579 da CLT tornou a contribuição sindical facultativa"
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
            "cni.union-contribution-split"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CNI states the union contribution is split 60% to the category's union, 20% to the MTE Special Employment and Wage account, 15% to the state federation and 5% to CNI"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cni"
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
            "BRA"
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
            "https://cni.portaldaindustria.com.br/pt/institucional/sistema-confederativo"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cni-portaldaindustria"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Sistema Confederativo (Contribuição sindical)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "60% sindicato que representa a categoria 20% conta Especial Emprego e Salário do MTE 15% federação das indústrias do estado ou DF 5% Confederação Nacional da Indústria (CNI)"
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
            "cni.national-industry-forum"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The National Industry Forum (FNI) is a consultative body of CNI's board, formed by more than 70 presidents of national sectoral industry associations"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cni"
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
            "BRA"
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
            "https://cni.portaldaindustria.com.br/pt/institucional/foruns-e-conselhos"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cni-portaldaindustria"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Fóruns e Conselhos (Fórum Nacional da Indústria)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "O Fórum Nacional da Indústria (FNI) é um órgão consultivo da nossa diretoria para alinhar, definir e indicar prioridades, além de orientar a ação de influência da indústria nacional. É formado por mais de 70 presidentes de associações setoriais nacionais da indústria"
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
            "cni.thematic-councils"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Each CNI thematic council is formed by 30 representatives of industry federations and national sectoral associations"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cni"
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
            "BRA"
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
            "https://cni.portaldaindustria.com.br/pt/institucional/foruns-e-conselhos"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cni-portaldaindustria"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Fóruns e Conselhos (Conselhos temáticos)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Cada conselho é formados por 30 representantes de federações das indústrias e de associações nacionais setoriais."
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
            "cni.compliance-program"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Compliance and Integrity Programme of the national entities of the Sistema Indústria is a set of guidelines, norms and procedures for conformity with laws, regulations, ethical standards and internal policies"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cni"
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
            "BRA"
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
            "https://cni.portaldaindustria.com.br/pt/institucional/programa-de-compliance"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cni-portaldaindustria"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Programa de Compliance"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "O Programa de Compliance e Integridade das entidades e órgãos nacionais do Sistema Indústria consiste em um conjunto de diretrizes, normas e procedimentos que visam à conformidade das atividades com leis, regulamentos, padrões éticos e políticas internas."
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
            "cni.statute-founding-1938"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CNI's statute (Art. 1) states CNI, a higher-grade union association, was founded on 12 August 1938"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cni"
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
            "BRA"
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
            "https://cni.portaldaindustria.com.br/documents/d/cni/estatuto_da_cni"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cni-portaldaindustria"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatuto, Art. 1º"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Art. 1º - A Confederação Nacional da Indústria, associação sindical de grau superior, fundada em 12 de agosto de 1938"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1938-08-12"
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
            "cni.ministerial-recognition-1938"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CNI's statute (Art. 1) states it was recognised by Ministerial Letter of 17 September 1938"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cni"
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
            "BRA"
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
            "https://cni.portaldaindustria.com.br/documents/d/cni/estatuto_da_cni"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cni-portaldaindustria"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatuto, Art. 1º"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "reconhecida por Carta Ministerial de 17 de setembro de 1938"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1938-09-17"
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
            "cni.decree-ratification-1943"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CNI's statute (Art. 1) states its investiture was ratified by Federal Decree 12.321 of 30 April 1943"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cni"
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
            "BRA"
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
            "https://cni.portaldaindustria.com.br/documents/d/cni/estatuto_da_cni"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cni-portaldaindustria"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatuto, Art. 1º"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "com investidura ratificada pelo Decreto Federal n.º12.321, de 30 de abril de 1943"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1943-04-30"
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
            "cni.statute-approved-2008"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The current CNI statute was approved by the Council of Representatives at meetings on 25 March and 29 April 2008 (the later meeting's date is recorded)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cni"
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
            "BRA"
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
            "https://cni.portaldaindustria.com.br/documents/d/cni/estatuto_da_cni"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cni-portaldaindustria"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatuto (preâmbulo)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Aprovado pelo Conselho de Representantes em reuniões realizadas nos dias 25 de março e 29 de abril de 2008"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2008-04-29"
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
            "cni.statute-last-amended-2021"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The CNI statute was last amended by the Council of Representatives at meetings on 25 May and 29 June 2021 (the later meeting's date is recorded)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cni"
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
            "BRA"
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
            "https://cni.portaldaindustria.com.br/documents/d/cni/estatuto_da_cni"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cni-portaldaindustria"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatuto (preâmbulo)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "e nos dias 25 de maio de 2021 e 29 de junho de 2021"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "association-rule"
            },
            "2021-06-29"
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
            "cni.no-party-politics"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CNI's statute (Art. 7) forbids CNI from party-political activity"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cni"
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
            "BRA"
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
            "https://cni.portaldaindustria.com.br/documents/d/cni/estatuto_da_cni"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cni-portaldaindustria"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatuto, Art. 7º"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Art. 7º - É vedado à CNI o exercício de atividades político-partidárias"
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
            "cni.senai-sesi-direction"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CNI's statute (Art. 4) gives CNI the exclusive prerogative to organise, administer and direct SENAI and SESI"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cni"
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
            "BRA"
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
            "https://cni.portaldaindustria.com.br/documents/d/cni/estatuto_da_cni"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cni-portaldaindustria"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatuto, Art. 4º"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "organizar, orientar, administrar e dirigir, com exclusividade, o Serviço Nacional de Aprendizagem Industrial (SENAI) e o Serviço Social da Indústria (SESI)"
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
            "cni.international-affiliation"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CNI's statute (Art. 6) allows CNI to affiliate with international entities or organisations"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cni"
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
            "BRA"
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
            "https://cni.portaldaindustria.com.br/documents/d/cni/estatuto_da_cni"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cni-portaldaindustria"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatuto, Art. 6º"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Art. 6º - A CNI poderá filiar-se a entidades ou organismos internacionais"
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
            "cni.one-federation-per-state"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CNI's statute (Art. 10) admits only one industry federation per state or the Federal District"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cni"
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
            "BRA"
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
            "https://cni.portaldaindustria.com.br/documents/d/cni/estatuto_da_cni"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cni-portaldaindustria"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatuto, Art. 10"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Somente será concedida filiação a uma única Federação das Indústrias por Estado ou no Distrito Federal."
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
            "cni.council-of-representatives"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CNI's statute (Art. 19) makes the Council of Representatives CNI's highest power, composed of two delegates from each affiliated federation"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cni"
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
            "BRA"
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
            "https://cni.portaldaindustria.com.br/documents/d/cni/estatuto_da_cni"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cni-portaldaindustria"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatuto, Art. 19"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Art. 19 - O Conselho de Representantes, poder máximo da CNI, compõe-se de dois delegados representantes de cada Federação filiada, eleitos pelo respectivo conselho de representantes."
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
            "cni.council-meets-four-times"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CNI's statute (Art. 22) requires the Council of Representatives to meet at least four times a year"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cni"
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
            "BRA"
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
            "https://cni.portaldaindustria.com.br/documents/d/cni/estatuto_da_cni"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cni-portaldaindustria"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatuto, Art. 22"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Art. 22 - O Conselho de Representantes se reunirá, no mínimo, 4 (quatro) vezes por ano"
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
            "cni.statute-reform-supermajority"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CNI's statute (Art. 24 §1) requires approval by three fifths of affiliated federations in two extraordinary meetings to reform the statute"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cni"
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
            "BRA"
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
            "https://cni.portaldaindustria.com.br/documents/d/cni/estatuto_da_cni"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cni-portaldaindustria"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatuto, Art. 24 § 1º"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "§ 1º - Para reforma do Estatuto da CNI será exigida a aprovação de 3/5 (três quintos) das Federações filiadas, em 2 (duas) reuniões extraordinárias"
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
            "cni.board-four-year-term"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CNI's statute (Art. 26 §1) elects the Board for a four-year term"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cni"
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
            "BRA"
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
            "https://cni.portaldaindustria.com.br/documents/d/cni/estatuto_da_cni"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cni-portaldaindustria"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatuto, Art. 26 § 1º"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "para um mandato de 4 (quatro) anos"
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
            "cni.president-one-reelection"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CNI's statute (Art. 26 §4) allows the President to be re-elected for only one subsequent term"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cni"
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
            "BRA"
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
            "https://cni.portaldaindustria.com.br/documents/d/cni/estatuto_da_cni"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cni-portaldaindustria"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatuto, Art. 26 § 4º"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "§ 4º - O Presidente somente poderá ser reeleito para um único período subseqüente."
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
            "cni.regional-vice-presidents"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CNI's statute (Art. 26 §7) distributes the five Executive Vice-President posts across Brazil's five geographic regions"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cni"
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
            "BRA"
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
            "https://cni.portaldaindustria.com.br/documents/d/cni/estatuto_da_cni"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cni-portaldaindustria"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatuto, Art. 26 § 7º"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "§ 7º - Os cargos dos cinco Vice-Presidentes Executivos deverão ser distribuídos pelas cinco regiões geográficas do Brasil."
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
            "cni.secret-ballot"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CNI's statute (Art. 63) holds elections by secret ballot"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cni"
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
            "BRA"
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
            "https://cni.portaldaindustria.com.br/documents/d/cni/estatuto_da_cni"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cni-portaldaindustria"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatuto, Art. 63"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Art. 63 - As eleições processar-se-ão mediante escrutínio secreto."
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
            "cni.predecessor-cib-1933"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Confederação Industrial do Brasil (CIB), CNI's direct predecessor, founded 25 January 1933 in Rio de Janeiro (FGV CPDOC historical dictionary)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cni"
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
            "BRA"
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
            "https://www18.fgv.br/cpdoc/acervo/dicionarios/verbete-tematico/confederacao-nacional-da-industria-cni"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "fgv-cpdoc-corroborated"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Verbete temático: Confederação Nacional da Indústria (CNI) — Antecedentes"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Em 25 de janeiro de 1933, por iniciativa de algumas federações estaduais, foi fundada no Rio de Janeiro, então Distrito Federal, a Confederação Industrial do Brasil (CIB)"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1933-01-25"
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
            "cni.founding-1938"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Confederação Nacional da Indústria (CNI) created 12 August 1938 and recognised by the Ministry of Labour, Industry and Commerce on 17 September of the same year (FGV CPDOC historical dictionary)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cni"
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
            "BRA"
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
            "https://www18.fgv.br/cpdoc/acervo/dicionarios/verbete-tematico/confederacao-nacional-da-industria-cni"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "fgv-cpdoc-corroborated"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Verbete temático: Confederação Nacional da Indústria (CNI)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "criada em 12 de agosto de 1938 e reconhecida por carta do Ministério do Trabalho, Indústria e Comércio em 17 de setembro do mesmo ano"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1938-08-12"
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
            "cni.corporatist-decree-1939"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CNI, like all union bodies of the Estado Novo, was brought under Decree-Law 1.402 of 5 July 1939, which set up the corporatist organisation of industry (FGV CPDOC)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cni"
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
            "BRA"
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
            "https://www18.fgv.br/cpdoc/acervo/dicionarios/verbete-tematico/confederacao-nacional-da-industria-cni"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "fgv-cpdoc-corroborated"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Verbete temático: CNI — A CNI e o Decreto-Lei nº 1.402"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Decreto-Lei nº 1.402, de 5 de julho de 1939, que estabelecia a organização corporativa da indústria"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1939-07-05"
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
            "cni.senai-1942"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Decree-Law 4.048 of 22 January 1942 gave CNI the organisation and direction of SENAI (FGV CPDOC)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cni"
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
            "BRA"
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
            "https://www18.fgv.br/cpdoc/acervo/dicionarios/verbete-tematico/confederacao-nacional-da-industria-cni"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "fgv-cpdoc-corroborated"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Verbete temático: CNI — A CNI e a Segunda Guerra Mundial"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Decreto-Lei nº 4.048, de 22 de janeiro de 1942, que atribuiu à CNI a organização e a direção do Serviço Nacional de Aprendizagem Industrial (Senai)"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1942-01-22"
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
            "cni.sesi-1946"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "SESI was created under CNI's charge by Decree-Law 9.043 of 1 July 1946 (FGV CPDOC)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cni"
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
            "BRA"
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
            "https://www18.fgv.br/cpdoc/acervo/dicionarios/verbete-tematico/confederacao-nacional-da-industria-cni"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "fgv-cpdoc-corroborated"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Verbete temático: CNI — A CNI e a Segunda Guerra Mundial"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Em 1º de julho de 1946, pelo Decreto-Lei nº 9.043, foi criado o Serviço Social da Indústria (Sesi), a cargo da CNI"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1946-07-01"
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
                  "name": "labor"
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
