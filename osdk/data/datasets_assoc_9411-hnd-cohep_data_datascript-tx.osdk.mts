// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn",
  "sourceSha256": "67792733f93ddb00f1e4bf7ed8b0b8cce0ac2addb952faa5204063f52873d053",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "DataDatascriptTxEntry63"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":association-rule/association",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "association",
    "osdkProperty": "associationRuleAssociation",
    "occurrences": 14
  },
  {
    "ednKey": ":association-rule/country",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "country",
    "osdkProperty": "associationRuleCountry",
    "occurrences": 14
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
    "occurrences": 14
  },
  {
    "ednKey": ":association-rule/isic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "isic",
    "osdkProperty": "associationRuleIsic",
    "occurrences": 14
  },
  {
    "ednKey": ":association-rule/kind",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "kind",
    "osdkProperty": "associationRuleKind",
    "occurrences": 14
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
    "occurrences": 14
  },
  {
    "ednKey": ":association-rule/title",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "title",
    "osdkProperty": "associationRuleTitle",
    "occurrences": 14
  },
  {
    "ednKey": ":association-rule/topic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "topic",
    "osdkProperty": "associationRuleTopic",
    "occurrences": 14
  },
  {
    "ednKey": ":association-rule/url",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url",
    "osdkProperty": "associationRuleUrl",
    "occurrences": 14
  },
  {
    "ednKey": ":association-rule/url-provenance",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url-provenance",
    "osdkProperty": "associationRuleUrlProvenance",
    "occurrences": 14
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "DataDatascriptTxEntry63",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn#item[0]",
      "associationRuleId": "cohep.founding-1967",
      "associationRuleTitle": "COHEP describes itself as founded in 1967 (its own Acerca page)",
      "associationRuleAssociation": "cohep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "HND",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.cohep.org/quienes-somos/acerca/",
      "associationRuleUrlProvenance": ":official-cohep-org",
      "associationRuleEstablishedDate": "1967",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry63",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn#item[1]",
      "associationRuleId": "cohep.san-pedro-sula-office-2025-07-24",
      "associationRuleTitle": "COHEP opened a regional office in San Pedro Sula on 24 July 2025",
      "associationRuleAssociation": "cohep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "HND",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://es.wikipedia.org/wiki/Consejo_Hondure%C3%B1o_de_la_Empresa_Privada",
      "associationRuleUrlProvenance": ":wikipedia-corroborated",
      "associationRuleEstablishedDate": "2025-07-24",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry63",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn#item[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn#item[2]",
      "associationRuleId": "cohep.codigo-etica-transparencia-integridad",
      "associationRuleTitle": "Codigo de Etica, Transparencia e Integridad — COHEP's anti-corruption good-practice framework for member organisations",
      "associationRuleAssociation": "cohep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "HND",
      "associationRuleKind": ":code-of-ethics",
      "associationRuleUrl": "https://www.cohep.org/codigo-etica/",
      "associationRuleUrlProvenance": ":official-cohep-org",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":ethics\",\":governance\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry63",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn#item[3]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn#item[3]",
      "associationRuleId": "cohep.codigo-etica-pdf-es",
      "associationRuleTitle": "Codigo de Etica (Spanish), the instrument itself as published by COHEP — 20-page PDF",
      "associationRuleAssociation": "cohep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "HND",
      "associationRuleKind": ":code-of-ethics",
      "associationRuleUrl": "https://www.cohep.org/descargar/148/link-directo/11750/codigo-etica-esp-cohep.pdf",
      "associationRuleUrlProvenance": ":official-cohep-org",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":ethics\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry63",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn#item[4]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn#item[4]",
      "associationRuleId": "cohep.codigo-etica-pdf-en",
      "associationRuleTitle": "Code of Ethics (English), COHEP's own translation of the same instrument — 20-page PDF",
      "associationRuleAssociation": "cohep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "HND",
      "associationRuleKind": ":code-of-ethics",
      "associationRuleUrl": "https://www.cohep.org/descargar/148/link-directo/11752/codigo-etica-eng-cohep.pdf",
      "associationRuleUrlProvenance": ":official-cohep-org",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":ethics\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry63",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn#item[5]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn#item[5]",
      "associationRuleId": "cohep.estatutos-art-1-resolution-99",
      "associationRuleTitle": "Statutes art. 1: COHEP recognised as a legal person by Executive Resolution 99, dated 5 May 1967 on the statutes page",
      "associationRuleAssociation": "cohep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "HND",
      "associationRuleKind": ":statute",
      "associationRuleUrl": "https://www.cohep.org/quienes-somos/estatutos/",
      "associationRuleUrlProvenance": ":official-cohep-org",
      "associationRuleEstablishedDate": "1967-05-05",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry63",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn#item[6]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn#item[6]",
      "associationRuleId": "cohep.afiliacion-resolution-99-conflicting-date",
      "associationRuleTitle": "The membership page dates the same Executive Resolution 99 to 8 May 1967 — COHEP's own site gives two days for one resolution",
      "associationRuleAssociation": "cohep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "HND",
      "associationRuleKind": ":statute",
      "associationRuleUrl": "https://www.cohep.org/nuestros-miembros/como-afiliarse/",
      "associationRuleUrlProvenance": ":official-cohep-org-conflicting",
      "associationRuleEstablishedDate": "1967-05-08",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry63",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn#item[7]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn#item[7]",
      "associationRuleId": "cohep.estatutos-art-1-ilo-convention-87",
      "associationRuleTitle": "Statutes art. 1: COHEP is constituted under ILO Convention 87 and is independent of government, workers' organisations and political parties",
      "associationRuleAssociation": "cohep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "HND",
      "associationRuleKind": ":statute",
      "associationRuleUrl": "https://www.cohep.org/quienes-somos/estatutos/",
      "associationRuleUrlProvenance": ":official-cohep-org",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\",\":labor\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry63",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn#item[8]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn#item[8]",
      "associationRuleId": "cohep.estatutos-reforma-2017",
      "associationRuleTitle": "Statutes in force are the reform issued at Tegucigalpa on 19 October 2017 (file PJ-13092017-600), abrogating the statutes approved by Resolution 80-2013",
      "associationRuleAssociation": "cohep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "HND",
      "associationRuleKind": ":statute",
      "associationRuleUrl": "https://www.cohep.org/quienes-somos/estatutos/",
      "associationRuleUrlProvenance": ":official-cohep-org",
      "associationRuleEstablishedDate": "1967-05-05",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleLastRevisedDate": "2017-10-19"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry63",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn#item[9]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn#item[9]",
      "associationRuleId": "cohep.estatutos-art-12-member-obligations",
      "associationRuleTitle": "Statutes art. 12: members must comply with the Statutes, the Code of Ethics, the regulations and the resolutions of the Assembly and the Board, and pay their dues",
      "associationRuleAssociation": "cohep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "HND",
      "associationRuleKind": ":membership-rule",
      "associationRuleUrl": "https://www.cohep.org/quienes-somos/estatutos/",
      "associationRuleUrlProvenance": ":official-cohep-org",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":membership\",\":ethics\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry63",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn#item[10]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn#item[10]",
      "associationRuleId": "cohep.estatutos-art-49-regimen-sancionador",
      "associationRuleTitle": "Statutes art. 49: the Board may sanction members and officers for breaches of the Statutes, Code of Ethics and regulations — written reprimand, temporary suspension, definitive suspension",
      "associationRuleAssociation": "cohep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "HND",
      "associationRuleKind": ":sanctions-regime",
      "associationRuleUrl": "https://www.cohep.org/quienes-somos/estatutos/",
      "associationRuleUrlProvenance": ":official-cohep-org",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":enforcement\",\":ethics\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry63",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn#item[11]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn#item[11]",
      "associationRuleId": "cohep.estatutos-art-51-board-issued-instruments",
      "associationRuleTitle": "Statutes art. 51: the Board issues six instruments, among them the Code of Ethics and the regulation on admission, re-admission, suspension and withdrawal of members",
      "associationRuleAssociation": "cohep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "HND",
      "associationRuleKind": ":statute",
      "associationRuleUrl": "https://www.cohep.org/quienes-somos/estatutos/",
      "associationRuleUrlProvenance": ":official-cohep-org",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\",\":ethics\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry63",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn#item[12]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn#item[12]",
      "associationRuleId": "cohep.estatutos-art-26-27-junta-directiva",
      "associationRuleTitle": "Statutes arts. 26-27: an eighteen-seat Board, two-year terms renewable once, half the seats renewed each year, and no more than one representative of any single member",
      "associationRuleAssociation": "cohep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "HND",
      "associationRuleKind": ":statute",
      "associationRuleUrl": "https://www.cohep.org/quienes-somos/estatutos/",
      "associationRuleUrlProvenance": ":official-cohep-org",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry63",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn#item[13]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-hnd-cohep/data/datascript-tx.edn#item[13]",
      "associationRuleId": "cohep.afiliacion-requisitos",
      "associationRuleTitle": "Seven documents are required to apply for COHEP membership, including proof of registration with the civil-association registry URSAC",
      "associationRuleAssociation": "cohep",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "HND",
      "associationRuleKind": ":membership-rule",
      "associationRuleUrl": "https://www.cohep.org/nuestros-miembros/como-afiliarse/",
      "associationRuleUrlProvenance": ":official-cohep-org",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":membership\"]",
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
            "cohep.founding-1967"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "COHEP describes itself as founded in 1967 (its own Acerca page)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cohep"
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
            "HND"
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
            "https://www.cohep.org/quienes-somos/acerca/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cohep-org"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1967"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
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
            "cohep.san-pedro-sula-office-2025-07-24"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "COHEP opened a regional office in San Pedro Sula on 24 July 2025"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cohep"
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
            "HND"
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
            "https://es.wikipedia.org/wiki/Consejo_Hondure%C3%B1o_de_la_Empresa_Privada"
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
            "2025-07-24"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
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
            "cohep.codigo-etica-transparencia-integridad"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Codigo de Etica, Transparencia e Integridad — COHEP's anti-corruption good-practice framework for member organisations"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cohep"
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
            "HND"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "code-of-ethics"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.cohep.org/codigo-etica/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cohep-org"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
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
            "cohep.codigo-etica-pdf-es"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Codigo de Etica (Spanish), the instrument itself as published by COHEP — 20-page PDF"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cohep"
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
            "HND"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "code-of-ethics"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.cohep.org/descargar/148/link-directo/11750/codigo-etica-esp-cohep.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cohep-org"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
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
            "cohep.codigo-etica-pdf-en"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Code of Ethics (English), COHEP's own translation of the same instrument — 20-page PDF"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cohep"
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
            "HND"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "code-of-ethics"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.cohep.org/descargar/148/link-directo/11752/codigo-etica-eng-cohep.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cohep-org"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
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
            "cohep.estatutos-art-1-resolution-99"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statutes art. 1: COHEP recognised as a legal person by Executive Resolution 99, dated 5 May 1967 on the statutes page"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cohep"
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
            "HND"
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
            "https://www.cohep.org/quienes-somos/estatutos/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cohep-org"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1967-05-05"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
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
            "cohep.afiliacion-resolution-99-conflicting-date"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The membership page dates the same Executive Resolution 99 to 8 May 1967 — COHEP's own site gives two days for one resolution"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cohep"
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
            "HND"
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
            "https://www.cohep.org/nuestros-miembros/como-afiliarse/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cohep-org-conflicting"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1967-05-08"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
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
            "cohep.estatutos-art-1-ilo-convention-87"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statutes art. 1: COHEP is constituted under ILO Convention 87 and is independent of government, workers' organisations and political parties"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cohep"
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
            "HND"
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
            "https://www.cohep.org/quienes-somos/estatutos/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cohep-org"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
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
            "cohep.estatutos-reforma-2017"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statutes in force are the reform issued at Tegucigalpa on 19 October 2017 (file PJ-13092017-600), abrogating the statutes approved by Resolution 80-2013"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cohep"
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
            "HND"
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
            "https://www.cohep.org/quienes-somos/estatutos/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cohep-org"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1967-05-05"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "association-rule"
            },
            "2017-10-19"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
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
            "cohep.estatutos-art-12-member-obligations"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statutes art. 12: members must comply with the Statutes, the Code of Ethics, the regulations and the resolutions of the Assembly and the Board, and pay their dues"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cohep"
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
            "HND"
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
            "https://www.cohep.org/quienes-somos/estatutos/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cohep-org"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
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
            "cohep.estatutos-art-49-regimen-sancionador"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statutes art. 49: the Board may sanction members and officers for breaches of the Statutes, Code of Ethics and regulations — written reprimand, temporary suspension, definitive suspension"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cohep"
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
            "HND"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "sanctions-regime"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.cohep.org/quienes-somos/estatutos/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cohep-org"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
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
                  "name": "enforcement"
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
            "cohep.estatutos-art-51-board-issued-instruments"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statutes art. 51: the Board issues six instruments, among them the Code of Ethics and the regulation on admission, re-admission, suspension and withdrawal of members"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cohep"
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
            "HND"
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
            "https://www.cohep.org/quienes-somos/estatutos/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cohep-org"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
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
            "cohep.estatutos-art-26-27-junta-directiva"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statutes arts. 26-27: an eighteen-seat Board, two-year terms renewable once, half the seats renewed each year, and no more than one representative of any single member"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cohep"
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
            "HND"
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
            "https://www.cohep.org/quienes-somos/estatutos/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cohep-org"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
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
            "cohep.afiliacion-requisitos"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Seven documents are required to apply for COHEP membership, including proof of registration with the civil-association registry URSAC"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "cohep"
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
            "HND"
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
            "https://www.cohep.org/nuestros-miembros/como-afiliarse/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-cohep-org"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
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
      }
    ]
  }
] as const;
