// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/fra-marseille/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/fra-marseille/datascript-tx.edn",
  "sourceSha256": "6eeca804af8aff1d6698706e041e9a73835f54a004465deb9eaf5ee89e20d5c2",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "FraMarseilleDatascriptTxEntry"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":ordinance/country",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "country",
    "osdkProperty": "ordinanceCountry",
    "occurrences": 2
  },
  {
    "ednKey": ":ordinance/enacted-date",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "enacted-date",
    "osdkProperty": "ordinanceEnactedDate",
    "occurrences": 2
  },
  {
    "ednKey": ":ordinance/id",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "id",
    "osdkProperty": "ordinanceId",
    "occurrences": 2
  },
  {
    "ednKey": ":ordinance/kind",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "kind",
    "osdkProperty": "ordinanceKind",
    "occurrences": 2
  },
  {
    "ednKey": ":ordinance/municipality",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "municipality",
    "osdkProperty": "ordinanceMunicipality",
    "occurrences": 2
  },
  {
    "ednKey": ":ordinance/number",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "number",
    "osdkProperty": "ordinanceNumber",
    "occurrences": 2
  },
  {
    "ednKey": ":ordinance/retrieved-at",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "retrieved-at",
    "osdkProperty": "ordinanceRetrievedAt",
    "occurrences": 2
  },
  {
    "ednKey": ":ordinance/title",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "title",
    "osdkProperty": "ordinanceTitle",
    "occurrences": 2
  },
  {
    "ednKey": ":ordinance/topic",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "topic",
    "osdkProperty": "ordinanceTopic",
    "occurrences": 2
  },
  {
    "ednKey": ":ordinance/url",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "url",
    "osdkProperty": "ordinanceUrl",
    "occurrences": 2
  },
  {
    "ednKey": ":ordinance/url-provenance",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "url-provenance",
    "osdkProperty": "ordinanceUrlProvenance",
    "occurrences": 2
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "FraMarseilleDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/fra-marseille/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/fra-marseille/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/fra-marseille/datascript-tx.edn#item[0]",
      "ordinanceKind": ":ordinance",
      "ordinanceMunicipality": "marseille",
      "ordinanceRetrievedAt": "2026-07-17",
      "ordinanceCountry": "FRA",
      "ordinanceUrl": "https://mes-demarches.marseille.fr/media/uploads/2025/05/20/arrete-municipal-n2025_01676_vdm-grue-a-tour.pdf",
      "ordinanceNumber": "Arrêté N° 2025_01676_VDM, signé le 15/05/2025 (reçu en préfecture le 15/05/2025)",
      "ordinanceEnactedDate": "2025-05-15",
      "ordinanceUrlProvenance": ":official-marseille-fr",
      "ordinanceTopic": "[\":construction-safety\",\":public-safety\"]",
      "ordinanceTitle": "Arrêté cadre portant réglementation de l'utilisation des grues à tour sur le territoire de la Ville de Marseille",
      "ordinanceId": "marseille.arrete-cadre-grues-a-tour-2025"
    }
  },
  {
    "objectApiName": "FraMarseilleDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/fra-marseille/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/fra-marseille/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/fra-marseille/datascript-tx.edn#item[1]",
      "ordinanceKind": ":ordinance",
      "ordinanceMunicipality": "marseille",
      "ordinanceRetrievedAt": "2026-07-17",
      "ordinanceCountry": "FRA",
      "ordinanceUrl": "https://mes-demarches.marseille.fr/media/uploads/2025/01/03/aires-pietonnes-arrete_bornes_automatiques_p1902123.pdf",
      "ordinanceNumber": "Arrêté N° P1902123, fait à Marseille le 26/11/2019, entrée en vigueur le 01/12/2019",
      "ordinanceEnactedDate": "2019-11-26",
      "ordinanceUrlProvenance": ":official-marseille-fr",
      "ordinanceTopic": "[\":traffic\",\":public-space\"]",
      "ordinanceTitle": "Arrêté réglementant les conditions de circulation et de stationnement dans les aires piétonnes à accès par bornes automatiques de la commune de Marseille",
      "ordinanceId": "marseille.arrete-aires-pietonnes-bornes-automatiques-2019"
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
            "marseille"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "ordinance"
            },
            "2026-07-17"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "ordinance"
            },
            "FRA"
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "ordinance"
            },
            "https://mes-demarches.marseille.fr/media/uploads/2025/05/20/arrete-municipal-n2025_01676_vdm-grue-a-tour.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "number",
              "ns": "ordinance"
            },
            "Arrêté N° 2025_01676_VDM, signé le 15/05/2025 (reçu en préfecture le 15/05/2025)"
          ],
          [
            {
              "$edn": "kw",
              "name": "enacted-date",
              "ns": "ordinance"
            },
            "2025-05-15"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "official-marseille-fr"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "ordinance"
            },
            {
              "$edn": "set",
              "items": [
                {
                  "$edn": "kw",
                  "name": "construction-safety"
                },
                {
                  "$edn": "kw",
                  "name": "public-safety"
                }
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "ordinance"
            },
            "Arrêté cadre portant réglementation de l'utilisation des grues à tour sur le territoire de la Ville de Marseille"
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "ordinance"
            },
            "marseille.arrete-cadre-grues-a-tour-2025"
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
            "marseille"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "ordinance"
            },
            "2026-07-17"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "ordinance"
            },
            "FRA"
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "ordinance"
            },
            "https://mes-demarches.marseille.fr/media/uploads/2025/01/03/aires-pietonnes-arrete_bornes_automatiques_p1902123.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "number",
              "ns": "ordinance"
            },
            "Arrêté N° P1902123, fait à Marseille le 26/11/2019, entrée en vigueur le 01/12/2019"
          ],
          [
            {
              "$edn": "kw",
              "name": "enacted-date",
              "ns": "ordinance"
            },
            "2019-11-26"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "official-marseille-fr"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "ordinance"
            },
            {
              "$edn": "set",
              "items": [
                {
                  "$edn": "kw",
                  "name": "traffic"
                },
                {
                  "$edn": "kw",
                  "name": "public-space"
                }
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "ordinance"
            },
            "Arrêté réglementant les conditions de circulation et de stationnement dans les aires piétonnes à accès par bornes automatiques de la commune de Marseille"
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "ordinance"
            },
            "marseille.arrete-aires-pietonnes-bornes-automatiques-2019"
          ]
        ],
        "defaultNs": "ordinance"
      }
    ]
  }
] as const;
