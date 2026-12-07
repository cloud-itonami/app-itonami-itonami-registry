// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-ury-ciu/data/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-ury-ciu/data/datascript-tx.edn",
  "sourceSha256": "bd018332147f9a24794a8e3725b4b21a357336abf381da8fb1769d594e4d1851",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "DataDatascriptTxEntry80"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":association-rule/association",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "association",
    "osdkProperty": "associationRuleAssociation",
    "occurrences": 31
  },
  {
    "ednKey": ":association-rule/country",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "country",
    "osdkProperty": "associationRuleCountry",
    "occurrences": 31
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
    "occurrences": 7
  },
  {
    "ednKey": ":association-rule/id",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "id",
    "osdkProperty": "associationRuleId",
    "occurrences": 31
  },
  {
    "ednKey": ":association-rule/isic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "isic",
    "osdkProperty": "associationRuleIsic",
    "occurrences": 31
  },
  {
    "ednKey": ":association-rule/kind",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "kind",
    "osdkProperty": "associationRuleKind",
    "occurrences": 31
  },
  {
    "ednKey": ":association-rule/retrieved-at",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "retrieved-at",
    "osdkProperty": "associationRuleRetrievedAt",
    "occurrences": 31
  },
  {
    "ednKey": ":association-rule/source-article",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "source-article",
    "osdkProperty": "associationRuleSourceArticle",
    "occurrences": 31
  },
  {
    "ednKey": ":association-rule/source-quote",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "source-quote",
    "osdkProperty": "associationRuleSourceQuote",
    "occurrences": 31
  },
  {
    "ednKey": ":association-rule/title",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "title",
    "osdkProperty": "associationRuleTitle",
    "occurrences": 31
  },
  {
    "ednKey": ":association-rule/topic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "topic",
    "osdkProperty": "associationRuleTopic",
    "occurrences": 31
  },
  {
    "ednKey": ":association-rule/url",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url",
    "osdkProperty": "associationRuleUrl",
    "occurrences": 31
  },
  {
    "ednKey": ":association-rule/url-provenance",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url-provenance",
    "osdkProperty": "associationRuleUrlProvenance",
    "occurrences": 31
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "DataDatascriptTxEntry80",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[0]",
      "associationRuleId": "ciu.founding-1898-11-12",
      "associationRuleTitle": "Camara de Industrias del Uruguay (CIU) was constituted on 12 November 1898, as CIU states on its own institutional page",
      "associationRuleAssociation": "ciu",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "URY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.ciu.com.uy/propuesta-de-valor/que-es-la-ciu/",
      "associationRuleUrlProvenance": ":official-ciu-com-uy",
      "associationRuleSourceArticle": "que-es-la-ciu",
      "associationRuleSourceQuote": "Nuestra constitución se remonta al 12 de noviembre de 1898",
      "associationRuleEstablishedDate": "1898-11-12",
      "associationRuleRetrievedAt": "2026-09-02",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry80",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[1]",
      "associationRuleId": "ciu.founding-corroborated-parlamento",
      "associationRuleTitle": "The 12 November 1898 founding is corroborated independently of CIU by the catalogue of the library of Uruguay's Poder Legislativo",
      "associationRuleAssociation": "ciu",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "URY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://pmb.parlamento.gub.uy/pmb/opac_css/index.php?lvl=notice_display&id=33243",
      "associationRuleUrlProvenance": ":parlamento-gub-uy-library-catalogue",
      "associationRuleSourceArticle": "catalogue-record-33243",
      "associationRuleSourceQuote": "Cámara de Industrias del Uruguay : fundada el 12 de noviembre de 1898",
      "associationRuleEstablishedDate": "1898-11-12",
      "associationRuleRetrievedAt": "2026-09-02",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry80",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[2]",
      "associationRuleId": "ciu.constitution-art-1",
      "associationRuleTitle": "CIU's own constitutive instrument repeats the 12 November 1898 date and subjects the Camara to this Estatuto and to the applicable laws (Estatutos article 1)",
      "associationRuleAssociation": "ciu",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "URY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf",
      "associationRuleUrlProvenance": ":official-ciu-com-uy-estatutos",
      "associationRuleSourceArticle": "1",
      "associationRuleSourceQuote": "La Cámara de Industrias del Uruguay, constituída el 12 de noviembre de 1898, se regirá en adelante por el presente Estatuto social y por las demás leyes aplicables.",
      "associationRuleEstablishedDate": "1898-11-12",
      "associationRuleRetrievedAt": "2026-09-02",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry80",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[3]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[3]",
      "associationRuleId": "ciu.domicile-art-2",
      "associationRuleTitle": "CIU's seat is Montevideo, without prejudice to offices elsewhere in Uruguay or abroad (Estatutos article 2)",
      "associationRuleAssociation": "ciu",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "URY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf",
      "associationRuleUrlProvenance": ":official-ciu-com-uy-estatutos",
      "associationRuleSourceArticle": "2",
      "associationRuleSourceQuote": "Se fija su domicilio en la ciudad de Montevideo",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-02",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ":estatutos-text-states-no-approval-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry80",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[4]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[4]",
      "associationRuleId": "ciu.duration-art-3",
      "associationRuleTitle": "CIU endures indefinitely unless its dissolution and liquidation are agreed under the Estatuto (Estatutos article 3)",
      "associationRuleAssociation": "ciu",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "URY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf",
      "associationRuleUrlProvenance": ":official-ciu-com-uy-estatutos",
      "associationRuleSourceArticle": "3",
      "associationRuleSourceQuote": "Esta Cámara durará indefinidamente, en tanto no se acuerde su disolución y liquidación de conformidad con el presente Estatuto.",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-02",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ":estatutos-text-states-no-approval-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry80",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[5]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[5]",
      "associationRuleId": "ciu.political-neutrality-art-6",
      "associationRuleTitle": "CIU is barred from any religious or philosophical pronouncement and from any partisan political pronouncement, while remaining free to opine on questions touching industry (Estatutos article 6)",
      "associationRuleAssociation": "ciu",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "URY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf",
      "associationRuleUrlProvenance": ":official-ciu-com-uy-estatutos",
      "associationRuleSourceArticle": "6",
      "associationRuleSourceQuote": "Le está vedado a la Cámara todo pronunciamiento en asuntos de carácter religioso o filosófico",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-02",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ":estatutos-text-states-no-approval-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry80",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[6]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[6]",
      "associationRuleId": "ciu.member-categories-art-7",
      "associationRuleTitle": "CIU membership falls into four categories -- activos, suscriptores, protectores and honorarios (Estatutos article 7)",
      "associationRuleAssociation": "ciu",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "URY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf",
      "associationRuleUrlProvenance": ":official-ciu-com-uy-estatutos",
      "associationRuleSourceArticle": "7",
      "associationRuleSourceQuote": "Los socios de la Cámara de Industrias del Uruguay se dividen en cuatro categorías",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-02",
      "associationRuleTopic": "[\":membership\"]",
      "associationRuleDateUnknownBecause": ":estatutos-text-states-no-approval-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry80",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[7]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[7]",
      "associationRuleId": "ciu.subscriber-threshold-art-7",
      "associationRuleTitle": "A socio suscriptor may occupy no more than four people and have annual sales excluding VAT no greater than two million unidades indexadas; the category carries no vote and no eligibility, and may not be held beyond four years (Estatutos article 7)",
      "associationRuleAssociation": "ciu",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "URY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf",
      "associationRuleUrlProvenance": ":official-ciu-com-uy-estatutos",
      "associationRuleSourceArticle": "7",
      "associationRuleSourceQuote": "ocupar no más de cuatro (4) personas y cuyas ventas anuales excluido el IVA, no superen el equivalente a dos millones (2.000.000) de unidades indexadas (UI)",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-02",
      "associationRuleTopic": "[\":membership\"]",
      "associationRuleDateUnknownBecause": ":estatutos-text-states-no-approval-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry80",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[8]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[8]",
      "associationRuleId": "ciu.admission-veto-art-8",
      "associationRuleTitle": "An application for membership is rejected if a secret ballot of the Consejo Directivo returns three votes against (Estatutos article 8)",
      "associationRuleAssociation": "ciu",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "URY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf",
      "associationRuleUrlProvenance": ":official-ciu-com-uy-estatutos",
      "associationRuleSourceArticle": "8",
      "associationRuleSourceQuote": "la que será rechazada sí, en votación secreta, reúne tres votos en contra",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-02",
      "associationRuleTopic": "[\":membership\"]",
      "associationRuleDateUnknownBecause": ":estatutos-text-states-no-approval-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry80",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[9]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[9]",
      "associationRuleId": "ciu.voting-seniority-art-9",
      "associationRuleTitle": "An active member of one year or more standing may vote in, and stand for, the elections that compose the Consejo Directivo and the Comision Fiscal (Estatutos article 9)",
      "associationRuleAssociation": "ciu",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "URY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf",
      "associationRuleUrlProvenance": ":official-ciu-com-uy-estatutos",
      "associationRuleSourceArticle": "9",
      "associationRuleSourceQuote": "Cuando tengan un año o más de antigüedad como socios activos, ejercer el voto activo y ser electos en las elecciones para la integración del Consejo Directivo y Comisión Fiscal.",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-02",
      "associationRuleTopic": "[\":membership\",\":governance\"]",
      "associationRuleDateUnknownBecause": ":estatutos-text-states-no-approval-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry80",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[10]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[10]",
      "associationRuleId": "ciu.suspension-arrears-art-12",
      "associationRuleTitle": "Three consecutive months of unpaid dues suspends a member automatically, and six months without settling them forfeits membership (Estatutos article 12)",
      "associationRuleAssociation": "ciu",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "URY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf",
      "associationRuleUrlProvenance": ":official-ciu-com-uy-estatutos",
      "associationRuleSourceArticle": "12",
      "associationRuleSourceQuote": "Por la falta de pago de la cuota social durante tres meses consecutivos",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-02",
      "associationRuleTopic": "[\":membership\"]",
      "associationRuleDateUnknownBecause": ":estatutos-text-states-no-approval-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry80",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[11]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[11]",
      "associationRuleId": "ciu.assembly-supreme-art-19",
      "associationRuleTitle": "The Asamblea General is CIU's supreme organ (Estatutos article 19)",
      "associationRuleAssociation": "ciu",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "URY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf",
      "associationRuleUrlProvenance": ":official-ciu-com-uy-estatutos",
      "associationRuleSourceArticle": "19",
      "associationRuleSourceQuote": "La Asamblea General es el órgano supremo de la Cámara.",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-02",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ":estatutos-text-states-no-approval-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry80",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[12]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[12]",
      "associationRuleId": "ciu.ordinary-assembly-art-20",
      "associationRuleTitle": "The Asamblea General meets in ordinary session once a year, within 150 days of the close of the financial year (Estatutos article 20)",
      "associationRuleAssociation": "ciu",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "URY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf",
      "associationRuleUrlProvenance": ":official-ciu-com-uy-estatutos",
      "associationRuleSourceArticle": "20",
      "associationRuleSourceQuote": "Se reunirá en sesión ordinaria una vez al año, dentro de los 150 días siguientes a la clausura del ejercicio económico",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-02",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ":estatutos-text-states-no-approval-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry80",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[13]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[13]",
      "associationRuleId": "ciu.assembly-quorum-art-21",
      "associationRuleTitle": "An assembly sits on first call with 10% of active members present and on second call with whoever attends (Estatutos article 21)",
      "associationRuleAssociation": "ciu",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "URY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf",
      "associationRuleUrlProvenance": ":official-ciu-com-uy-estatutos",
      "associationRuleSourceArticle": "21",
      "associationRuleSourceQuote": "En primera convocatoria, la Asamblea podrá sesionar desde que esté presente el 10% de los socios activos, y en segunda convocatoria con el número de socios que concurra.",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-02",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ":estatutos-text-states-no-approval-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry80",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[14]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[14]",
      "associationRuleId": "ciu.council-size-art-25",
      "associationRuleTitle": "The Consejo Directivo is composed of sixteen full members (Estatutos article 25)",
      "associationRuleAssociation": "ciu",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "URY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf",
      "associationRuleUrlProvenance": ":official-ciu-com-uy-estatutos",
      "associationRuleSourceArticle": "25",
      "associationRuleSourceQuote": "El Consejo Directivo está integrado por dieciséis miembros titulares",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-02",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ":estatutos-text-states-no-approval-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry80",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[15]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[15]",
      "associationRuleId": "ciu.council-term-art-25",
      "associationRuleTitle": "Consejo Directivo terms run four years and the body renews by halves every two years (Estatutos article 25)",
      "associationRuleAssociation": "ciu",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "URY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf",
      "associationRuleUrlProvenance": ":official-ciu-com-uy-estatutos",
      "associationRuleSourceArticle": "25",
      "associationRuleSourceQuote": "será de cuatro años, renovándose por mitades cada dos años",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-02",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ":estatutos-text-states-no-approval-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry80",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[16]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[16]",
      "associationRuleId": "ciu.council-conflict-art-26",
      "associationRuleTitle": "Two members of the same associated firm, or of the same economic group, may not sit on the Consejo Directivo at the same time (Estatutos article 26)",
      "associationRuleAssociation": "ciu",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "URY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf",
      "associationRuleUrlProvenance": ":official-ciu-com-uy-estatutos",
      "associationRuleSourceArticle": "26",
      "associationRuleSourceQuote": "No podrán formar parte del Consejo Directivo simultáneamente dos miembros que integren una misma firma asociada, o que pertenezcan al mismo grupo económico",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-02",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ":estatutos-text-states-no-approval-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry80",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[17]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[17]",
      "associationRuleId": "ciu.council-attendance-art-30",
      "associationRuleTitle": "A member of the Consejo may be declared to have vacated the seat after missing more than three consecutive ordinary sessions without just cause (Estatutos article 30)",
      "associationRuleAssociation": "ciu",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "URY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf",
      "associationRuleUrlProvenance": ":official-ciu-com-uy-estatutos",
      "associationRuleSourceArticle": "30",
      "associationRuleSourceQuote": "dejare de asistir a más de tres sesiones ordinarias consecutivas",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-02",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ":estatutos-text-states-no-approval-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry80",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[18]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[18]",
      "associationRuleId": "ciu.fiscal-year-art-31",
      "associationRuleTitle": "CIU's financial year closes on 30 November each year (Estatutos article 31)",
      "associationRuleAssociation": "ciu",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "URY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf",
      "associationRuleUrlProvenance": ":official-ciu-com-uy-estatutos",
      "associationRuleSourceArticle": "31",
      "associationRuleSourceQuote": "El ejercicio económico de la Institución se cerrará el 30 de noviembre de cada año.",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-02",
      "associationRuleTopic": "[\":finance\"]",
      "associationRuleDateUnknownBecause": ":estatutos-text-states-no-approval-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry80",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[19]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[19]",
      "associationRuleId": "ciu.real-property-art-31",
      "associationRuleTitle": "Buying, selling or mortgaging real property is the one power of administration the Consejo Directivo cannot exercise alone -- it requires a resolution of the Asamblea General (Estatutos article 31)",
      "associationRuleAssociation": "ciu",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "URY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf",
      "associationRuleUrlProvenance": ":official-ciu-com-uy-estatutos",
      "associationRuleSourceArticle": "31",
      "associationRuleSourceQuote": "para comprar, vender o hipotecar bienes inmuebles se necesitará resolución de la Asamblea General",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-02",
      "associationRuleTopic": "[\":finance\",\":governance\"]",
      "associationRuleDateUnknownBecause": ":estatutos-text-states-no-approval-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry80",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[20]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[20]",
      "associationRuleId": "ciu.president-annual-art-34",
      "associationRuleTitle": "The President is elected annually by the Consejo Directivo, by secret ballot, from among its own members (Estatutos article 34)",
      "associationRuleAssociation": "ciu",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "URY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf",
      "associationRuleUrlProvenance": ":official-ciu-com-uy-estatutos",
      "associationRuleSourceArticle": "34",
      "associationRuleSourceQuote": "El Presidente se elegirá anualmente por el Consejo",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-02",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ":estatutos-text-states-no-approval-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry80",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[21]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[21]",
      "associationRuleId": "ciu.fiscal-commission-art-44",
      "associationRuleTitle": "The Comision Fiscal is three full members and three alternates, all active members, elected with the Consejo, serving two years and re-electable once (Estatutos article 44)",
      "associationRuleAssociation": "ciu",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "URY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf",
      "associationRuleUrlProvenance": ":official-ciu-com-uy-estatutos",
      "associationRuleSourceArticle": "44",
      "associationRuleSourceQuote": "La Comisión Fiscal estará integrada por tres miembros titulares y tres suplentes respectivos",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-02",
      "associationRuleTopic": "[\":finance\",\":governance\"]",
      "associationRuleDateUnknownBecause": ":estatutos-text-states-no-approval-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry80",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[22]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[22]",
      "associationRuleId": "ciu.electoral-commission-art-46",
      "associationRuleTitle": "The Comision Electoral is three full members, active members of the Camara, chosen by the ordinary Asamblea General in election years on the Consejo's proposal (Estatutos article 46)",
      "associationRuleAssociation": "ciu",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "URY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf",
      "associationRuleUrlProvenance": ":official-ciu-com-uy-estatutos",
      "associationRuleSourceArticle": "46",
      "associationRuleSourceQuote": "La Comisión Electoral estará integrada por tres miembros titulares, socios activos de la Cámara.",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-02",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ":estatutos-text-states-no-approval-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry80",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[23]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[23]",
      "associationRuleId": "ciu.amendment-threshold-art-48",
      "associationRuleTitle": "Amending the Estatuto requires at least 10% of active members present and the concurring vote of two thirds of the active members present (Estatutos article 48)",
      "associationRuleAssociation": "ciu",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "URY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf",
      "associationRuleUrlProvenance": ":official-ciu-com-uy-estatutos",
      "associationRuleSourceArticle": "48",
      "associationRuleSourceQuote": "Para aprobar una enmienda al Estatuto se requerirá la presencia de al menos el 10% de los socios activos y el voto conforme de los 2/3 de los socios activos presentes.",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-02",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ":estatutos-text-states-no-approval-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry80",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[24]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[24]",
      "associationRuleId": "ciu.dissolution-threshold-art-49",
      "associationRuleTitle": "Dissolution may be agreed only by an extraordinary Asamblea General convened for that sole purpose, and requires the votes of 75% of active members (Estatutos article 49)",
      "associationRuleAssociation": "ciu",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "URY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf",
      "associationRuleUrlProvenance": ":official-ciu-com-uy-estatutos",
      "associationRuleSourceArticle": "49",
      "associationRuleSourceQuote": "Para ello serán precisos los votos del 75% de los socios activos.",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-02",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ":estatutos-text-states-no-approval-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry80",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[25]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[25]",
      "associationRuleId": "ciu.dissolution-assets-art-49",
      "associationRuleTitle": "On liquidation the remaining assets go to non-profit social welfare or industrial education institutions with legal personality (Estatutos article 49)",
      "associationRuleAssociation": "ciu",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "URY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf",
      "associationRuleUrlProvenance": ":official-ciu-com-uy-estatutos",
      "associationRuleSourceArticle": "49",
      "associationRuleSourceQuote": "deberán ser adjudicados a una o varias instituciones de beneficencia social o de enseñanza industrial",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-02",
      "associationRuleTopic": "[\":finance\",\":governance\"]",
      "associationRuleDateUnknownBecause": ":estatutos-text-states-no-approval-date"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry80",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[26]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[26]",
      "associationRuleId": "ciu.code-of-ethics-2007-11-28",
      "associationRuleTitle": "CIU's Codigo de Etica was approved by the Consejo Directivo at its session of Wednesday 28 November 2007, and states that date in its own first line",
      "associationRuleAssociation": "ciu",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "URY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.ciu.com.uy/wp-content/uploads/2022/04/codigo_de_etica_de_la_camara_de_industrias_del_uruguay.pdf",
      "associationRuleUrlProvenance": ":official-ciu-com-uy-codigo-etica",
      "associationRuleSourceArticle": "preamble",
      "associationRuleSourceQuote": "Aprobado por el Consejo Directivo en la sesión del día miércoles 28 de noviembre de 2007",
      "associationRuleEstablishedDate": "2007-11-28",
      "associationRuleRetrievedAt": "2026-09-02",
      "associationRuleTopic": "[\":ethics\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry80",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[27]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[27]",
      "associationRuleId": "ciu.code-of-ethics-scope-s3",
      "associationRuleTitle": "The Codigo de Etica binds the industrial companies that are members of CIU (Codigo de Etica article 3)",
      "associationRuleAssociation": "ciu",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "URY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.ciu.com.uy/wp-content/uploads/2022/04/codigo_de_etica_de_la_camara_de_industrias_del_uruguay.pdf",
      "associationRuleUrlProvenance": ":official-ciu-com-uy-codigo-etica",
      "associationRuleSourceArticle": "3",
      "associationRuleSourceQuote": "Este Código se aplica y deberá ser respetado por las empresas industriales socias de la Cámara de Industrias del Uruguay.",
      "associationRuleEstablishedDate": "2007-11-28",
      "associationRuleRetrievedAt": "2026-09-02",
      "associationRuleTopic": "[\":ethics\",\":membership\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry80",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[28]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[28]",
      "associationRuleId": "ciu.code-of-ethics-mediation-s9",
      "associationRuleTitle": "Before bringing an action against a fellow industrialist over commercial conduct, a member must first notify its gremial and CIU so that they may consider mediating (Codigo de Etica article 9)",
      "associationRuleAssociation": "ciu",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "URY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.ciu.com.uy/wp-content/uploads/2022/04/codigo_de_etica_de_la_camara_de_industrias_del_uruguay.pdf",
      "associationRuleUrlProvenance": ":official-ciu-com-uy-codigo-etica",
      "associationRuleSourceArticle": "9",
      "associationRuleSourceQuote": "comunicarlo previamente a su Gremial y a la Cámara de Industrias del Uruguay, por si éstas considerasen oportuno realizar una tarea de mediación.",
      "associationRuleEstablishedDate": "2007-11-28",
      "associationRuleRetrievedAt": "2026-09-02",
      "associationRuleTopic": "[\":ethics\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry80",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[29]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[29]",
      "associationRuleId": "ciu.code-of-ethics-sanctions-s10",
      "associationRuleTitle": "Sanctions for breaches of the Codigo de Etica are dictated by CIU's Consejo Directivo or by whomever it delegates (Codigo de Etica article 10)",
      "associationRuleAssociation": "ciu",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "URY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.ciu.com.uy/wp-content/uploads/2022/04/codigo_de_etica_de_la_camara_de_industrias_del_uruguay.pdf",
      "associationRuleUrlProvenance": ":official-ciu-com-uy-codigo-etica",
      "associationRuleSourceArticle": "10",
      "associationRuleSourceQuote": "dispondrá las sanciones que correspondan, a dictarse por su Consejo Directivo, o en quien éste delegue sus atribuciones.",
      "associationRuleEstablishedDate": "2007-11-28",
      "associationRuleRetrievedAt": "2026-09-02",
      "associationRuleTopic": "[\":ethics\",\":membership\"]",
      "associationRuleDateUnknownBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry80",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[30]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ury-ciu/data/datascript-tx.edn#item[30]",
      "associationRuleId": "ciu.council-renewal-published",
      "associationRuleTitle": "CIU publishes on its own Consejo Directivo page that the body is drawn from industrialists across sectors and renews every two years, which is what Estatutos article 25 provides",
      "associationRuleAssociation": "ciu",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "URY",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.ciu.com.uy/nosotros/consejo-directivo/",
      "associationRuleUrlProvenance": ":official-ciu-com-uy",
      "associationRuleSourceArticle": "consejo-directivo",
      "associationRuleSourceQuote": "El Consejo Directivo se integra por empresarios de diferentes rubros industriales y se renueva cada dos años",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-02",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleDateUnknownBecause": ":page-states-no-date"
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
            "ciu.founding-1898-11-12"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Camara de Industrias del Uruguay (CIU) was constituted on 12 November 1898, as CIU states on its own institutional page"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ciu"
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
            "URY"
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
            "https://www.ciu.com.uy/propuesta-de-valor/que-es-la-ciu/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-ciu-com-uy"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "que-es-la-ciu"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Nuestra constitución se remonta al 12 de noviembre de 1898"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1898-11-12"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-02"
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
            "ciu.founding-corroborated-parlamento"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The 12 November 1898 founding is corroborated independently of CIU by the catalogue of the library of Uruguay's Poder Legislativo"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ciu"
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
            "URY"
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
            "https://pmb.parlamento.gub.uy/pmb/opac_css/index.php?lvl=notice_display&id=33243"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "parlamento-gub-uy-library-catalogue"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "catalogue-record-33243"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Cámara de Industrias del Uruguay : fundada el 12 de noviembre de 1898"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1898-11-12"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-02"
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
            "ciu.constitution-art-1"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CIU's own constitutive instrument repeats the 12 November 1898 date and subjects the Camara to this Estatuto and to the applicable laws (Estatutos article 1)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ciu"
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
            "URY"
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
            "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-ciu-com-uy-estatutos"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "1"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "La Cámara de Industrias del Uruguay, constituída el 12 de noviembre de 1898, se regirá en adelante por el presente Estatuto social y por las demás leyes aplicables."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1898-11-12"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-02"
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
            "ciu.domicile-art-2"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CIU's seat is Montevideo, without prejudice to offices elsewhere in Uruguay or abroad (Estatutos article 2)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ciu"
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
            "URY"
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
            "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-ciu-com-uy-estatutos"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "2"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Se fija su domicilio en la ciudad de Montevideo"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "estatutos-text-states-no-approval-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-02"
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
            "ciu.duration-art-3"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CIU endures indefinitely unless its dissolution and liquidation are agreed under the Estatuto (Estatutos article 3)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ciu"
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
            "URY"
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
            "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-ciu-com-uy-estatutos"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "3"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Esta Cámara durará indefinidamente, en tanto no se acuerde su disolución y liquidación de conformidad con el presente Estatuto."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "estatutos-text-states-no-approval-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-02"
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
            "ciu.political-neutrality-art-6"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CIU is barred from any religious or philosophical pronouncement and from any partisan political pronouncement, while remaining free to opine on questions touching industry (Estatutos article 6)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ciu"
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
            "URY"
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
            "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-ciu-com-uy-estatutos"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "6"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Le está vedado a la Cámara todo pronunciamiento en asuntos de carácter religioso o filosófico"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "estatutos-text-states-no-approval-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-02"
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
            "ciu.member-categories-art-7"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CIU membership falls into four categories -- activos, suscriptores, protectores and honorarios (Estatutos article 7)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ciu"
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
            "URY"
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
            "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-ciu-com-uy-estatutos"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "7"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Los socios de la Cámara de Industrias del Uruguay se dividen en cuatro categorías"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "estatutos-text-states-no-approval-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-02"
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
            "ciu.subscriber-threshold-art-7"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "A socio suscriptor may occupy no more than four people and have annual sales excluding VAT no greater than two million unidades indexadas; the category carries no vote and no eligibility, and may not be held beyond four years (Estatutos article 7)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ciu"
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
            "URY"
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
            "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-ciu-com-uy-estatutos"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "7"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "ocupar no más de cuatro (4) personas y cuyas ventas anuales excluido el IVA, no superen el equivalente a dos millones (2.000.000) de unidades indexadas (UI)"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "estatutos-text-states-no-approval-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-02"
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
            "ciu.admission-veto-art-8"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "An application for membership is rejected if a secret ballot of the Consejo Directivo returns three votes against (Estatutos article 8)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ciu"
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
            "URY"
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
            "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-ciu-com-uy-estatutos"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "8"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "la que será rechazada sí, en votación secreta, reúne tres votos en contra"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "estatutos-text-states-no-approval-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-02"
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
            "ciu.voting-seniority-art-9"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "An active member of one year or more standing may vote in, and stand for, the elections that compose the Consejo Directivo and the Comision Fiscal (Estatutos article 9)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ciu"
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
            "URY"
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
            "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-ciu-com-uy-estatutos"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "9"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Cuando tengan un año o más de antigüedad como socios activos, ejercer el voto activo y ser electos en las elecciones para la integración del Consejo Directivo y Comisión Fiscal."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "estatutos-text-states-no-approval-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-02"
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
            "ciu.suspension-arrears-art-12"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Three consecutive months of unpaid dues suspends a member automatically, and six months without settling them forfeits membership (Estatutos article 12)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ciu"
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
            "URY"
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
            "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-ciu-com-uy-estatutos"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "12"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Por la falta de pago de la cuota social durante tres meses consecutivos"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "estatutos-text-states-no-approval-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-02"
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
            "ciu.assembly-supreme-art-19"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Asamblea General is CIU's supreme organ (Estatutos article 19)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ciu"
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
            "URY"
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
            "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-ciu-com-uy-estatutos"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "19"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "La Asamblea General es el órgano supremo de la Cámara."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "estatutos-text-states-no-approval-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-02"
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
            "ciu.ordinary-assembly-art-20"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Asamblea General meets in ordinary session once a year, within 150 days of the close of the financial year (Estatutos article 20)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ciu"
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
            "URY"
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
            "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-ciu-com-uy-estatutos"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "20"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Se reunirá en sesión ordinaria una vez al año, dentro de los 150 días siguientes a la clausura del ejercicio económico"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "estatutos-text-states-no-approval-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-02"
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
            "ciu.assembly-quorum-art-21"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "An assembly sits on first call with 10% of active members present and on second call with whoever attends (Estatutos article 21)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ciu"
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
            "URY"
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
            "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-ciu-com-uy-estatutos"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "21"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "En primera convocatoria, la Asamblea podrá sesionar desde que esté presente el 10% de los socios activos, y en segunda convocatoria con el número de socios que concurra."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "estatutos-text-states-no-approval-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-02"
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
            "ciu.council-size-art-25"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Consejo Directivo is composed of sixteen full members (Estatutos article 25)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ciu"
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
            "URY"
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
            "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-ciu-com-uy-estatutos"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "25"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "El Consejo Directivo está integrado por dieciséis miembros titulares"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "estatutos-text-states-no-approval-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-02"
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
            "ciu.council-term-art-25"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Consejo Directivo terms run four years and the body renews by halves every two years (Estatutos article 25)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ciu"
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
            "URY"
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
            "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-ciu-com-uy-estatutos"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "25"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "será de cuatro años, renovándose por mitades cada dos años"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "estatutos-text-states-no-approval-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-02"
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
            "ciu.council-conflict-art-26"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Two members of the same associated firm, or of the same economic group, may not sit on the Consejo Directivo at the same time (Estatutos article 26)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ciu"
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
            "URY"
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
            "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-ciu-com-uy-estatutos"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "26"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "No podrán formar parte del Consejo Directivo simultáneamente dos miembros que integren una misma firma asociada, o que pertenezcan al mismo grupo económico"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "estatutos-text-states-no-approval-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-02"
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
            "ciu.council-attendance-art-30"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "A member of the Consejo may be declared to have vacated the seat after missing more than three consecutive ordinary sessions without just cause (Estatutos article 30)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ciu"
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
            "URY"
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
            "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-ciu-com-uy-estatutos"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "30"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "dejare de asistir a más de tres sesiones ordinarias consecutivas"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "estatutos-text-states-no-approval-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-02"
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
            "ciu.fiscal-year-art-31"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CIU's financial year closes on 30 November each year (Estatutos article 31)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ciu"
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
            "URY"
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
            "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-ciu-com-uy-estatutos"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "31"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "El ejercicio económico de la Institución se cerrará el 30 de noviembre de cada año."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "estatutos-text-states-no-approval-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-02"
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
            "ciu.real-property-art-31"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Buying, selling or mortgaging real property is the one power of administration the Consejo Directivo cannot exercise alone -- it requires a resolution of the Asamblea General (Estatutos article 31)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ciu"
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
            "URY"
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
            "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-ciu-com-uy-estatutos"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "31"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "para comprar, vender o hipotecar bienes inmuebles se necesitará resolución de la Asamblea General"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "estatutos-text-states-no-approval-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-02"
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
            "ciu.president-annual-art-34"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The President is elected annually by the Consejo Directivo, by secret ballot, from among its own members (Estatutos article 34)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ciu"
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
            "URY"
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
            "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-ciu-com-uy-estatutos"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "34"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "El Presidente se elegirá anualmente por el Consejo"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "estatutos-text-states-no-approval-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-02"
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
            "ciu.fiscal-commission-art-44"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Comision Fiscal is three full members and three alternates, all active members, elected with the Consejo, serving two years and re-electable once (Estatutos article 44)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ciu"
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
            "URY"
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
            "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-ciu-com-uy-estatutos"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "44"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "La Comisión Fiscal estará integrada por tres miembros titulares y tres suplentes respectivos"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "estatutos-text-states-no-approval-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-02"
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
            "ciu.electoral-commission-art-46"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Comision Electoral is three full members, active members of the Camara, chosen by the ordinary Asamblea General in election years on the Consejo's proposal (Estatutos article 46)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ciu"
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
            "URY"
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
            "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-ciu-com-uy-estatutos"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "46"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "La Comisión Electoral estará integrada por tres miembros titulares, socios activos de la Cámara."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "estatutos-text-states-no-approval-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-02"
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
            "ciu.amendment-threshold-art-48"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Amending the Estatuto requires at least 10% of active members present and the concurring vote of two thirds of the active members present (Estatutos article 48)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ciu"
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
            "URY"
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
            "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-ciu-com-uy-estatutos"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "48"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Para aprobar una enmienda al Estatuto se requerirá la presencia de al menos el 10% de los socios activos y el voto conforme de los 2/3 de los socios activos presentes."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "estatutos-text-states-no-approval-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-02"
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
            "ciu.dissolution-threshold-art-49"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Dissolution may be agreed only by an extraordinary Asamblea General convened for that sole purpose, and requires the votes of 75% of active members (Estatutos article 49)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ciu"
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
            "URY"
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
            "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-ciu-com-uy-estatutos"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "49"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Para ello serán precisos los votos del 75% de los socios activos."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "estatutos-text-states-no-approval-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-02"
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
            "ciu.dissolution-assets-art-49"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "On liquidation the remaining assets go to non-profit social welfare or industrial education institutions with legal personality (Estatutos article 49)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ciu"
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
            "URY"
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
            "https://www.ciu.com.uy/wp-content/uploads/2022/04/estatutos_ciu_07.14.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-ciu-com-uy-estatutos"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "49"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "deberán ser adjudicados a una o varias instituciones de beneficencia social o de enseñanza industrial"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "estatutos-text-states-no-approval-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-02"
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
            "ciu.code-of-ethics-2007-11-28"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CIU's Codigo de Etica was approved by the Consejo Directivo at its session of Wednesday 28 November 2007, and states that date in its own first line"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ciu"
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
            "URY"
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
            "https://www.ciu.com.uy/wp-content/uploads/2022/04/codigo_de_etica_de_la_camara_de_industrias_del_uruguay.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-ciu-com-uy-codigo-etica"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "preamble"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Aprobado por el Consejo Directivo en la sesión del día miércoles 28 de noviembre de 2007"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2007-11-28"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-02"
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
            "ciu.code-of-ethics-scope-s3"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Codigo de Etica binds the industrial companies that are members of CIU (Codigo de Etica article 3)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ciu"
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
            "URY"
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
            "https://www.ciu.com.uy/wp-content/uploads/2022/04/codigo_de_etica_de_la_camara_de_industrias_del_uruguay.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-ciu-com-uy-codigo-etica"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "3"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Este Código se aplica y deberá ser respetado por las empresas industriales socias de la Cámara de Industrias del Uruguay."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2007-11-28"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-02"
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
            "ciu.code-of-ethics-mediation-s9"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Before bringing an action against a fellow industrialist over commercial conduct, a member must first notify its gremial and CIU so that they may consider mediating (Codigo de Etica article 9)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ciu"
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
            "URY"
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
            "https://www.ciu.com.uy/wp-content/uploads/2022/04/codigo_de_etica_de_la_camara_de_industrias_del_uruguay.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-ciu-com-uy-codigo-etica"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "9"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "comunicarlo previamente a su Gremial y a la Cámara de Industrias del Uruguay, por si éstas considerasen oportuno realizar una tarea de mediación."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2007-11-28"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-02"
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
            "ciu.code-of-ethics-sanctions-s10"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Sanctions for breaches of the Codigo de Etica are dictated by CIU's Consejo Directivo or by whomever it delegates (Codigo de Etica article 10)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ciu"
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
            "URY"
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
            "https://www.ciu.com.uy/wp-content/uploads/2022/04/codigo_de_etica_de_la_camara_de_industrias_del_uruguay.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-ciu-com-uy-codigo-etica"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "10"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "dispondrá las sanciones que correspondan, a dictarse por su Consejo Directivo, o en quien éste delegue sus atribuciones."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2007-11-28"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-02"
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
            "ciu.council-renewal-published"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CIU publishes on its own Consejo Directivo page that the body is drawn from industrialists across sectors and renews every two years, which is what Estatutos article 25 provides"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "ciu"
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
            "URY"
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
            "https://www.ciu.com.uy/nosotros/consejo-directivo/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-ciu-com-uy"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "consejo-directivo"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "El Consejo Directivo se integra por empresarios de diferentes rubros industriales y se renueva cada dos años"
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
            "2026-09-02"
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
