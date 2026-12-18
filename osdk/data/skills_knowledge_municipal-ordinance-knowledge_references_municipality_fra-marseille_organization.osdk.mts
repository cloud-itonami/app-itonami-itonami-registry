// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/fra-marseille/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/fra-marseille/organization.edn",
  "sourceSha256": "dadb5044839bf74da863d8de93a2b0897337bf1c3d91a522cbe134e981b1be40",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "FraMarseilleOrganizationRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":country",
    "keyKind": "keyword",
    "localName": "country",
    "osdkProperty": "country",
    "occurrences": 1
  },
  {
    "ednKey": ":head-role-note",
    "keyKind": "keyword",
    "localName": "head-role-note",
    "osdkProperty": "headRoleNote",
    "occurrences": 1
  },
  {
    "ednKey": ":hq",
    "keyKind": "keyword",
    "localName": "hq",
    "osdkProperty": "hq",
    "occurrences": 1
  },
  {
    "ednKey": ":kind",
    "keyKind": "keyword",
    "localName": "kind",
    "osdkProperty": "kind",
    "occurrences": 1
  },
  {
    "ednKey": ":last-verified",
    "keyKind": "keyword",
    "localName": "last-verified",
    "osdkProperty": "lastVerified",
    "occurrences": 1
  },
  {
    "ednKey": ":line-en",
    "keyKind": "keyword",
    "localName": "line-en",
    "osdkProperty": "lineEn",
    "occurrences": 1
  },
  {
    "ednKey": ":name-en",
    "keyKind": "keyword",
    "localName": "name-en",
    "osdkProperty": "nameEn",
    "occurrences": 1
  },
  {
    "ednKey": ":name-local",
    "keyKind": "keyword",
    "localName": "name-local",
    "osdkProperty": "nameLocal",
    "occurrences": 1
  },
  {
    "ednKey": ":official-url",
    "keyKind": "keyword",
    "localName": "official-url",
    "osdkProperty": "officialUrl",
    "occurrences": 1
  },
  {
    "ednKey": ":ordinance-database-url",
    "keyKind": "keyword",
    "localName": "ordinance-database-url",
    "osdkProperty": "ordinanceDatabaseUrl",
    "occurrences": 1
  },
  {
    "ednKey": ":provenance",
    "keyKind": "keyword",
    "localName": "provenance",
    "osdkProperty": "provenance",
    "occurrences": 1
  },
  {
    "ednKey": ":sourced-from",
    "keyKind": "keyword",
    "localName": "sourced-from",
    "osdkProperty": "sourcedFrom",
    "occurrences": 1
  },
  {
    "ednKey": ":sourcing",
    "keyKind": "keyword",
    "localName": "sourcing",
    "osdkProperty": "sourcing",
    "occurrences": 1
  },
  {
    "ednKey": ":wikidata",
    "keyKind": "keyword",
    "localName": "wikidata",
    "osdkProperty": "wikidata",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "FraMarseilleOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/fra-marseille/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/fra-marseille/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/fra-marseille/organization.edn#root",
      "nameEn": "City of Marseille",
      "nameLocal": "Ville de Marseille",
      "officialUrl": "https://www.marseille.fr/",
      "wikidata": "Q23482",
      "ordinanceDatabaseUrl": "https://mes-demarches.marseille.fr/autorisation-voie-publique/",
      "headRoleNote": "institutional office title only (Maire de Marseille, and Conseil municipal); personal names of current or past office-holders are intentionally NOT stored, including names appearing incidentally in the signature blocks of the primary-source arretes read to verify the entries here",
      "hq": "{\":line-en\":\"Marseille\",\":country\":\"fra\",\":kind\":\"second-largest city of France (not national capital; Paris is)\",\":provenance\":\"https://www.wikidata.org/wiki/Q23482\",\":last-verified\":\"2026-07-17\",\":sourcing\":\"authoritative\"}",
      "sourcedFrom": "verified directly (WebFetch/WebSearch, including source PDF text extraction) 2026-07-17 -- www.marseille.fr itself answered direct fetches with an HTTP 403 'Site en maintenance' page that day, so both ordinance entries cite PDFs served by the official subdomain mes-demarches.marseille.fr; each PDF carries the Ville de Marseille letterhead (which itself displays www.marseille.fr)"
    }
  }
] as const;

export const CANONICAL_EDN_FORMS = [
  {
    "$edn": "map",
    "entries": [
      [
        {
          "$edn": "kw",
          "name": "name-en"
        },
        "City of Marseille"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "Ville de Marseille"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.marseille.fr/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q23482"
      ],
      [
        {
          "$edn": "kw",
          "name": "ordinance-database-url"
        },
        "https://mes-demarches.marseille.fr/autorisation-voie-publique/"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (Maire de Marseille, and Conseil municipal); personal names of current or past office-holders are intentionally NOT stored, including names appearing incidentally in the signature blocks of the primary-source arretes read to verify the entries here"
      ],
      [
        {
          "$edn": "kw",
          "name": "hq"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "line-en"
              },
              "Marseille"
            ],
            [
              {
                "$edn": "kw",
                "name": "country"
              },
              "fra"
            ],
            [
              {
                "$edn": "kw",
                "name": "kind"
              },
              "second-largest city of France (not national capital; Paris is)"
            ],
            [
              {
                "$edn": "kw",
                "name": "provenance"
              },
              "https://www.wikidata.org/wiki/Q23482"
            ],
            [
              {
                "$edn": "kw",
                "name": "last-verified"
              },
              "2026-07-17"
            ],
            [
              {
                "$edn": "kw",
                "name": "sourcing"
              },
              "authoritative"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "verified directly (WebFetch/WebSearch, including source PDF text extraction) 2026-07-17 -- www.marseille.fr itself answered direct fetches with an HTTP 403 'Site en maintenance' page that day, so both ordinance entries cite PDFs served by the official subdomain mes-demarches.marseille.fr; each PDF carries the Ville de Marseille letterhead (which itself displays www.marseille.fr)"
      ]
    ]
  }
] as const;
