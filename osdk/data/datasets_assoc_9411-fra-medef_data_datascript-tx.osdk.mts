// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-fra-medef/data/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-fra-medef/data/datascript-tx.edn",
  "sourceSha256": "3cb6be407955f34b267701a8c2ed79ba475d36214b5f38576a94697efcab7e40",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "DataDatascriptTxEntry60"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":association-rule/association",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "association",
    "osdkProperty": "associationRuleAssociation",
    "occurrences": 13
  },
  {
    "ednKey": ":association-rule/country",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "country",
    "osdkProperty": "associationRuleCountry",
    "occurrences": 13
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
    "occurrences": 13
  },
  {
    "ednKey": ":association-rule/isic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "isic",
    "osdkProperty": "associationRuleIsic",
    "occurrences": 13
  },
  {
    "ednKey": ":association-rule/kind",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "kind",
    "osdkProperty": "associationRuleKind",
    "occurrences": 13
  },
  {
    "ednKey": ":association-rule/last-revised-date",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "last-revised-date",
    "osdkProperty": "associationRuleLastRevisedDate",
    "occurrences": 7
  },
  {
    "ednKey": ":association-rule/retrieved-at",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "retrieved-at",
    "osdkProperty": "associationRuleRetrievedAt",
    "occurrences": 13
  },
  {
    "ednKey": ":association-rule/title",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "title",
    "osdkProperty": "associationRuleTitle",
    "occurrences": 13
  },
  {
    "ednKey": ":association-rule/topic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "topic",
    "osdkProperty": "associationRuleTopic",
    "occurrences": 13
  },
  {
    "ednKey": ":association-rule/url",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url",
    "osdkProperty": "associationRuleUrl",
    "occurrences": 13
  },
  {
    "ednKey": ":association-rule/url-provenance",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url-provenance",
    "osdkProperty": "associationRuleUrlProvenance",
    "occurrences": 13
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "DataDatascriptTxEntry60",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/data/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/data/datascript-tx.edn#item[0]",
      "associationRuleId": "medef.cnpf-founding-1945-12-21",
      "associationRuleTitle": "CNPF (Conseil National du Patronat Français, MEDEF's direct predecessor)'s constituent assembly took place on 21 December 1945",
      "associationRuleAssociation": "medef",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "FRA",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://fr.wikipedia.org/wiki/Conseil_national_du_patronat_fran%C3%A7ais",
      "associationRuleUrlProvenance": ":wikipedia-corroborated",
      "associationRuleEstablishedDate": "1945-12-21",
      "associationRuleRetrievedAt": "2026-07-18",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry60",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/data/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/data/datascript-tx.edn#item[1]",
      "associationRuleId": "medef.renamed-1998-10-27",
      "associationRuleTitle": "MEDEF (Mouvement des entreprises de France) was inaugurated in Strasbourg on 27 October 1998, succeeding CNPF",
      "associationRuleAssociation": "medef",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "FRA",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://fr.wikipedia.org/wiki/Mouvement_des_entreprises_de_France",
      "associationRuleUrlProvenance": ":wikipedia-corroborated",
      "associationRuleEstablishedDate": "1998-10-27",
      "associationRuleRetrievedAt": "2026-07-18",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry60",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/data/datascript-tx.edn#item[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/data/datascript-tx.edn#item[2]",
      "associationRuleId": "medef.statuts-art1-association-loi-1901",
      "associationRuleTitle": "Statuts art. 1 (Dénomination et objet): sous la dénomination de Mouvement des Entreprises de France (MEDEF), une association de la loi de 1901 est constituée, sous forme de confédération, entre les organisations professionnelles et territoriales d'entreprises, qui adhèrent aux présents statuts",
      "associationRuleAssociation": "medef",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "FRA",
      "associationRuleKind": ":constitutive-instrument",
      "associationRuleUrl": "https://www.medef.com/uploads/media/default/0019/99/14271-statuts-medef-11-2021.pdf",
      "associationRuleUrlProvenance": ":official-medef-com",
      "associationRuleEstablishedDate": "1998-10-27",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\",\":corporate-form\"]",
      "associationRuleLastRevisedDate": "2019-07-02"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry60",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/data/datascript-tx.edn#item[3]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/data/datascript-tx.edn#item[3]",
      "associationRuleId": "medef.statuts-art4-siege-paris",
      "associationRuleTitle": "Statuts art. 4 (Siège social): le Mouvement des entreprises de France a son siège au 55 avenue Bosquet, 75007 Paris; il peut être transféré en tout autre endroit par décision du conseil exécutif",
      "associationRuleAssociation": "medef",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "FRA",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.medef.com/uploads/media/default/0019/99/14271-statuts-medef-11-2021.pdf",
      "associationRuleUrlProvenance": ":official-medef-com",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleLastRevisedDate": "2019-07-02"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry60",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/data/datascript-tx.edn#item[4]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/data/datascript-tx.edn#item[4]",
      "associationRuleId": "medef.statuts-art5-duree-illimitee",
      "associationRuleTitle": "Statuts art. 5 (Durée): la durée du Mouvement des entreprises de France n'est pas limitée",
      "associationRuleAssociation": "medef",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "FRA",
      "associationRuleKind": ":constitutive-instrument",
      "associationRuleUrl": "https://www.medef.com/uploads/media/default/0019/99/14271-statuts-medef-11-2021.pdf",
      "associationRuleUrlProvenance": ":official-medef-com",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\",\":corporate-form\"]",
      "associationRuleLastRevisedDate": "2019-07-02"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry60",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/data/datascript-tx.edn#item[5]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/data/datascript-tx.edn#item[5]",
      "associationRuleId": "medef.statuts-art6-composition",
      "associationRuleTitle": "Statuts art. 6 (Composition): MEDEF est constitué d'organisations professionnelles nationales et d'organisations territoriales (régionales, départementales et locales), qui en sont les membres actifs; des membres associés siègent à l'assemblée générale avec voix consultative et à l'assemblée électorale avec voix délibérative",
      "associationRuleAssociation": "medef",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "FRA",
      "associationRuleKind": ":membership-rule",
      "associationRuleUrl": "https://www.medef.com/uploads/media/default/0019/99/14271-statuts-medef-11-2021.pdf",
      "associationRuleUrlProvenance": ":official-medef-com",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":membership\"]",
      "associationRuleLastRevisedDate": "2019-07-02"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry60",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/data/datascript-tx.edn#item[6]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/data/datascript-tx.edn#item[6]",
      "associationRuleId": "medef.statuts-art31-cotisations",
      "associationRuleTitle": "Statuts art. 31 (Budget - Cotisations): les ressources se composent des cotisations de ses membres, de l'intérêt des fonds placés et de toutes autres ressources autorisées par la loi; les taux de cotisation sont votés en même temps et dans les mêmes conditions que le budget",
      "associationRuleAssociation": "medef",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "FRA",
      "associationRuleKind": ":membership-rule",
      "associationRuleUrl": "https://www.medef.com/uploads/media/default/0019/99/14271-statuts-medef-11-2021.pdf",
      "associationRuleUrlProvenance": ":official-medef-com",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":membership\",\":finance\"]",
      "associationRuleLastRevisedDate": "2019-07-02"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry60",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/data/datascript-tx.edn#item[7]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/data/datascript-tx.edn#item[7]",
      "associationRuleId": "medef.ct-l2151-1-criteres-representativite",
      "associationRuleTitle": "Code du travail art. L2151-1: la représentativité des organisations professionnelles d'employeurs est déterminée d'après les critères cumulatifs suivants: 1° le respect des valeurs républicaines; 2° l'indépendance; 3° la transparence financière; 4° une ancienneté minimale de deux ans; puis l'influence et l'audience",
      "associationRuleAssociation": "medef",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "FRA",
      "associationRuleKind": ":statute",
      "associationRuleUrl": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000033023411",
      "associationRuleUrlProvenance": ":official-legifrance",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\",\":statute\"]",
      "associationRuleLastRevisedDate": "2016-08-08"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry60",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/data/datascript-tx.edn#item[8]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/data/datascript-tx.edn#item[8]",
      "associationRuleId": "medef.ct-l2152-1-branche",
      "associationRuleTitle": "Code du travail art. L2152-1: dans les branches professionnelles, sont représentatives les organisations professionnelles d'employeurs qui satisfont aux critères de l'article L. 2151-1, disposent d'une implantation territoriale équilibrée au sein de la branche et dont les entreprises adhérentes représentent au moins 8 % des entreprises adhérant aux organisations candidates",
      "associationRuleAssociation": "medef",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "FRA",
      "associationRuleKind": ":statute",
      "associationRuleUrl": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000029946324/2014-12-22",
      "associationRuleUrlProvenance": ":official-legifrance",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":statute\"]",
      "associationRuleLastRevisedDate": "2014-12-20"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry60",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/data/datascript-tx.edn#item[9]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/data/datascript-tx.edn#item[9]",
      "associationRuleId": "medef.ct-l2152-4-national-interprofessionnel",
      "associationRuleTitle": "Code du travail art. L2152-4: sont représentatives au niveau national et interprofessionnel les organisations professionnelles d'employeurs qui satisfont aux critères des 1° à 5° de l'article L. 2151-1, dont les organisations adhérentes sont représentatives à la fois dans des branches de l'industrie, de la construction, du commerce et des services, et dont les entreprises et organisations adhérentes représentent au moins 8 % de l'ensemble ou au moins 8 % des salariés",
      "associationRuleAssociation": "medef",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "FRA",
      "associationRuleKind": ":statute",
      "associationRuleUrl": "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006072050/LEGISCTA000028689659/",
      "associationRuleUrlProvenance": ":official-legifrance",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\",\":statute\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry60",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/data/datascript-tx.edn#item[10]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/data/datascript-tx.edn#item[10]",
      "associationRuleId": "medef.loi-2014-288-democratie-sociale",
      "associationRuleTitle": "LOI n° 2014-288 du 5 mars 2014 relative à la formation professionnelle, à l'emploi et à la démocratie sociale (NOR ETSX1400015L): son Titre II (Démocratie sociale) porte la représentativité patronale, la représentativité syndicale et le financement des organisations professionnelles d'employeurs et syndicales",
      "associationRuleAssociation": "medef",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "FRA",
      "associationRuleKind": ":statute",
      "associationRuleUrl": "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000028683576",
      "associationRuleUrlProvenance": ":official-legifrance",
      "associationRuleEstablishedDate": "2014-03-05",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\",\":statute\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry60",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/data/datascript-tx.edn#item[11]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/data/datascript-tx.edn#item[11]",
      "associationRuleId": "medef.arrete-2025-07-08-representativite",
      "associationRuleTitle": "Arrêté du 8 juillet 2025 (NOR TSST2509392A, JORF du 9 juillet 2025 n° 0158) art. 1: sont reconnues représentatives au niveau national et interprofessionnel le Mouvement des entreprises de France (MEDEF), la Confédération des petites et moyennes entreprises (CPME) et l'Union des entreprises de proximité (U2P); art. 2 fixe la pondération du MEDEF à 63,42 %",
      "associationRuleAssociation": "medef",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "FRA",
      "associationRuleKind": ":statute",
      "associationRuleUrl": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000051862327",
      "associationRuleUrlProvenance": ":official-legifrance",
      "associationRuleEstablishedDate": "2025-07-08",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\",\":statute\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry60",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/data/datascript-tx.edn#item[12]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/data/datascript-tx.edn#item[12]",
      "associationRuleId": "medef.arrete-2024-02-09-representativite",
      "associationRuleTitle": "Arrêté du 9 février 2024 (NOR TSST2401325A, JORF du 16 février 2024 n° 0039) art. 1: mêmes trois organisations reconnues représentatives au niveau national et interprofessionnel, pondération du MEDEF alors fixée à 69,21 % — remplacé par l'arrêté du 8 juillet 2025",
      "associationRuleAssociation": "medef",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "FRA",
      "associationRuleKind": ":statute",
      "associationRuleUrl": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049151004",
      "associationRuleUrlProvenance": ":official-legifrance",
      "associationRuleEstablishedDate": "2024-02-09",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\",\":statute\"]",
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
            "medef.cnpf-founding-1945-12-21"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "CNPF (Conseil National du Patronat Français, MEDEF's direct predecessor)'s constituent assembly took place on 21 December 1945"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "medef"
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
            "FRA"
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
            "https://fr.wikipedia.org/wiki/Conseil_national_du_patronat_fran%C3%A7ais"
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
            "1945-12-21"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-07-18"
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
            "medef.renamed-1998-10-27"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "MEDEF (Mouvement des entreprises de France) was inaugurated in Strasbourg on 27 October 1998, succeeding CNPF"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "medef"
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
            "FRA"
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
            "https://fr.wikipedia.org/wiki/Mouvement_des_entreprises_de_France"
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
            "1998-10-27"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-07-18"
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
            "medef.statuts-art1-association-loi-1901"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statuts art. 1 (Dénomination et objet): sous la dénomination de Mouvement des Entreprises de France (MEDEF), une association de la loi de 1901 est constituée, sous forme de confédération, entre les organisations professionnelles et territoriales d'entreprises, qui adhèrent aux présents statuts"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "medef"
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
            "FRA"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "constitutive-instrument"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.medef.com/uploads/media/default/0019/99/14271-statuts-medef-11-2021.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-medef-com"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1998-10-27"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "association-rule"
            },
            "2019-07-02"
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
            "medef.statuts-art4-siege-paris"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statuts art. 4 (Siège social): le Mouvement des entreprises de France a son siège au 55 avenue Bosquet, 75007 Paris; il peut être transféré en tout autre endroit par décision du conseil exécutif"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "medef"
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
            "FRA"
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
            "https://www.medef.com/uploads/media/default/0019/99/14271-statuts-medef-11-2021.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-medef-com"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "association-rule"
            },
            "2019-07-02"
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
            "medef.statuts-art5-duree-illimitee"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statuts art. 5 (Durée): la durée du Mouvement des entreprises de France n'est pas limitée"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "medef"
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
            "FRA"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "constitutive-instrument"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.medef.com/uploads/media/default/0019/99/14271-statuts-medef-11-2021.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-medef-com"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "association-rule"
            },
            "2019-07-02"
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
            "medef.statuts-art6-composition"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statuts art. 6 (Composition): MEDEF est constitué d'organisations professionnelles nationales et d'organisations territoriales (régionales, départementales et locales), qui en sont les membres actifs; des membres associés siègent à l'assemblée générale avec voix consultative et à l'assemblée électorale avec voix délibérative"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "medef"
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
            "FRA"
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
            "https://www.medef.com/uploads/media/default/0019/99/14271-statuts-medef-11-2021.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-medef-com"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "association-rule"
            },
            "2019-07-02"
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
            "medef.statuts-art31-cotisations"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statuts art. 31 (Budget - Cotisations): les ressources se composent des cotisations de ses membres, de l'intérêt des fonds placés et de toutes autres ressources autorisées par la loi; les taux de cotisation sont votés en même temps et dans les mêmes conditions que le budget"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "medef"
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
            "FRA"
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
            "https://www.medef.com/uploads/media/default/0019/99/14271-statuts-medef-11-2021.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-medef-com"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "association-rule"
            },
            "2019-07-02"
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
            "medef.ct-l2151-1-criteres-representativite"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Code du travail art. L2151-1: la représentativité des organisations professionnelles d'employeurs est déterminée d'après les critères cumulatifs suivants: 1° le respect des valeurs républicaines; 2° l'indépendance; 3° la transparence financière; 4° une ancienneté minimale de deux ans; puis l'influence et l'audience"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "medef"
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
            "FRA"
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
            "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000033023411"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-legifrance"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "association-rule"
            },
            "2016-08-08"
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
            "medef.ct-l2152-1-branche"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Code du travail art. L2152-1: dans les branches professionnelles, sont représentatives les organisations professionnelles d'employeurs qui satisfont aux critères de l'article L. 2151-1, disposent d'une implantation territoriale équilibrée au sein de la branche et dont les entreprises adhérentes représentent au moins 8 % des entreprises adhérant aux organisations candidates"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "medef"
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
            "FRA"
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
            "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000029946324/2014-12-22"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-legifrance"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "association-rule"
            },
            "2014-12-20"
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
            "medef.ct-l2152-4-national-interprofessionnel"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Code du travail art. L2152-4: sont représentatives au niveau national et interprofessionnel les organisations professionnelles d'employeurs qui satisfont aux critères des 1° à 5° de l'article L. 2151-1, dont les organisations adhérentes sont représentatives à la fois dans des branches de l'industrie, de la construction, du commerce et des services, et dont les entreprises et organisations adhérentes représentent au moins 8 % de l'ensemble ou au moins 8 % des salariés"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "medef"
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
            "FRA"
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
            "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006072050/LEGISCTA000028689659/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-legifrance"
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
            "medef.loi-2014-288-democratie-sociale"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "LOI n° 2014-288 du 5 mars 2014 relative à la formation professionnelle, à l'emploi et à la démocratie sociale (NOR ETSX1400015L): son Titre II (Démocratie sociale) porte la représentativité patronale, la représentativité syndicale et le financement des organisations professionnelles d'employeurs et syndicales"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "medef"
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
            "FRA"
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
            "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000028683576"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-legifrance"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2014-03-05"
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
            "medef.arrete-2025-07-08-representativite"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Arrêté du 8 juillet 2025 (NOR TSST2509392A, JORF du 9 juillet 2025 n° 0158) art. 1: sont reconnues représentatives au niveau national et interprofessionnel le Mouvement des entreprises de France (MEDEF), la Confédération des petites et moyennes entreprises (CPME) et l'Union des entreprises de proximité (U2P); art. 2 fixe la pondération du MEDEF à 63,42 %"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "medef"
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
            "FRA"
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
            "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000051862327"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-legifrance"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2025-07-08"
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
            "medef.arrete-2024-02-09-representativite"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Arrêté du 9 février 2024 (NOR TSST2401325A, JORF du 16 février 2024 n° 0039) art. 1: mêmes trois organisations reconnues représentatives au niveau national et interprofessionnel, pondération du MEDEF alors fixée à 69,21 % — remplacé par l'arrêté du 8 juillet 2025"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "medef"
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
            "FRA"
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
            "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049151004"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-legifrance"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2024-02-09"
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
                  "name": "statute"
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
