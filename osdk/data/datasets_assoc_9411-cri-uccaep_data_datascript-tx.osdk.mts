// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn",
  "sourceSha256": "d8c9a08c79754a45de520546d9c1e51682f228580799fcb2248a9886937765af",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "DataDatascriptTxEntry53"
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
    "ednKey": ":association-rule/date-derivation",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "date-derivation",
    "osdkProperty": "associationRuleDateDerivation",
    "occurrences": 1
  },
  {
    "ednKey": ":association-rule/date-precision",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "date-precision",
    "osdkProperty": "associationRuleDatePrecision",
    "occurrences": 8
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
    "occurrences": 8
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
    "objectApiName": "DataDatascriptTxEntry53",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn#item[0]",
      "associationRuleId": "uccaep.founding-1973",
      "associationRuleTitle": "UCCAEP founded in 1973 -- reached only by arithmetic: vLex's Costa Rican legal database quotes Executive Decree 27442-C as commemorating UCCAEP's creation on the ground that it celebrated its 25th anniversary in 1998. No page on uccaep.org, uccaep.or.cr or vlex.co.cr writes the year itself (measured 2026-09-11), so only the year is asserted and the derivation is recorded.",
      "associationRuleAssociation": "uccaep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CRI",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://vlex.co.cr/vid/declaracion-dia-nacional-empresa-940167862",
      "associationRuleUrlProvenance": ":legal-database-corroborated",
      "associationRuleSourceArticle": "Declaración del Día Nacional de la Empresa Privada (vLex Costa Rica)",
      "associationRuleSourceQuote": "siendo elegido este día en conmemoración de la fecha de creación de la Unión Costarricense de Cámaras y Asociaciones del Sector Empresarial Privado (Uccaep) -la cual en el año 1998 celebró su 25° aniversario-",
      "associationRuleEstablishedDate": "1973",
      "associationRuleDatePrecision": ":year",
      "associationRuleDateDerivation": ":anniversary-arithmetic",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry53",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn#item[1]",
      "associationRuleId": "uccaep.national-private-enterprise-day-decree-1998",
      "associationRuleTitle": "Executive Decree 27442-C of 12 November 1998 declared 23 February of each year 'Día Nacional de la Empresa Privada', the day chosen to commemorate UCCAEP's creation (vLex Costa Rica). 23 February is the commemorative date; this source does not confirm it as the literal founding day.",
      "associationRuleAssociation": "uccaep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CRI",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://vlex.co.cr/vid/declaracion-dia-nacional-empresa-940167862",
      "associationRuleUrlProvenance": ":legal-database-corroborated",
      "associationRuleSourceArticle": "Declaración del Día Nacional de la Empresa Privada (vLex Costa Rica)",
      "associationRuleSourceQuote": "mediante el Decreto Ejecutivo 27442-C, de 12 de noviembre de 1998, se declaró el 23 de febrero de cada año como",
      "associationRuleEstablishedDate": "1998-11-12",
      "associationRuleDatePrecision": ":day",
      "associationRuleDateDerivation": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry53",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn#item[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn#item[2]",
      "associationRuleId": "uccaep.statutes-name-and-governing-law",
      "associationRuleTitle": "Statutes, Article 1: the association is named Unión Costarricense de Cámaras y Asociaciones del Sector Empresarial Privado, may be abbreviated Unión de Cámaras or UCCAEP, and is governed by its statutes and, supplementarily, by the Ley de Asociaciones. The PDF the site links as 'estatutos actualizados mayo 2016' carries no date in its text.",
      "associationRuleAssociation": "uccaep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CRI",
      "associationRuleKind": ":charter",
      "associationRuleUrl": "https://www.uccaep.org/images/pdfs/UCCAEP_estatutos_actualizados_mayo_2016_def.pdf",
      "associationRuleUrlProvenance": ":official-uccaep-org",
      "associationRuleSourceArticle": "Estatutos de la Unión Costarricense de Cámaras y Asociaciones del Sector Empresarial Privado (PDF)",
      "associationRuleSourceQuote": "ARTÍCULO PRIMERO: La Asociación se denominará Unión Costarricense de Cámaras y Asociaciones del Sector Empresarial Privado, pudiendo abreviarse a Unión de Cámaras o UCCAEP. Se regirá por lo dispuesto en estos Estatutos y supletoriamente por lo dispuesto en la Ley de Asociaciones y Leyes conexas.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleDateDerivation": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":governance\",\":corporate-form\"]",
      "associationRuleDateUnknownBecause": ":statutes-text-undated"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry53",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn#item[3]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn#item[3]",
      "associationRuleId": "uccaep.statutes-general-assembly-biennial-april",
      "associationRuleTitle": "Statutes, Article 18: the General Assembly is the highest authority and meets in ordinary session once every two years, in even years, in the second half of April",
      "associationRuleAssociation": "uccaep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CRI",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.uccaep.org/images/pdfs/UCCAEP_estatutos_actualizados_mayo_2016_def.pdf",
      "associationRuleUrlProvenance": ":official-uccaep-org",
      "associationRuleSourceArticle": "Estatutos de la Unión Costarricense de Cámaras y Asociaciones del Sector Empresarial Privado (PDF)",
      "associationRuleSourceQuote": "ARTÍCULO DECIMO OCTAVO: La Asamblea General es la máxima autoridad de la Asociación. Será convocada ordinariamente una vez cada dos años, coincidiendo en año par, en la segunda quincena de abril",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleDateDerivation": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ":statutes-text-undated"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry53",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn#item[4]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn#item[4]",
      "associationRuleId": "uccaep.statutes-board-25-members-six-sectors",
      "associationRuleTitle": "Statutes, Article 30: the Consejo Directivo has twenty-five members -- the President and twenty-four Directors chosen by the six sectors that make up the association; a Director's seat belongs to the member entity, not the person, except the Presidency",
      "associationRuleAssociation": "uccaep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CRI",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.uccaep.org/images/pdfs/UCCAEP_estatutos_actualizados_mayo_2016_def.pdf",
      "associationRuleUrlProvenance": ":official-uccaep-org",
      "associationRuleSourceArticle": "Estatutos de la Unión Costarricense de Cámaras y Asociaciones del Sector Empresarial Privado (PDF)",
      "associationRuleSourceQuote": "El Consejo Directivo está integrado por veinticinco miembros, de los cuales uno será el Presidente y veinticuatro Directores los cuales serán seleccionados por los seis sectores que conforman la Asociación. El cargo de Director no es personal sino de la entidad miembro, con excepción del Presidente.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleDateDerivation": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ":statutes-text-undated"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry53",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn#item[5]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn#item[5]",
      "associationRuleId": "uccaep.statutes-offices-ad-honorem",
      "associationRuleTitle": "Statutes, Article 28: seats on the Consejo Directivo, Comité Ejecutivo, Fiscalía, Foro Asesor, Consejo Consultivo and working commissions are voluntary and unpaid (ad honorem)",
      "associationRuleAssociation": "uccaep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CRI",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.uccaep.org/images/pdfs/UCCAEP_estatutos_actualizados_mayo_2016_def.pdf",
      "associationRuleUrlProvenance": ":official-uccaep-org",
      "associationRuleSourceArticle": "Estatutos de la Unión Costarricense de Cámaras y Asociaciones del Sector Empresarial Privado (PDF)",
      "associationRuleSourceQuote": "ARTÍCULO VIGESIMO OCTAVO: Los cargos en el Consejo Directivo, Comité Ejecutivo, la Fiscalía, Foro Asesor, Consejo Consultivo y Comisiones de Trabajo, son voluntarios y de carácter ad-honorem.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleDateDerivation": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ":statutes-text-undated"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry53",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn#item[6]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn#item[6]",
      "associationRuleId": "uccaep.statutes-membership-registered-chambers",
      "associationRuleTitle": "Statutes, Article 10: membership is open to chambers or associations of private-sector employers or producers based in Costa Rica and duly constituted in the Registro Público (transnational organisations: constituted in their home country, with operations in Costa Rica)",
      "associationRuleAssociation": "uccaep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CRI",
      "associationRuleKind": ":membership-rule",
      "associationRuleUrl": "https://www.uccaep.org/images/pdfs/UCCAEP_estatutos_actualizados_mayo_2016_def.pdf",
      "associationRuleUrlProvenance": ":official-uccaep-org",
      "associationRuleSourceArticle": "Estatutos de la Unión Costarricense de Cámaras y Asociaciones del Sector Empresarial Privado (PDF)",
      "associationRuleSourceQuote": "ARTÍCULO DECIMO: Podrán afiliarse las Cámaras o Asociaciones de empresarios o productores del sector privado que radiquen en Costa Rica, debidamente constituidas en el Registro Público.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleDateDerivation": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":membership\"]",
      "associationRuleDateUnknownBecause": ":statutes-text-undated"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry53",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn#item[7]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn#item[7]",
      "associationRuleId": "uccaep.statutes-reform-two-thirds-quinquennial-review",
      "associationRuleTitle": "Statutes, Article 68: amending the statutes needs two thirds of members present at an Extraordinary General Assembly convened for that purpose, and the statutes are to be reviewed every five years, with the Fiscalía overseeing compliance",
      "associationRuleAssociation": "uccaep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CRI",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.uccaep.org/images/pdfs/UCCAEP_estatutos_actualizados_mayo_2016_def.pdf",
      "associationRuleUrlProvenance": ":official-uccaep-org",
      "associationRuleSourceArticle": "Estatutos de la Unión Costarricense de Cámaras y Asociaciones del Sector Empresarial Privado (PDF)",
      "associationRuleSourceQuote": "Con el propósito de mantener actualizados los Estatutos de la Asociación, a partir de la entrada en vigencia de esta reforma se procederá a revisar los mismos con una periodicidad quinquenal.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleDateDerivation": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ":statutes-text-undated"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry53",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn#item[8]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn#item[8]",
      "associationRuleId": "uccaep.public-utility-declaration-2009",
      "associationRuleTitle": "UCCAEP declared of Public Utility for the interests of the State in 2009 by Decree Nº 35658-J (UCCAEP's own page)",
      "associationRuleAssociation": "uccaep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CRI",
      "associationRuleKind": ":legal-status",
      "associationRuleUrl": "https://www.uccaep.org/about/declaratoria-de-interes-publico.html",
      "associationRuleUrlProvenance": ":official-uccaep-org",
      "associationRuleSourceArticle": "Declaratoria de interés público",
      "associationRuleSourceQuote": "reconocida una vez más en el año 2009, cuando la organización es declarada de Utilidad Pública para los intereses del Estado, mediante el decreto Nº 35658-J.",
      "associationRuleEstablishedDate": "2009",
      "associationRuleDatePrecision": ":year",
      "associationRuleDateDerivation": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":governance\",\":legal-status\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry53",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn#item[9]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn#item[9]",
      "associationRuleId": "uccaep.decree-35658-j-issued-2009-11-11",
      "associationRuleTitle": "Executive Decree Nº 35658-J, given in San José on 11 November 2009, declares the Asociación Unión Costarricense de Cámaras y Asociaciones del Sector Empresarial Privado (cédula de persona jurídica Nº 3-002-056381) of Public Utility and obliges it to report annually to the Ministerio de Justicia; text as printed in La Gaceta Nº 3 of 6 January 2010, hosted by UCCAEP",
      "associationRuleAssociation": "uccaep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CRI",
      "associationRuleKind": ":legal-status",
      "associationRuleUrl": "https://www.uccaep.org/images/pdfs/declaratoria-de-interes-publico.pdf",
      "associationRuleUrlProvenance": ":gazette-decree-hosted-by-uccaep",
      "associationRuleSourceArticle": "Decreto Nº 35658-J (La Gaceta Nº 3, 6 de enero del 2010), PDF hosted by UCCAEP",
      "associationRuleSourceQuote": "Dado en la Presidencia de la República.—San José, a las catorce horas del once de noviembre de dos mil nueve.",
      "associationRuleEstablishedDate": "2009-11-11",
      "associationRuleDatePrecision": ":day",
      "associationRuleDateDerivation": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":governance\",\":legal-status\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry53",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn#item[10]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn#item[10]",
      "associationRuleId": "uccaep.registry-inscription-2004-04-14",
      "associationRuleTitle": "Per the recitals of Decree Nº 35658-J, the association (cédula de persona jurídica Nº 3-002-056381) has been inscribed in the Registro de Asociaciones of the Registro Público since 14 April 2004, tomo 1, asiento 44. This is the registry inscription the decree cites, not the founding; the decree does not state a founding date.",
      "associationRuleAssociation": "uccaep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CRI",
      "associationRuleKind": ":legal-status",
      "associationRuleUrl": "https://www.uccaep.org/images/pdfs/declaratoria-de-interes-publico.pdf",
      "associationRuleUrlProvenance": ":gazette-decree-hosted-by-uccaep",
      "associationRuleSourceArticle": "Decreto Nº 35658-J (La Gaceta Nº 3, 6 de enero del 2010), PDF hosted by UCCAEP",
      "associationRuleSourceQuote": "se inscribió en el Registro de Asociaciones del Registro Público desde el día catorce de abril de dos mil cuatro, bajo el tomo Nº 1, asiento 44.",
      "associationRuleEstablishedDate": "2004-04-14",
      "associationRuleDatePrecision": ":day",
      "associationRuleDateDerivation": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":corporate-form\",\":legal-status\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry53",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn#item[11]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn#item[11]",
      "associationRuleId": "uccaep.biac-observer-since-2015",
      "associationRuleTitle": "UCCAEP has been an observer member of Business at OECD (BIAC) since 2015; the same page states UCCAEP is part of the International Organisation of Employers (OIE/IOE)",
      "associationRuleAssociation": "uccaep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CRI",
      "associationRuleKind": ":international-affiliation",
      "associationRuleUrl": "https://www.uccaep.org/about/uccaep-es-miembro-de.html",
      "associationRuleUrlProvenance": ":official-uccaep-org",
      "associationRuleSourceArticle": "UCCAEP es parte del BIAC y la OIE",
      "associationRuleSourceQuote": "es parte del Comité Consultivo Empresarial e Industrial de la OCDE (BIAC, por sus siglas en inglés), en calidad de observador, desde el año 2015.",
      "associationRuleEstablishedDate": "2015",
      "associationRuleDatePrecision": ":year",
      "associationRuleDateDerivation": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":international\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry53",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn#item[12]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn#item[12]",
      "associationRuleId": "uccaep.six-productive-sectors",
      "associationRuleTitle": "UCCAEP describes itself as the non-profit apex body grouping Costa Rica's private business organisations across six productive sectors: agriculture, commerce, industry, services, tourism and cross-sectoral",
      "associationRuleAssociation": "uccaep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CRI",
      "associationRuleKind": ":membership-scope",
      "associationRuleUrl": "https://www.uccaep.org/about/mision-y-vision.html",
      "associationRuleUrlProvenance": ":official-uccaep-org",
      "associationRuleSourceArticle": "Misión y Visión",
      "associationRuleSourceQuote": "La entidad cúpula sin fines de lucro que agrupa y representa a las organizaciones empresariales privadas costarricenses pertenecientes a los sectores productivos de mayor dinamismo económico del país: Sector Agropecuario Sector Comercio Sector Industria Sector Servicios Sector Turismo Sector Transectoriales",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleDateDerivation": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":membership\"]",
      "associationRuleDateUnknownBecause": ":page-states-standing-scope-undated"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry53",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn#item[13]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn#item[13]",
      "associationRuleId": "uccaep.organisational-principles",
      "associationRuleTitle": "UCCAEP's fourteen organisational principles (the same list as Statutes Article 4), opening with the dignity of every person, the State at the service of the common good, and the State's duty to guarantee legal certainty",
      "associationRuleAssociation": "uccaep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CRI",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.uccaep.org/about/principios-de-la-organizacion.html",
      "associationRuleUrlProvenance": ":official-uccaep-org",
      "associationRuleSourceArticle": "Principios de la organización",
      "associationRuleSourceQuote": "Toda persona es digna. El Estado está al servicio del bien común. El Estado tiene la obligación de garantizar la seguridad jurídica.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleDateDerivation": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ":page-states-standing-principles-undated"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry53",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn#item[14]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn#item[14]",
      "associationRuleId": "uccaep.objectives",
      "associationRuleTitle": "UCCAEP's stated objectives: unite the Costa Rican productive sector and represent it before national and international bodies, and promote laws and measures that strengthen the country's systemic competitiveness and social welfare. (The page's opening sentence repeats Statutes Article 5 and is also on the site's home page, so the span pinned here is one the home page does not carry.)",
      "associationRuleAssociation": "uccaep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CRI",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.uccaep.org/objetivos.html",
      "associationRuleUrlProvenance": ":official-uccaep-org",
      "associationRuleSourceArticle": "Objetivos",
      "associationRuleSourceQuote": "Unir al sector productivo costarricense y representarlo ante diferentes instancias nacionales e internacionales en temas de interés general. Impulsar la promulgación de leyes, proyectos, disposiciones, y medidas que fortalezcan la competitividad sistemática del país y el bienestar social.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleDateDerivation": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ":page-states-standing-objectives-undated"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry53",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn#item[15]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn#item[15]",
      "associationRuleId": "uccaep.code-of-good-business-practices",
      "associationRuleTitle": "Código de Buenas Prácticas Empresariales: UCCAEP's ethical commitments and rules of conduct apply to all members of the organisation and their affiliates",
      "associationRuleAssociation": "uccaep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CRI",
      "associationRuleKind": ":code-of-conduct",
      "associationRuleUrl": "https://www.uccaep.org/images/pdfs/codigo-practicas-empresariales-UCCAEP.pdf",
      "associationRuleUrlProvenance": ":official-uccaep-org",
      "associationRuleSourceArticle": "Código de Buenas Prácticas Empresariales (PDF)",
      "associationRuleSourceQuote": "Los compromisos éticos y las normas de conducta aquí contenidos se aplican a todos los miembros de la organización y a sus afiliados.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleDateDerivation": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":ethics\",\":membership\"]",
      "associationRuleDateUnknownBecause": ":document-text-undated"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry53",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn#item[16]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn#item[16]",
      "associationRuleId": "uccaep.competitiveness-decalogue-first-2006",
      "associationRuleTitle": "UCCAEP presented its first competitiveness Decálogo -- ten long-term priorities proposed to the Government of Costa Rica -- in 2006; the business agenda is revised every two years from a survey of more than 500 entrepreneurs",
      "associationRuleAssociation": "uccaep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CRI",
      "associationRuleKind": ":policy-program",
      "associationRuleUrl": "https://www.uccaep.org/about/sobre-uccaep/agendas-de-competitividad.html",
      "associationRuleUrlProvenance": ":official-uccaep-org",
      "associationRuleSourceArticle": "Agendas de competitividad",
      "associationRuleSourceQuote": "UCCAEP presentó su primer decálogo en el año 2006.",
      "associationRuleEstablishedDate": "2006",
      "associationRuleDatePrecision": ":year",
      "associationRuleDateDerivation": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":policy\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry53",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn#item[17]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn#item[17]",
      "associationRuleId": "uccaep.annual-reports-to-assembly-article-21",
      "associationRuleTitle": "The annual Informes de Labores are the accountability of the President, Treasurer and Fiscal to the members at the General Assembly, as Article 21 of the statutes requires; the page lists reports from 2003-2004 through 2020-2021",
      "associationRuleAssociation": "uccaep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CRI",
      "associationRuleKind": ":accountability",
      "associationRuleUrl": "https://www.uccaep.org/about/sobre-uccaep/informe-de-labores.html",
      "associationRuleUrlProvenance": ":official-uccaep-org",
      "associationRuleSourceArticle": "Informe de labores",
      "associationRuleSourceQuote": "Los informes de labores son la rendición de cuentas del Presidente, Tesorero y Fiscal de UCCAEP al resto de asociados durante la Asamblea General de Socios, tal y como dicta el estatuto de la organización en el artículo 21.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleDateDerivation": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":governance\",\":transparency\"]",
      "associationRuleDateUnknownBecause": ":page-states-standing-practice-undated"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry53",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn#item[18]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn#item[18]",
      "associationRuleId": "uccaep.49-affiliated-chambers-2020-2021",
      "associationRuleTitle": "UCCAEP's 2020-2021 annual report counts 49 affiliated chambers. The count is dated only by the report period in the document's title, so no date field is asserted for it.",
      "associationRuleAssociation": "uccaep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CRI",
      "associationRuleKind": ":membership-scope",
      "associationRuleUrl": "https://www.uccaep.org/images/pdfs/INFORMEDELABORES20202021.pdf",
      "associationRuleUrlProvenance": ":official-uccaep-org",
      "associationRuleSourceArticle": "Informe Anual de Labores 2020-2021 (PDF)",
      "associationRuleSourceQuote": "la Unión Costarricense de Cámaras y Asociaciones del Sector Empresarial Privado (UCCAEP), y sus 49 cámaras afiliadas",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleDateDerivation": "",
      "associationRuleRetrievedAt": "2026-09-11",
      "associationRuleTopic": "[\":membership\"]",
      "associationRuleDateUnknownBecause": ":dated-only-by-report-period-in-document-title"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry53",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn#item[19]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/data/datascript-tx.edn#item[19]",
      "associationRuleId": "uccaep.board-2024-2026",
      "associationRuleTitle": "The current Consejo Directivo serves the 2024-2026 term, consistent with the biennial April election in even years that Statutes Article 30 prescribes. Board members' names are on the page and are not persisted here.",
      "associationRuleAssociation": "uccaep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "CRI",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.uccaep.org/about/sobre-uccaep/consejo-directivo.html",
      "associationRuleUrlProvenance": ":official-uccaep-org",
      "associationRuleSourceArticle": "Consejo directivo",
      "associationRuleSourceQuote": "Consejo Directivo 2024-2026",
      "associationRuleEstablishedDate": "2024",
      "associationRuleDatePrecision": ":year",
      "associationRuleDateDerivation": "",
      "associationRuleRetrievedAt": "2026-09-11",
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
            "uccaep.founding-1973"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "UCCAEP founded in 1973 -- reached only by arithmetic: vLex's Costa Rican legal database quotes Executive Decree 27442-C as commemorating UCCAEP's creation on the ground that it celebrated its 25th anniversary in 1998. No page on uccaep.org, uccaep.or.cr or vlex.co.cr writes the year itself (measured 2026-09-11), so only the year is asserted and the derivation is recorded."
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uccaep"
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
            "CRI"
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
            "https://vlex.co.cr/vid/declaracion-dia-nacional-empresa-940167862"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "legal-database-corroborated"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Declaración del Día Nacional de la Empresa Privada (vLex Costa Rica)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "siendo elegido este día en conmemoración de la fecha de creación de la Unión Costarricense de Cámaras y Asociaciones del Sector Empresarial Privado (Uccaep) -la cual en el año 1998 celebró su 25° aniversario-"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1973"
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
              "name": "date-derivation",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "anniversary-arithmetic"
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
            "uccaep.national-private-enterprise-day-decree-1998"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Executive Decree 27442-C of 12 November 1998 declared 23 February of each year 'Día Nacional de la Empresa Privada', the day chosen to commemorate UCCAEP's creation (vLex Costa Rica). 23 February is the commemorative date; this source does not confirm it as the literal founding day."
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uccaep"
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
            "CRI"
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
            "https://vlex.co.cr/vid/declaracion-dia-nacional-empresa-940167862"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "legal-database-corroborated"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Declaración del Día Nacional de la Empresa Privada (vLex Costa Rica)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "mediante el Decreto Ejecutivo 27442-C, de 12 de noviembre de 1998, se declaró el 23 de febrero de cada año como"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1998-11-12"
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
            "uccaep.statutes-name-and-governing-law"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statutes, Article 1: the association is named Unión Costarricense de Cámaras y Asociaciones del Sector Empresarial Privado, may be abbreviated Unión de Cámaras or UCCAEP, and is governed by its statutes and, supplementarily, by the Ley de Asociaciones. The PDF the site links as 'estatutos actualizados mayo 2016' carries no date in its text."
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uccaep"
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
            "CRI"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "charter"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.uccaep.org/images/pdfs/UCCAEP_estatutos_actualizados_mayo_2016_def.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uccaep-org"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatutos de la Unión Costarricense de Cámaras y Asociaciones del Sector Empresarial Privado (PDF)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "ARTÍCULO PRIMERO: La Asociación se denominará Unión Costarricense de Cámaras y Asociaciones del Sector Empresarial Privado, pudiendo abreviarse a Unión de Cámaras o UCCAEP. Se regirá por lo dispuesto en estos Estatutos y supletoriamente por lo dispuesto en la Ley de Asociaciones y Leyes conexas."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "statutes-text-undated"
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
                  "name": "corporate-form"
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
            "uccaep.statutes-general-assembly-biennial-april"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statutes, Article 18: the General Assembly is the highest authority and meets in ordinary session once every two years, in even years, in the second half of April"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uccaep"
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
            "CRI"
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
            "https://www.uccaep.org/images/pdfs/UCCAEP_estatutos_actualizados_mayo_2016_def.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uccaep-org"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatutos de la Unión Costarricense de Cámaras y Asociaciones del Sector Empresarial Privado (PDF)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "ARTÍCULO DECIMO OCTAVO: La Asamblea General es la máxima autoridad de la Asociación. Será convocada ordinariamente una vez cada dos años, coincidiendo en año par, en la segunda quincena de abril"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "statutes-text-undated"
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
            "uccaep.statutes-board-25-members-six-sectors"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statutes, Article 30: the Consejo Directivo has twenty-five members -- the President and twenty-four Directors chosen by the six sectors that make up the association; a Director's seat belongs to the member entity, not the person, except the Presidency"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uccaep"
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
            "CRI"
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
            "https://www.uccaep.org/images/pdfs/UCCAEP_estatutos_actualizados_mayo_2016_def.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uccaep-org"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatutos de la Unión Costarricense de Cámaras y Asociaciones del Sector Empresarial Privado (PDF)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "El Consejo Directivo está integrado por veinticinco miembros, de los cuales uno será el Presidente y veinticuatro Directores los cuales serán seleccionados por los seis sectores que conforman la Asociación. El cargo de Director no es personal sino de la entidad miembro, con excepción del Presidente."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "statutes-text-undated"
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
            "uccaep.statutes-offices-ad-honorem"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statutes, Article 28: seats on the Consejo Directivo, Comité Ejecutivo, Fiscalía, Foro Asesor, Consejo Consultivo and working commissions are voluntary and unpaid (ad honorem)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uccaep"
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
            "CRI"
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
            "https://www.uccaep.org/images/pdfs/UCCAEP_estatutos_actualizados_mayo_2016_def.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uccaep-org"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatutos de la Unión Costarricense de Cámaras y Asociaciones del Sector Empresarial Privado (PDF)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "ARTÍCULO VIGESIMO OCTAVO: Los cargos en el Consejo Directivo, Comité Ejecutivo, la Fiscalía, Foro Asesor, Consejo Consultivo y Comisiones de Trabajo, son voluntarios y de carácter ad-honorem."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "statutes-text-undated"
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
            "uccaep.statutes-membership-registered-chambers"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statutes, Article 10: membership is open to chambers or associations of private-sector employers or producers based in Costa Rica and duly constituted in the Registro Público (transnational organisations: constituted in their home country, with operations in Costa Rica)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uccaep"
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
            "CRI"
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
            "https://www.uccaep.org/images/pdfs/UCCAEP_estatutos_actualizados_mayo_2016_def.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uccaep-org"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatutos de la Unión Costarricense de Cámaras y Asociaciones del Sector Empresarial Privado (PDF)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "ARTÍCULO DECIMO: Podrán afiliarse las Cámaras o Asociaciones de empresarios o productores del sector privado que radiquen en Costa Rica, debidamente constituidas en el Registro Público."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "statutes-text-undated"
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
            "uccaep.statutes-reform-two-thirds-quinquennial-review"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statutes, Article 68: amending the statutes needs two thirds of members present at an Extraordinary General Assembly convened for that purpose, and the statutes are to be reviewed every five years, with the Fiscalía overseeing compliance"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uccaep"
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
            "CRI"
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
            "https://www.uccaep.org/images/pdfs/UCCAEP_estatutos_actualizados_mayo_2016_def.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uccaep-org"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Estatutos de la Unión Costarricense de Cámaras y Asociaciones del Sector Empresarial Privado (PDF)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Con el propósito de mantener actualizados los Estatutos de la Asociación, a partir de la entrada en vigencia de esta reforma se procederá a revisar los mismos con una periodicidad quinquenal."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "statutes-text-undated"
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
            "uccaep.public-utility-declaration-2009"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "UCCAEP declared of Public Utility for the interests of the State in 2009 by Decree Nº 35658-J (UCCAEP's own page)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uccaep"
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
            "CRI"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "legal-status"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.uccaep.org/about/declaratoria-de-interes-publico.html"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uccaep-org"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Declaratoria de interés público"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "reconocida una vez más en el año 2009, cuando la organización es declarada de Utilidad Pública para los intereses del Estado, mediante el decreto Nº 35658-J."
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
                  "name": "legal-status"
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
            "uccaep.decree-35658-j-issued-2009-11-11"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Executive Decree Nº 35658-J, given in San José on 11 November 2009, declares the Asociación Unión Costarricense de Cámaras y Asociaciones del Sector Empresarial Privado (cédula de persona jurídica Nº 3-002-056381) of Public Utility and obliges it to report annually to the Ministerio de Justicia; text as printed in La Gaceta Nº 3 of 6 January 2010, hosted by UCCAEP"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uccaep"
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
            "CRI"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "legal-status"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.uccaep.org/images/pdfs/declaratoria-de-interes-publico.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "gazette-decree-hosted-by-uccaep"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Decreto Nº 35658-J (La Gaceta Nº 3, 6 de enero del 2010), PDF hosted by UCCAEP"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Dado en la Presidencia de la República.—San José, a las catorce horas del once de noviembre de dos mil nueve."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2009-11-11"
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
                  "name": "legal-status"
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
            "uccaep.registry-inscription-2004-04-14"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Per the recitals of Decree Nº 35658-J, the association (cédula de persona jurídica Nº 3-002-056381) has been inscribed in the Registro de Asociaciones of the Registro Público since 14 April 2004, tomo 1, asiento 44. This is the registry inscription the decree cites, not the founding; the decree does not state a founding date."
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uccaep"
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
            "CRI"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "legal-status"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.uccaep.org/images/pdfs/declaratoria-de-interes-publico.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "gazette-decree-hosted-by-uccaep"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Decreto Nº 35658-J (La Gaceta Nº 3, 6 de enero del 2010), PDF hosted by UCCAEP"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "se inscribió en el Registro de Asociaciones del Registro Público desde el día catorce de abril de dos mil cuatro, bajo el tomo Nº 1, asiento 44."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2004-04-14"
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
                  "name": "corporate-form"
                },
                {
                  "$edn": "kw",
                  "name": "legal-status"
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
            "uccaep.biac-observer-since-2015"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "UCCAEP has been an observer member of Business at OECD (BIAC) since 2015; the same page states UCCAEP is part of the International Organisation of Employers (OIE/IOE)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uccaep"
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
            "CRI"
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
            "https://www.uccaep.org/about/uccaep-es-miembro-de.html"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uccaep-org"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "UCCAEP es parte del BIAC y la OIE"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "es parte del Comité Consultivo Empresarial e Industrial de la OCDE (BIAC, por sus siglas en inglés), en calidad de observador, desde el año 2015."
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
            "uccaep.six-productive-sectors"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "UCCAEP describes itself as the non-profit apex body grouping Costa Rica's private business organisations across six productive sectors: agriculture, commerce, industry, services, tourism and cross-sectoral"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uccaep"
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
            "CRI"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "membership-scope"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.uccaep.org/about/mision-y-vision.html"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uccaep-org"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Misión y Visión"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "La entidad cúpula sin fines de lucro que agrupa y representa a las organizaciones empresariales privadas costarricenses pertenecientes a los sectores productivos de mayor dinamismo económico del país: Sector Agropecuario Sector Comercio Sector Industria Sector Servicios Sector Turismo Sector Transectoriales"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-states-standing-scope-undated"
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
            "uccaep.organisational-principles"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "UCCAEP's fourteen organisational principles (the same list as Statutes Article 4), opening with the dignity of every person, the State at the service of the common good, and the State's duty to guarantee legal certainty"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uccaep"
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
            "CRI"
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
            "https://www.uccaep.org/about/principios-de-la-organizacion.html"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uccaep-org"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Principios de la organización"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Toda persona es digna. El Estado está al servicio del bien común. El Estado tiene la obligación de garantizar la seguridad jurídica."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-states-standing-principles-undated"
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
            "uccaep.objectives"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "UCCAEP's stated objectives: unite the Costa Rican productive sector and represent it before national and international bodies, and promote laws and measures that strengthen the country's systemic competitiveness and social welfare. (The page's opening sentence repeats Statutes Article 5 and is also on the site's home page, so the span pinned here is one the home page does not carry.)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uccaep"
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
            "CRI"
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
            "https://www.uccaep.org/objetivos.html"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uccaep-org"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Objetivos"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Unir al sector productivo costarricense y representarlo ante diferentes instancias nacionales e internacionales en temas de interés general. Impulsar la promulgación de leyes, proyectos, disposiciones, y medidas que fortalezcan la competitividad sistemática del país y el bienestar social."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-states-standing-objectives-undated"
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
            "uccaep.code-of-good-business-practices"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Código de Buenas Prácticas Empresariales: UCCAEP's ethical commitments and rules of conduct apply to all members of the organisation and their affiliates"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uccaep"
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
            "CRI"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "code-of-conduct"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.uccaep.org/images/pdfs/codigo-practicas-empresariales-UCCAEP.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uccaep-org"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Código de Buenas Prácticas Empresariales (PDF)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Los compromisos éticos y las normas de conducta aquí contenidos se aplican a todos los miembros de la organización y a sus afiliados."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "document-text-undated"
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
            "uccaep.competitiveness-decalogue-first-2006"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "UCCAEP presented its first competitiveness Decálogo -- ten long-term priorities proposed to the Government of Costa Rica -- in 2006; the business agenda is revised every two years from a survey of more than 500 entrepreneurs"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uccaep"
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
            "CRI"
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
            "https://www.uccaep.org/about/sobre-uccaep/agendas-de-competitividad.html"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uccaep-org"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Agendas de competitividad"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "UCCAEP presentó su primer decálogo en el año 2006."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2006"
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
            "uccaep.annual-reports-to-assembly-article-21"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The annual Informes de Labores are the accountability of the President, Treasurer and Fiscal to the members at the General Assembly, as Article 21 of the statutes requires; the page lists reports from 2003-2004 through 2020-2021"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uccaep"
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
            "CRI"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "accountability"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.uccaep.org/about/sobre-uccaep/informe-de-labores.html"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uccaep-org"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Informe de labores"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Los informes de labores son la rendición de cuentas del Presidente, Tesorero y Fiscal de UCCAEP al resto de asociados durante la Asamblea General de Socios, tal y como dicta el estatuto de la organización en el artículo 21."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-states-standing-practice-undated"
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
            "uccaep.49-affiliated-chambers-2020-2021"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "UCCAEP's 2020-2021 annual report counts 49 affiliated chambers. The count is dated only by the report period in the document's title, so no date field is asserted for it."
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uccaep"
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
            "CRI"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "membership-scope"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.uccaep.org/images/pdfs/INFORMEDELABORES20202021.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uccaep-org"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Informe Anual de Labores 2020-2021 (PDF)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "la Unión Costarricense de Cámaras y Asociaciones del Sector Empresarial Privado (UCCAEP), y sus 49 cámaras afiliadas"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "dated-only-by-report-period-in-document-title"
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
            "uccaep.board-2024-2026"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The current Consejo Directivo serves the 2024-2026 term, consistent with the biennial April election in even years that Statutes Article 30 prescribes. Board members' names are on the page and are not persisted here."
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "uccaep"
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
            "CRI"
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
            "https://www.uccaep.org/about/sobre-uccaep/consejo-directivo.html"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-uccaep-org"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Consejo directivo"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Consejo Directivo 2024-2026"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2024"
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
      }
    ]
  }
] as const;
