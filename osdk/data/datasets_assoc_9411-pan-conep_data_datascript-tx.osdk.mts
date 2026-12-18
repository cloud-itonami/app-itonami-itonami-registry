// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-pan-conep/data/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-pan-conep/data/datascript-tx.edn",
  "sourceSha256": "9a9c7be3386bdffc59d5511e8530cfc431787b24dd68d478af0e0ecdfaaffe85",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "DataDatascriptTxEntry73"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":association-rule/association",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "association",
    "osdkProperty": "associationRuleAssociation",
    "occurrences": 11
  },
  {
    "ednKey": ":association-rule/country",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "country",
    "osdkProperty": "associationRuleCountry",
    "occurrences": 11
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
    "occurrences": 11
  },
  {
    "ednKey": ":association-rule/isic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "isic",
    "osdkProperty": "associationRuleIsic",
    "occurrences": 11
  },
  {
    "ednKey": ":association-rule/kind",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "kind",
    "osdkProperty": "associationRuleKind",
    "occurrences": 11
  },
  {
    "ednKey": ":association-rule/last-revised-date",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "last-revised-date",
    "osdkProperty": "associationRuleLastRevisedDate",
    "occurrences": 9
  },
  {
    "ednKey": ":association-rule/retrieved-at",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "retrieved-at",
    "osdkProperty": "associationRuleRetrievedAt",
    "occurrences": 11
  },
  {
    "ednKey": ":association-rule/source-article",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "source-article",
    "osdkProperty": "associationRuleSourceArticle",
    "occurrences": 11
  },
  {
    "ednKey": ":association-rule/source-quote",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "source-quote",
    "osdkProperty": "associationRuleSourceQuote",
    "occurrences": 11
  },
  {
    "ednKey": ":association-rule/title",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "title",
    "osdkProperty": "associationRuleTitle",
    "occurrences": 11
  },
  {
    "ednKey": ":association-rule/topic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "topic",
    "osdkProperty": "associationRuleTopic",
    "occurrences": 11
  },
  {
    "ednKey": ":association-rule/url",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url",
    "osdkProperty": "associationRuleUrl",
    "occurrences": 11
  },
  {
    "ednKey": ":association-rule/url-provenance",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url-provenance",
    "osdkProperty": "associationRuleUrlProvenance",
    "occurrences": 11
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "DataDatascriptTxEntry73",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pan-conep/data/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pan-conep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pan-conep/data/datascript-tx.edn#item[0]",
      "associationRuleId": "conep.founding-1964-07-03",
      "associationRuleTitle": "Consejo Nacional de la Empresa Privada (CoNEP) founded in Panama City on 3 July 1964; a non-profit, non-political civil association constituted under ordinal 5 of article 64 of Panama's Civil Code (CoNEP's own Estatutos, article 1)",
      "associationRuleAssociation": "conep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PAN",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://conep.org.pa/wp-content/uploads/2026/04/estatutos_conep_completo.pdf",
      "associationRuleUrlProvenance": ":official-conep-org-pa",
      "associationRuleSourceArticle": "1",
      "associationRuleSourceQuote": "fundado en la ciudad de Panamá, República de Panamá, el 3 de julio de 1964",
      "associationRuleEstablishedDate": "1964-07-03",
      "associationRuleRetrievedAt": "2026-08-31",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry73",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pan-conep/data/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pan-conep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pan-conep/data/datascript-tx.edn#item[1]",
      "associationRuleId": "conep.estatutos-2021-11-24",
      "associationRuleTitle": "CoNEP's Estatutos currently in force were approved on 24 November 2021; they are the instrument every article-level rule in this catalog is read from (conep.org.pa's own Estatutos page)",
      "associationRuleAssociation": "conep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PAN",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://conep.org.pa/estatutos/",
      "associationRuleUrlProvenance": ":official-conep-org-pa",
      "associationRuleSourceArticle": "preamble",
      "associationRuleSourceQuote": "(Aprobados el 24 de noviembre de 2021)",
      "associationRuleEstablishedDate": "2021-11-24",
      "associationRuleRetrievedAt": "2026-08-31",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry73",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pan-conep/data/datascript-tx.edn#item[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pan-conep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pan-conep/data/datascript-tx.edn#item[2]",
      "associationRuleId": "conep.membership-eligibility-art-5",
      "associationRuleTitle": "Membership of CoNEP is open to duly constituted business and professional associations of recognised moral standing, admitted as such by the Council (Estatutos article 5)",
      "associationRuleAssociation": "conep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PAN",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://conep.org.pa/wp-content/uploads/2026/04/estatutos_conep_completo.pdf",
      "associationRuleUrlProvenance": ":official-conep-org-pa",
      "associationRuleSourceArticle": "5",
      "associationRuleSourceQuote": "Podrán formar parte del CoNEP, en calidad de miembro, las asociaciones empresariales y profesionales debidamente constituidas",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-08-31",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleLastRevisedDate": "2021-11-24"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry73",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pan-conep/data/datascript-tx.edn#item[3]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pan-conep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pan-conep/data/datascript-tx.edn#item[3]",
      "associationRuleId": "conep.member-dues-forfeiture-art-9",
      "associationRuleTitle": "A CoNEP member three or more months in arrears on dues temporarily loses its vote; at six months it loses membership permanently, by absolute majority (Estatutos article 9)",
      "associationRuleAssociation": "conep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PAN",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://conep.org.pa/wp-content/uploads/2026/04/estatutos_conep_completo.pdf",
      "associationRuleUrlProvenance": ":official-conep-org-pa",
      "associationRuleSourceArticle": "9",
      "associationRuleSourceQuote": "Perderá temporalmente el derecho a voto el miembro en mora en el pago de sus cuotas, ordinarias o extraordinarias por tres o más meses",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-08-31",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleLastRevisedDate": "2021-11-24"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry73",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pan-conep/data/datascript-tx.edn#item[4]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pan-conep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pan-conep/data/datascript-tx.edn#item[4]",
      "associationRuleId": "conep.council-cadence-art-10",
      "associationRuleTitle": "The Council meets at least every two months, and additionally whenever convened by the President or requested by four of its members (Estatutos article 10)",
      "associationRuleAssociation": "conep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PAN",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://conep.org.pa/wp-content/uploads/2026/04/estatutos_conep_completo.pdf",
      "associationRuleUrlProvenance": ":official-conep-org-pa",
      "associationRuleSourceArticle": "10",
      "associationRuleSourceQuote": "El Consejo se reunirá por lo menos cada dos (2) meses",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-08-31",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleLastRevisedDate": "2021-11-24"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry73",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pan-conep/data/datascript-tx.edn#item[5]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pan-conep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pan-conep/data/datascript-tx.edn#item[5]",
      "associationRuleId": "conep.board-composition-art-12",
      "associationRuleTitle": "The Junta Directiva is seven elected directors plus the immediate past president, eight voting in total, for a one-year term running 1 January to 31 December (Estatutos article 12)",
      "associationRuleAssociation": "conep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PAN",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://conep.org.pa/wp-content/uploads/2026/04/estatutos_conep_completo.pdf",
      "associationRuleUrlProvenance": ":official-conep-org-pa",
      "associationRuleSourceArticle": "12",
      "associationRuleSourceQuote": "conformada por siete (7) directores más el Expresidente inmediato, para un total de ocho (directores) con voz y voto, por el período de un (1) año",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-08-31",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleLastRevisedDate": "2021-11-24"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry73",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pan-conep/data/datascript-tx.edn#item[6]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pan-conep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pan-conep/data/datascript-tx.edn#item[6]",
      "associationRuleId": "conep.board-cadence-art-13",
      "associationRuleTitle": "The Junta Directiva meets at least once a month, and representatives of all member associations may attend in addition to its own members (Estatutos article 13)",
      "associationRuleAssociation": "conep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PAN",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://conep.org.pa/wp-content/uploads/2026/04/estatutos_conep_completo.pdf",
      "associationRuleUrlProvenance": ":official-conep-org-pa",
      "associationRuleSourceArticle": "13",
      "associationRuleSourceQuote": "La Junta Directiva se reunirá por lo menos una vez al mes",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-08-31",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleLastRevisedDate": "2021-11-24"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry73",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pan-conep/data/datascript-tx.edn#item[7]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pan-conep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pan-conep/data/datascript-tx.edn#item[7]",
      "associationRuleId": "conep.board-quorum-art-14",
      "associationRuleTitle": "Quorum for a Junta Directiva meeting is at least five of its members (Estatutos article 14)",
      "associationRuleAssociation": "conep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PAN",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://conep.org.pa/wp-content/uploads/2026/04/estatutos_conep_completo.pdf",
      "associationRuleUrlProvenance": ":official-conep-org-pa",
      "associationRuleSourceArticle": "14",
      "associationRuleSourceQuote": "El quórum necesario para la celebración de las reuniones de la Junta Directiva será al menos de cinco (5) de sus miembros",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-08-31",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleLastRevisedDate": "2021-11-24"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry73",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pan-conep/data/datascript-tx.edn#item[8]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pan-conep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pan-conep/data/datascript-tx.edn#item[8]",
      "associationRuleId": "conep.president-partisan-ban-art-17",
      "associationRuleTitle": "While in office the CoNEP president may not take an active part in partisan politics, on pain of immediate suspension, and may not simultaneously preside over any other trade body or business council (Estatutos article 17)",
      "associationRuleAssociation": "conep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PAN",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://conep.org.pa/wp-content/uploads/2026/04/estatutos_conep_completo.pdf",
      "associationRuleUrlProvenance": ":official-conep-org-pa",
      "associationRuleSourceArticle": "17",
      "associationRuleSourceQuote": "El (la) presidente(a) mientras ejerza el cargo, no podrá participar activamente en política partidista",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-08-31",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleLastRevisedDate": "2021-11-24"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry73",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pan-conep/data/datascript-tx.edn#item[9]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pan-conep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pan-conep/data/datascript-tx.edn#item[9]",
      "associationRuleId": "conep.statute-reform-threshold-art-21",
      "associationRuleTitle": "The Estatutos may be reformed in whole or in part by at least 66% of the voting members present at an extraordinary assembly convened for that purpose with quorum (Estatutos article 21)",
      "associationRuleAssociation": "conep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PAN",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://conep.org.pa/wp-content/uploads/2026/04/estatutos_conep_completo.pdf",
      "associationRuleUrlProvenance": ":official-conep-org-pa",
      "associationRuleSourceArticle": "21",
      "associationRuleSourceQuote": "Los Estatutos podrán ser reformados total o parcialmente, mediante el voto a favor de al menos 66% de los miembros presentes",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-08-31",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleLastRevisedDate": "2021-11-24"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry73",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pan-conep/data/datascript-tx.edn#item[10]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pan-conep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pan-conep/data/datascript-tx.edn#item[10]",
      "associationRuleId": "conep.dissolution-threshold-art-22",
      "associationRuleTitle": "CoNEP may be dissolved only at an extraordinary meeting convened for that purpose with at least 15 days notice and at least 75% of voting members in favour (Estatutos article 22)",
      "associationRuleAssociation": "conep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "PAN",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://conep.org.pa/wp-content/uploads/2026/04/estatutos_conep_completo.pdf",
      "associationRuleUrlProvenance": ":official-conep-org-pa",
      "associationRuleSourceArticle": "22",
      "associationRuleSourceQuote": "La disolución del CoNEP podrá ser acordada ÚNICAMENTE en reunión extraordinaria convocada para tal efecto, con no menos de 15 días de anticipación",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-08-31",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleLastRevisedDate": "2021-11-24"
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
            "conep.founding-1964-07-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Consejo Nacional de la Empresa Privada (CoNEP) founded in Panama City on 3 July 1964; a non-profit, non-political civil association constituted under ordinal 5 of article 64 of Panama's Civil Code (CoNEP's own Estatutos, article 1)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "conep"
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
            "PAN"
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
            "https://conep.org.pa/wp-content/uploads/2026/04/estatutos_conep_completo.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-conep-org-pa"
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
            "fundado en la ciudad de Panamá, República de Panamá, el 3 de julio de 1964"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1964-07-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-08-31"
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
            "conep.estatutos-2021-11-24"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CoNEP's Estatutos currently in force were approved on 24 November 2021; they are the instrument every article-level rule in this catalog is read from (conep.org.pa's own Estatutos page)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "conep"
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
            "PAN"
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
            "https://conep.org.pa/estatutos/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-conep-org-pa"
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
            "(Aprobados el 24 de noviembre de 2021)"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2021-11-24"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-08-31"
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
            "conep.membership-eligibility-art-5"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Membership of CoNEP is open to duly constituted business and professional associations of recognised moral standing, admitted as such by the Council (Estatutos article 5)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "conep"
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
            "PAN"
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
            "https://conep.org.pa/wp-content/uploads/2026/04/estatutos_conep_completo.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-conep-org-pa"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "5"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Podrán formar parte del CoNEP, en calidad de miembro, las asociaciones empresariales y profesionales debidamente constituidas"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "association-rule"
            },
            "2021-11-24"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-08-31"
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
            "conep.member-dues-forfeiture-art-9"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "A CoNEP member three or more months in arrears on dues temporarily loses its vote; at six months it loses membership permanently, by absolute majority (Estatutos article 9)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "conep"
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
            "PAN"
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
            "https://conep.org.pa/wp-content/uploads/2026/04/estatutos_conep_completo.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-conep-org-pa"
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
            "Perderá temporalmente el derecho a voto el miembro en mora en el pago de sus cuotas, ordinarias o extraordinarias por tres o más meses"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "association-rule"
            },
            "2021-11-24"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-08-31"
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
            "conep.council-cadence-art-10"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Council meets at least every two months, and additionally whenever convened by the President or requested by four of its members (Estatutos article 10)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "conep"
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
            "PAN"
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
            "https://conep.org.pa/wp-content/uploads/2026/04/estatutos_conep_completo.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-conep-org-pa"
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
            "El Consejo se reunirá por lo menos cada dos (2) meses"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "association-rule"
            },
            "2021-11-24"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-08-31"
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
            "conep.board-composition-art-12"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Junta Directiva is seven elected directors plus the immediate past president, eight voting in total, for a one-year term running 1 January to 31 December (Estatutos article 12)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "conep"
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
            "PAN"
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
            "https://conep.org.pa/wp-content/uploads/2026/04/estatutos_conep_completo.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-conep-org-pa"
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
            "conformada por siete (7) directores más el Expresidente inmediato, para un total de ocho (directores) con voz y voto, por el período de un (1) año"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "association-rule"
            },
            "2021-11-24"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-08-31"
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
            "conep.board-cadence-art-13"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Junta Directiva meets at least once a month, and representatives of all member associations may attend in addition to its own members (Estatutos article 13)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "conep"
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
            "PAN"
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
            "https://conep.org.pa/wp-content/uploads/2026/04/estatutos_conep_completo.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-conep-org-pa"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "13"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "La Junta Directiva se reunirá por lo menos una vez al mes"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "association-rule"
            },
            "2021-11-24"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-08-31"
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
            "conep.board-quorum-art-14"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Quorum for a Junta Directiva meeting is at least five of its members (Estatutos article 14)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "conep"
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
            "PAN"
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
            "https://conep.org.pa/wp-content/uploads/2026/04/estatutos_conep_completo.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-conep-org-pa"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "14"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "El quórum necesario para la celebración de las reuniones de la Junta Directiva será al menos de cinco (5) de sus miembros"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "association-rule"
            },
            "2021-11-24"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-08-31"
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
            "conep.president-partisan-ban-art-17"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "While in office the CoNEP president may not take an active part in partisan politics, on pain of immediate suspension, and may not simultaneously preside over any other trade body or business council (Estatutos article 17)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "conep"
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
            "PAN"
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
            "https://conep.org.pa/wp-content/uploads/2026/04/estatutos_conep_completo.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-conep-org-pa"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "17"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "El (la) presidente(a) mientras ejerza el cargo, no podrá participar activamente en política partidista"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "association-rule"
            },
            "2021-11-24"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-08-31"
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
            "conep.statute-reform-threshold-art-21"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Estatutos may be reformed in whole or in part by at least 66% of the voting members present at an extraordinary assembly convened for that purpose with quorum (Estatutos article 21)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "conep"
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
            "PAN"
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
            "https://conep.org.pa/wp-content/uploads/2026/04/estatutos_conep_completo.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-conep-org-pa"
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
            "Los Estatutos podrán ser reformados total o parcialmente, mediante el voto a favor de al menos 66% de los miembros presentes"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "association-rule"
            },
            "2021-11-24"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-08-31"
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
            "conep.dissolution-threshold-art-22"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CoNEP may be dissolved only at an extraordinary meeting convened for that purpose with at least 15 days notice and at least 75% of voting members in favour (Estatutos article 22)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "conep"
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
            "PAN"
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
            "https://conep.org.pa/wp-content/uploads/2026/04/estatutos_conep_completo.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-conep-org-pa"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "22"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "La disolución del CoNEP podrá ser acordada ÚNICAMENTE en reunión extraordinaria convocada para tal efecto, con no menos de 15 días de anticipación"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "association-rule"
            },
            "2021-11-24"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-08-31"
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
