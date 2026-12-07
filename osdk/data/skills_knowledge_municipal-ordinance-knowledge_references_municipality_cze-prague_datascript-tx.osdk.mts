// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/cze-prague/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/cze-prague/datascript-tx.edn",
  "sourceSha256": "00cdef8a2fb6b72f251fadde7f21c45f0dd99c20bbe4cc3a322b3075addd51ae",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "CzePragueDatascriptTxEntry"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":ordinance/citation-control",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "citation-control",
    "osdkProperty": "ordinanceCitationControl",
    "occurrences": 10
  },
  {
    "ednKey": ":ordinance/citation-probe",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "citation-probe",
    "osdkProperty": "ordinanceCitationProbe",
    "occurrences": 10
  },
  {
    "ednKey": ":ordinance/country",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "country",
    "osdkProperty": "ordinanceCountry",
    "occurrences": 10
  },
  {
    "ednKey": ":ordinance/effective-date",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "effective-date",
    "osdkProperty": "ordinanceEffectiveDate",
    "occurrences": 9
  },
  {
    "ednKey": ":ordinance/enacted-date",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "enacted-date",
    "osdkProperty": "ordinanceEnactedDate",
    "occurrences": 10
  },
  {
    "ednKey": ":ordinance/id",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "id",
    "osdkProperty": "ordinanceId",
    "occurrences": 10
  },
  {
    "ednKey": ":ordinance/kind",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "kind",
    "osdkProperty": "ordinanceKind",
    "occurrences": 10
  },
  {
    "ednKey": ":ordinance/municipality",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "municipality",
    "osdkProperty": "ordinanceMunicipality",
    "occurrences": 10
  },
  {
    "ednKey": ":ordinance/number",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "number",
    "osdkProperty": "ordinanceNumber",
    "occurrences": 10
  },
  {
    "ednKey": ":ordinance/prior-citation",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "prior-citation",
    "osdkProperty": "ordinancePriorCitation",
    "occurrences": 1
  },
  {
    "ednKey": ":ordinance/published-date",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "published-date",
    "osdkProperty": "ordinancePublishedDate",
    "occurrences": 8
  },
  {
    "ednKey": ":ordinance/retrieved-at",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "retrieved-at",
    "osdkProperty": "ordinanceRetrievedAt",
    "occurrences": 10
  },
  {
    "ednKey": ":ordinance/status",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "status",
    "osdkProperty": "ordinanceStatus",
    "occurrences": 10
  },
  {
    "ednKey": ":ordinance/title",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "title",
    "osdkProperty": "ordinanceTitle",
    "occurrences": 10
  },
  {
    "ednKey": ":ordinance/topic",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "topic",
    "osdkProperty": "ordinanceTopic",
    "occurrences": 10
  },
  {
    "ednKey": ":ordinance/url",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "url",
    "osdkProperty": "ordinanceUrl",
    "occurrences": 10
  },
  {
    "ednKey": ":ordinance/url-provenance",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "url-provenance",
    "osdkProperty": "ordinanceUrlProvenance",
    "occurrences": 10
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "CzePragueDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/cze-prague/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/cze-prague/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/cze-prague/datascript-tx.edn#item[0]",
      "ordinanceCitationControl": "https://www.psp.cz/sqw/sbirka.sqw?cz=999131&r=2000",
      "ordinanceCitationProbe": "[\"131/2000\",\"hlavním městě Praze\"]",
      "ordinanceCountry": "CZE",
      "ordinanceEffectiveDate": "2000-11-12",
      "ordinanceEnactedDate": "2000-04-13",
      "ordinanceId": "prague.act-131-2000-on-the-capital-city-of-prague",
      "ordinanceKind": ":local-act",
      "ordinanceMunicipality": "prague",
      "ordinanceNumber": "131/2000 Sb.",
      "ordinancePriorCitation": "https://praha.eu/documents/d/praha/Zakon_o_hl_meste_Praze_1828311",
      "ordinancePublishedDate": "2000-05-17",
      "ordinanceRetrievedAt": "2026-09-10",
      "ordinanceStatus": ":in-force",
      "ordinanceTitle": "Zákon č. 131/2000 Sb., o hlavním městě Praze (Act on the Capital City of Prague)",
      "ordinanceTopic": "[\":governance\"]",
      "ordinanceUrl": "https://www.psp.cz/sqw/sbirka.sqw?cz=131&r=2000",
      "ordinanceUrlProvenance": ":official-psp-cz"
    }
  },
  {
    "objectApiName": "CzePragueDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/cze-prague/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/cze-prague/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/cze-prague/datascript-tx.edn#item[1]",
      "ordinanceCitationControl": "https://sbirkapp.gov.cz/detail/SPPJEZKYPH7KEKIG",
      "ordinanceCitationProbe": "[\"55/2000\",\"HLAVNÍ MĚSTO PRAHA\"]",
      "ordinanceCountry": "CZE",
      "ordinanceEffectiveDate": "2001-07-01",
      "ordinanceEnactedDate": "2000-12-21",
      "ordinanceId": "prague.ozv-55-2000-statut-hlavniho-mesta-prahy",
      "ordinanceKind": ":ordinance",
      "ordinanceMunicipality": "prague",
      "ordinanceNumber": "55/2000 Sb. hl. m. Prahy",
      "ordinancePriorCitation": "",
      "ordinancePublishedDate": "",
      "ordinanceRetrievedAt": "2026-09-10",
      "ordinanceStatus": ":in-force",
      "ordinanceTitle": "Obecně závazná vyhláška, kterou se vydává Statut hlavního města Prahy",
      "ordinanceTopic": "[\":governance\"]",
      "ordinanceUrl": "https://sbirkapp.gov.cz/detail/SPPQQ5YBNZFS4C5E",
      "ordinanceUrlProvenance": ":official-sbirkapp-gov-cz"
    }
  },
  {
    "objectApiName": "CzePragueDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/cze-prague/datascript-tx.edn#item[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/cze-prague/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/cze-prague/datascript-tx.edn#item[2]",
      "ordinanceCitationControl": "https://sbirkapp.gov.cz/detail/SPPJEZKYPH7KEKIG",
      "ordinanceCitationProbe": "[\"12/2024\",\"HLAVNÍ MĚSTO PRAHA\"]",
      "ordinanceCountry": "CZE",
      "ordinanceEffectiveDate": "2024-07-01",
      "ordinanceEnactedDate": "2024-06-24",
      "ordinanceId": "prague.narizeni-12-2024-prazske-stavebni-predpisy",
      "ordinanceKind": ":regulation",
      "ordinanceMunicipality": "prague",
      "ordinanceNumber": "12/2024 Sb. hl. m. Prahy",
      "ordinancePriorCitation": "",
      "ordinancePublishedDate": "2024-06-25",
      "ordinanceRetrievedAt": "2026-09-10",
      "ordinanceStatus": ":in-force",
      "ordinanceTitle": "Nařízení hlavního města Prahy o požadavcích na výstavbu v hlavním městě Praze (pražské stavební předpisy)",
      "ordinanceTopic": "[\":construction\",\":land-use\"]",
      "ordinanceUrl": "https://sbirkapp.gov.cz/detail/SPPDFBZDKD366UXQ",
      "ordinanceUrlProvenance": ":official-sbirkapp-gov-cz"
    }
  },
  {
    "objectApiName": "CzePragueDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/cze-prague/datascript-tx.edn#item[3]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/cze-prague/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/cze-prague/datascript-tx.edn#item[3]",
      "ordinanceCitationControl": "https://sbirkapp.gov.cz/detail/SPPJEZKYPH7KEKIG",
      "ordinanceCitationProbe": "[\"19/2025\",\"HLAVNÍ MĚSTO PRAHA\"]",
      "ordinanceCountry": "CZE",
      "ordinanceEffectiveDate": "2026-01-01",
      "ordinanceEnactedDate": "2025-12-11",
      "ordinanceId": "prague.ozv-19-2025-skolske-obvody-zakladnich-skol",
      "ordinanceKind": ":ordinance",
      "ordinanceMunicipality": "prague",
      "ordinanceNumber": "19/2025 Sb. hl. m. Prahy",
      "ordinancePriorCitation": "",
      "ordinancePublishedDate": "2025-12-15",
      "ordinanceRetrievedAt": "2026-09-10",
      "ordinanceStatus": ":in-force",
      "ordinanceTitle": "Obecně závazná vyhláška hlavního města Prahy o školských obvodech základních škol",
      "ordinanceTopic": "[\":education\"]",
      "ordinanceUrl": "https://sbirkapp.gov.cz/detail/SPPE3FO5TONQKOT6",
      "ordinanceUrlProvenance": ":official-sbirkapp-gov-cz"
    }
  },
  {
    "objectApiName": "CzePragueDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/cze-prague/datascript-tx.edn#item[4]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/cze-prague/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/cze-prague/datascript-tx.edn#item[4]",
      "ordinanceCitationControl": "https://sbirkapp.gov.cz/detail/SPPJEZKYPH7KEKIG",
      "ordinanceCitationProbe": "[\"6/2025\",\"HLAVNÍ MĚSTO PRAHA\"]",
      "ordinanceCountry": "CZE",
      "ordinanceEffectiveDate": "2025-04-01",
      "ordinanceEnactedDate": "2025-03-27",
      "ordinanceId": "prague.ozv-6-2025-skolske-obvody-materskych-skol",
      "ordinanceKind": ":ordinance",
      "ordinanceMunicipality": "prague",
      "ordinanceNumber": "6/2025 Sb. hl. m. Prahy",
      "ordinancePriorCitation": "",
      "ordinancePublishedDate": "2025-03-31",
      "ordinanceRetrievedAt": "2026-09-10",
      "ordinanceStatus": ":in-force",
      "ordinanceTitle": "Obecně závazná vyhláška hlavního města Prahy o školských obvodech mateřských škol",
      "ordinanceTopic": "[\":education\"]",
      "ordinanceUrl": "https://sbirkapp.gov.cz/detail/SPPG5UPLXPBXQCNO",
      "ordinanceUrlProvenance": ":official-sbirkapp-gov-cz"
    }
  },
  {
    "objectApiName": "CzePragueDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/cze-prague/datascript-tx.edn#item[5]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/cze-prague/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/cze-prague/datascript-tx.edn#item[5]",
      "ordinanceCitationControl": "https://sbirkapp.gov.cz/detail/SPPJEZKYPH7KEKIG",
      "ordinanceCitationProbe": "[\"1/2025\",\"HLAVNÍ MĚSTO PRAHA\"]",
      "ordinanceCountry": "CZE",
      "ordinanceEffectiveDate": "2025-03-01",
      "ordinanceEnactedDate": "2025-01-23",
      "ordinanceId": "prague.ozv-1-2025-mista-bez-verejne-sbirky",
      "ordinanceKind": ":ordinance",
      "ordinanceMunicipality": "prague",
      "ordinanceNumber": "1/2025 Sb. hl. m. Prahy",
      "ordinancePriorCitation": "",
      "ordinancePublishedDate": "2025-01-28",
      "ordinanceRetrievedAt": "2026-09-10",
      "ordinanceStatus": ":in-force",
      "ordinanceTitle": "Obecně závazná vyhláška hlavního města Prahy, kterou se stanoví místa, na kterých nelze konat nebo propagovat veřejnou sbírku",
      "ordinanceTopic": "[\":public-order\"]",
      "ordinanceUrl": "https://sbirkapp.gov.cz/detail/SPPUQ7G2GY5D4OV2",
      "ordinanceUrlProvenance": ":official-sbirkapp-gov-cz"
    }
  },
  {
    "objectApiName": "CzePragueDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/cze-prague/datascript-tx.edn#item[6]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/cze-prague/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/cze-prague/datascript-tx.edn#item[6]",
      "ordinanceCitationControl": "https://sbirkapp.gov.cz/detail/SPPJEZKYPH7KEKIG",
      "ordinanceCitationProbe": "[\"12/2026\",\"HLAVNÍ MĚSTO PRAHA\"]",
      "ordinanceCountry": "CZE",
      "ordinanceEffectiveDate": "2026-07-08",
      "ordinanceEnactedDate": "2026-06-19",
      "ordinanceId": "prague.ozv-12-2026-zakaz-pyrotechniky",
      "ordinanceKind": ":ordinance",
      "ordinanceMunicipality": "prague",
      "ordinanceNumber": "12/2026 Sb. hl. m. Prahy",
      "ordinancePriorCitation": "",
      "ordinancePublishedDate": "2026-06-23",
      "ordinanceRetrievedAt": "2026-09-10",
      "ordinanceStatus": ":in-force",
      "ordinanceTitle": "Obecně závazná vyhláška hlavního města Prahy o zákazu zacházení s pyrotechnickými výrobky a zákazu používání některých výrobků s neřízeným letem v hlavním městě Praze",
      "ordinanceTopic": "[\":public-order\",\":safety\"]",
      "ordinanceUrl": "https://sbirkapp.gov.cz/detail/SPPLXEXMGTDWJ7FM",
      "ordinanceUrlProvenance": ":official-sbirkapp-gov-cz"
    }
  },
  {
    "objectApiName": "CzePragueDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/cze-prague/datascript-tx.edn#item[7]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/cze-prague/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/cze-prague/datascript-tx.edn#item[7]",
      "ordinanceCitationControl": "https://sbirkapp.gov.cz/detail/SPPJEZKYPH7KEKIG",
      "ordinanceCitationProbe": "[\"2/2026\",\"HLAVNÍ MĚSTO PRAHA\"]",
      "ordinanceCountry": "CZE",
      "ordinanceEffectiveDate": "2027-08-01",
      "ordinanceEnactedDate": "2026-01-22",
      "ordinanceId": "prague.ozv-2-2026-technicke-pozadavky-taxisluzby",
      "ordinanceKind": ":ordinance",
      "ordinanceMunicipality": "prague",
      "ordinanceNumber": "2/2026 Sb. hl. m. Prahy",
      "ordinancePriorCitation": "",
      "ordinancePublishedDate": "2026-01-27",
      "ordinanceRetrievedAt": "2026-09-10",
      "ordinanceStatus": ":in-force",
      "ordinanceTitle": "Obecně závazná vyhláška hlavního města Prahy, kterou se stanoví jako podmínka pro zahájení nebo nabízení přepravy na území hlavního města Prahy splnění zvláštních technických požadavků na vozidla taxislužby",
      "ordinanceTopic": "[\":transport\"]",
      "ordinanceUrl": "https://sbirkapp.gov.cz/detail/SPPCHEFTJH6HKR5W",
      "ordinanceUrlProvenance": ":official-sbirkapp-gov-cz"
    }
  },
  {
    "objectApiName": "CzePragueDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/cze-prague/datascript-tx.edn#item[8]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/cze-prague/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/cze-prague/datascript-tx.edn#item[8]",
      "ordinanceCitationControl": "https://sbirkapp.gov.cz/detail/SPPJEZKYPH7KEKIG",
      "ordinanceCitationProbe": "[\"4/2026\",\"HLAVNÍ MĚSTO PRAHA\"]",
      "ordinanceCountry": "CZE",
      "ordinanceEffectiveDate": "2026-02-26",
      "ordinanceEnactedDate": "2026-02-09",
      "ordinanceId": "prague.narizeni-4-2026-prirodni-pamatka-letensky-profil",
      "ordinanceKind": ":regulation",
      "ordinanceMunicipality": "prague",
      "ordinanceNumber": "4/2026 Sb. hl. m. Prahy",
      "ordinancePriorCitation": "",
      "ordinancePublishedDate": "2026-02-11",
      "ordinanceRetrievedAt": "2026-09-10",
      "ordinanceStatus": ":in-force",
      "ordinanceTitle": "Nařízení hlavního města Prahy o zřízení přírodní památky Letenský profil a stanovení jejích bližších ochranných podmínek",
      "ordinanceTopic": "[\":environment\"]",
      "ordinanceUrl": "https://sbirkapp.gov.cz/detail/SPPMLX5NN5FAQIYI",
      "ordinanceUrlProvenance": ":official-sbirkapp-gov-cz"
    }
  },
  {
    "objectApiName": "CzePragueDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/cze-prague/datascript-tx.edn#item[9]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/cze-prague/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/cze-prague/datascript-tx.edn#item[9]",
      "ordinanceCitationControl": "https://en.wikipedia.org/wiki/History_of_Brno",
      "ordinanceCitationProbe": "[\"Hradčany\"]",
      "ordinanceCountry": "CZE",
      "ordinanceEffectiveDate": "",
      "ordinanceEnactedDate": "1784",
      "ordinanceId": "prague.1784-unification-four-cities",
      "ordinanceKind": ":local-act",
      "ordinanceMunicipality": "prague",
      "ordinanceNumber": "1784",
      "ordinancePriorCitation": "",
      "ordinancePublishedDate": "",
      "ordinanceRetrievedAt": "2026-09-10",
      "ordinanceStatus": ":historical",
      "ordinanceTitle": "Unification of the four historic cities of Prague (Hradčany, Malá Strana, Staré Město, Nové Město) under Joseph II",
      "ordinanceTopic": "[\":governance\"]",
      "ordinanceUrl": "https://en.wikipedia.org/wiki/History_of_Prague",
      "ordinanceUrlProvenance": ":wikipedia-corroborated"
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
              "name": "citation-control",
              "ns": "ordinance"
            },
            "https://www.psp.cz/sqw/sbirka.sqw?cz=999131&r=2000"
          ],
          [
            {
              "$edn": "kw",
              "name": "citation-probe",
              "ns": "ordinance"
            },
            {
              "$edn": "vec",
              "items": [
                "131/2000",
                "hlavním městě Praze"
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "ordinance"
            },
            "CZE"
          ],
          [
            {
              "$edn": "kw",
              "name": "effective-date",
              "ns": "ordinance"
            },
            "2000-11-12"
          ],
          [
            {
              "$edn": "kw",
              "name": "enacted-date",
              "ns": "ordinance"
            },
            "2000-04-13"
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "ordinance"
            },
            "prague.act-131-2000-on-the-capital-city-of-prague"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "local-act"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "municipality",
              "ns": "ordinance"
            },
            "prague"
          ],
          [
            {
              "$edn": "kw",
              "name": "number",
              "ns": "ordinance"
            },
            "131/2000 Sb."
          ],
          [
            {
              "$edn": "kw",
              "name": "prior-citation",
              "ns": "ordinance"
            },
            "https://praha.eu/documents/d/praha/Zakon_o_hl_meste_Praze_1828311"
          ],
          [
            {
              "$edn": "kw",
              "name": "published-date",
              "ns": "ordinance"
            },
            "2000-05-17"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "ordinance"
            },
            "2026-09-10"
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "in-force"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "ordinance"
            },
            "Zákon č. 131/2000 Sb., o hlavním městě Praze (Act on the Capital City of Prague)"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "ordinance"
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
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "ordinance"
            },
            "https://www.psp.cz/sqw/sbirka.sqw?cz=131&r=2000"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "official-psp-cz"
            }
          ]
        ],
        "defaultNs": "ordinance"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "citation-control",
              "ns": "ordinance"
            },
            "https://sbirkapp.gov.cz/detail/SPPJEZKYPH7KEKIG"
          ],
          [
            {
              "$edn": "kw",
              "name": "citation-probe",
              "ns": "ordinance"
            },
            {
              "$edn": "vec",
              "items": [
                "55/2000",
                "HLAVNÍ MĚSTO PRAHA"
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "ordinance"
            },
            "CZE"
          ],
          [
            {
              "$edn": "kw",
              "name": "effective-date",
              "ns": "ordinance"
            },
            "2001-07-01"
          ],
          [
            {
              "$edn": "kw",
              "name": "enacted-date",
              "ns": "ordinance"
            },
            "2000-12-21"
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "ordinance"
            },
            "prague.ozv-55-2000-statut-hlavniho-mesta-prahy"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "ordinance"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "municipality",
              "ns": "ordinance"
            },
            "prague"
          ],
          [
            {
              "$edn": "kw",
              "name": "number",
              "ns": "ordinance"
            },
            "55/2000 Sb. hl. m. Prahy"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "ordinance"
            },
            "2026-09-10"
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "in-force"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "ordinance"
            },
            "Obecně závazná vyhláška, kterou se vydává Statut hlavního města Prahy"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "ordinance"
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
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "ordinance"
            },
            "https://sbirkapp.gov.cz/detail/SPPQQ5YBNZFS4C5E"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "official-sbirkapp-gov-cz"
            }
          ]
        ],
        "defaultNs": "ordinance"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "citation-control",
              "ns": "ordinance"
            },
            "https://sbirkapp.gov.cz/detail/SPPJEZKYPH7KEKIG"
          ],
          [
            {
              "$edn": "kw",
              "name": "citation-probe",
              "ns": "ordinance"
            },
            {
              "$edn": "vec",
              "items": [
                "12/2024",
                "HLAVNÍ MĚSTO PRAHA"
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "ordinance"
            },
            "CZE"
          ],
          [
            {
              "$edn": "kw",
              "name": "effective-date",
              "ns": "ordinance"
            },
            "2024-07-01"
          ],
          [
            {
              "$edn": "kw",
              "name": "enacted-date",
              "ns": "ordinance"
            },
            "2024-06-24"
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "ordinance"
            },
            "prague.narizeni-12-2024-prazske-stavebni-predpisy"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "regulation"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "municipality",
              "ns": "ordinance"
            },
            "prague"
          ],
          [
            {
              "$edn": "kw",
              "name": "number",
              "ns": "ordinance"
            },
            "12/2024 Sb. hl. m. Prahy"
          ],
          [
            {
              "$edn": "kw",
              "name": "published-date",
              "ns": "ordinance"
            },
            "2024-06-25"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "ordinance"
            },
            "2026-09-10"
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "in-force"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "ordinance"
            },
            "Nařízení hlavního města Prahy o požadavcích na výstavbu v hlavním městě Praze (pražské stavební předpisy)"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "ordinance"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "name": "construction"
                },
                {
                  "$edn": "kw",
                  "name": "land-use"
                }
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "ordinance"
            },
            "https://sbirkapp.gov.cz/detail/SPPDFBZDKD366UXQ"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "official-sbirkapp-gov-cz"
            }
          ]
        ],
        "defaultNs": "ordinance"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "citation-control",
              "ns": "ordinance"
            },
            "https://sbirkapp.gov.cz/detail/SPPJEZKYPH7KEKIG"
          ],
          [
            {
              "$edn": "kw",
              "name": "citation-probe",
              "ns": "ordinance"
            },
            {
              "$edn": "vec",
              "items": [
                "19/2025",
                "HLAVNÍ MĚSTO PRAHA"
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "ordinance"
            },
            "CZE"
          ],
          [
            {
              "$edn": "kw",
              "name": "effective-date",
              "ns": "ordinance"
            },
            "2026-01-01"
          ],
          [
            {
              "$edn": "kw",
              "name": "enacted-date",
              "ns": "ordinance"
            },
            "2025-12-11"
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "ordinance"
            },
            "prague.ozv-19-2025-skolske-obvody-zakladnich-skol"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "ordinance"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "municipality",
              "ns": "ordinance"
            },
            "prague"
          ],
          [
            {
              "$edn": "kw",
              "name": "number",
              "ns": "ordinance"
            },
            "19/2025 Sb. hl. m. Prahy"
          ],
          [
            {
              "$edn": "kw",
              "name": "published-date",
              "ns": "ordinance"
            },
            "2025-12-15"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "ordinance"
            },
            "2026-09-10"
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "in-force"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "ordinance"
            },
            "Obecně závazná vyhláška hlavního města Prahy o školských obvodech základních škol"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "ordinance"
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
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "ordinance"
            },
            "https://sbirkapp.gov.cz/detail/SPPE3FO5TONQKOT6"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "official-sbirkapp-gov-cz"
            }
          ]
        ],
        "defaultNs": "ordinance"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "citation-control",
              "ns": "ordinance"
            },
            "https://sbirkapp.gov.cz/detail/SPPJEZKYPH7KEKIG"
          ],
          [
            {
              "$edn": "kw",
              "name": "citation-probe",
              "ns": "ordinance"
            },
            {
              "$edn": "vec",
              "items": [
                "6/2025",
                "HLAVNÍ MĚSTO PRAHA"
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "ordinance"
            },
            "CZE"
          ],
          [
            {
              "$edn": "kw",
              "name": "effective-date",
              "ns": "ordinance"
            },
            "2025-04-01"
          ],
          [
            {
              "$edn": "kw",
              "name": "enacted-date",
              "ns": "ordinance"
            },
            "2025-03-27"
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "ordinance"
            },
            "prague.ozv-6-2025-skolske-obvody-materskych-skol"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "ordinance"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "municipality",
              "ns": "ordinance"
            },
            "prague"
          ],
          [
            {
              "$edn": "kw",
              "name": "number",
              "ns": "ordinance"
            },
            "6/2025 Sb. hl. m. Prahy"
          ],
          [
            {
              "$edn": "kw",
              "name": "published-date",
              "ns": "ordinance"
            },
            "2025-03-31"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "ordinance"
            },
            "2026-09-10"
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "in-force"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "ordinance"
            },
            "Obecně závazná vyhláška hlavního města Prahy o školských obvodech mateřských škol"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "ordinance"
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
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "ordinance"
            },
            "https://sbirkapp.gov.cz/detail/SPPG5UPLXPBXQCNO"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "official-sbirkapp-gov-cz"
            }
          ]
        ],
        "defaultNs": "ordinance"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "citation-control",
              "ns": "ordinance"
            },
            "https://sbirkapp.gov.cz/detail/SPPJEZKYPH7KEKIG"
          ],
          [
            {
              "$edn": "kw",
              "name": "citation-probe",
              "ns": "ordinance"
            },
            {
              "$edn": "vec",
              "items": [
                "1/2025",
                "HLAVNÍ MĚSTO PRAHA"
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "ordinance"
            },
            "CZE"
          ],
          [
            {
              "$edn": "kw",
              "name": "effective-date",
              "ns": "ordinance"
            },
            "2025-03-01"
          ],
          [
            {
              "$edn": "kw",
              "name": "enacted-date",
              "ns": "ordinance"
            },
            "2025-01-23"
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "ordinance"
            },
            "prague.ozv-1-2025-mista-bez-verejne-sbirky"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "ordinance"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "municipality",
              "ns": "ordinance"
            },
            "prague"
          ],
          [
            {
              "$edn": "kw",
              "name": "number",
              "ns": "ordinance"
            },
            "1/2025 Sb. hl. m. Prahy"
          ],
          [
            {
              "$edn": "kw",
              "name": "published-date",
              "ns": "ordinance"
            },
            "2025-01-28"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "ordinance"
            },
            "2026-09-10"
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "in-force"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "ordinance"
            },
            "Obecně závazná vyhláška hlavního města Prahy, kterou se stanoví místa, na kterých nelze konat nebo propagovat veřejnou sbírku"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "ordinance"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "name": "public-order"
                }
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "ordinance"
            },
            "https://sbirkapp.gov.cz/detail/SPPUQ7G2GY5D4OV2"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "official-sbirkapp-gov-cz"
            }
          ]
        ],
        "defaultNs": "ordinance"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "citation-control",
              "ns": "ordinance"
            },
            "https://sbirkapp.gov.cz/detail/SPPJEZKYPH7KEKIG"
          ],
          [
            {
              "$edn": "kw",
              "name": "citation-probe",
              "ns": "ordinance"
            },
            {
              "$edn": "vec",
              "items": [
                "12/2026",
                "HLAVNÍ MĚSTO PRAHA"
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "ordinance"
            },
            "CZE"
          ],
          [
            {
              "$edn": "kw",
              "name": "effective-date",
              "ns": "ordinance"
            },
            "2026-07-08"
          ],
          [
            {
              "$edn": "kw",
              "name": "enacted-date",
              "ns": "ordinance"
            },
            "2026-06-19"
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "ordinance"
            },
            "prague.ozv-12-2026-zakaz-pyrotechniky"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "ordinance"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "municipality",
              "ns": "ordinance"
            },
            "prague"
          ],
          [
            {
              "$edn": "kw",
              "name": "number",
              "ns": "ordinance"
            },
            "12/2026 Sb. hl. m. Prahy"
          ],
          [
            {
              "$edn": "kw",
              "name": "published-date",
              "ns": "ordinance"
            },
            "2026-06-23"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "ordinance"
            },
            "2026-09-10"
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "in-force"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "ordinance"
            },
            "Obecně závazná vyhláška hlavního města Prahy o zákazu zacházení s pyrotechnickými výrobky a zákazu používání některých výrobků s neřízeným letem v hlavním městě Praze"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "ordinance"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "name": "public-order"
                },
                {
                  "$edn": "kw",
                  "name": "safety"
                }
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "ordinance"
            },
            "https://sbirkapp.gov.cz/detail/SPPLXEXMGTDWJ7FM"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "official-sbirkapp-gov-cz"
            }
          ]
        ],
        "defaultNs": "ordinance"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "citation-control",
              "ns": "ordinance"
            },
            "https://sbirkapp.gov.cz/detail/SPPJEZKYPH7KEKIG"
          ],
          [
            {
              "$edn": "kw",
              "name": "citation-probe",
              "ns": "ordinance"
            },
            {
              "$edn": "vec",
              "items": [
                "2/2026",
                "HLAVNÍ MĚSTO PRAHA"
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "ordinance"
            },
            "CZE"
          ],
          [
            {
              "$edn": "kw",
              "name": "effective-date",
              "ns": "ordinance"
            },
            "2027-08-01"
          ],
          [
            {
              "$edn": "kw",
              "name": "enacted-date",
              "ns": "ordinance"
            },
            "2026-01-22"
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "ordinance"
            },
            "prague.ozv-2-2026-technicke-pozadavky-taxisluzby"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "ordinance"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "municipality",
              "ns": "ordinance"
            },
            "prague"
          ],
          [
            {
              "$edn": "kw",
              "name": "number",
              "ns": "ordinance"
            },
            "2/2026 Sb. hl. m. Prahy"
          ],
          [
            {
              "$edn": "kw",
              "name": "published-date",
              "ns": "ordinance"
            },
            "2026-01-27"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "ordinance"
            },
            "2026-09-10"
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "in-force"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "ordinance"
            },
            "Obecně závazná vyhláška hlavního města Prahy, kterou se stanoví jako podmínka pro zahájení nebo nabízení přepravy na území hlavního města Prahy splnění zvláštních technických požadavků na vozidla taxislužby"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "ordinance"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "name": "transport"
                }
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "ordinance"
            },
            "https://sbirkapp.gov.cz/detail/SPPCHEFTJH6HKR5W"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "official-sbirkapp-gov-cz"
            }
          ]
        ],
        "defaultNs": "ordinance"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "citation-control",
              "ns": "ordinance"
            },
            "https://sbirkapp.gov.cz/detail/SPPJEZKYPH7KEKIG"
          ],
          [
            {
              "$edn": "kw",
              "name": "citation-probe",
              "ns": "ordinance"
            },
            {
              "$edn": "vec",
              "items": [
                "4/2026",
                "HLAVNÍ MĚSTO PRAHA"
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "ordinance"
            },
            "CZE"
          ],
          [
            {
              "$edn": "kw",
              "name": "effective-date",
              "ns": "ordinance"
            },
            "2026-02-26"
          ],
          [
            {
              "$edn": "kw",
              "name": "enacted-date",
              "ns": "ordinance"
            },
            "2026-02-09"
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "ordinance"
            },
            "prague.narizeni-4-2026-prirodni-pamatka-letensky-profil"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "regulation"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "municipality",
              "ns": "ordinance"
            },
            "prague"
          ],
          [
            {
              "$edn": "kw",
              "name": "number",
              "ns": "ordinance"
            },
            "4/2026 Sb. hl. m. Prahy"
          ],
          [
            {
              "$edn": "kw",
              "name": "published-date",
              "ns": "ordinance"
            },
            "2026-02-11"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "ordinance"
            },
            "2026-09-10"
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "in-force"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "ordinance"
            },
            "Nařízení hlavního města Prahy o zřízení přírodní památky Letenský profil a stanovení jejích bližších ochranných podmínek"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "ordinance"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "name": "environment"
                }
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "ordinance"
            },
            "https://sbirkapp.gov.cz/detail/SPPMLX5NN5FAQIYI"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "official-sbirkapp-gov-cz"
            }
          ]
        ],
        "defaultNs": "ordinance"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "citation-control",
              "ns": "ordinance"
            },
            "https://en.wikipedia.org/wiki/History_of_Brno"
          ],
          [
            {
              "$edn": "kw",
              "name": "citation-probe",
              "ns": "ordinance"
            },
            {
              "$edn": "vec",
              "items": [
                "Hradčany"
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "ordinance"
            },
            "CZE"
          ],
          [
            {
              "$edn": "kw",
              "name": "enacted-date",
              "ns": "ordinance"
            },
            "1784"
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "ordinance"
            },
            "prague.1784-unification-four-cities"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "local-act"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "municipality",
              "ns": "ordinance"
            },
            "prague"
          ],
          [
            {
              "$edn": "kw",
              "name": "number",
              "ns": "ordinance"
            },
            "1784"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "ordinance"
            },
            "2026-09-10"
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "historical"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "ordinance"
            },
            "Unification of the four historic cities of Prague (Hradčany, Malá Strana, Staré Město, Nové Město) under Joseph II"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "ordinance"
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
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "ordinance"
            },
            "https://en.wikipedia.org/wiki/History_of_Prague"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "wikipedia-corroborated"
            }
          ]
        ],
        "defaultNs": "ordinance"
      }
    ]
  }
] as const;
