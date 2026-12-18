// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/prt-lisbon/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/prt-lisbon/organization.edn",
  "sourceSha256": "2b5d3feebb1f50e9f9aacb923a7fd9e4e706365eca36c65d880df81dc0fce27d",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "PrtLisbonOrganizationRecord"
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
    "ednKey": ":official-url",
    "keyKind": "keyword",
    "localName": "official-url",
    "osdkProperty": "officialUrl",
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
    "objectApiName": "PrtLisbonOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/prt-lisbon/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/prt-lisbon/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/prt-lisbon/organization.edn#root",
      "nameEn": "City of Lisbon (Cidade de Lisboa)",
      "officialUrl": "https://www.lisboa.pt/",
      "wikidata": "Q597",
      "headRoleNote": "institutional office title only (Mayor of Lisbon / Presidente da Câmara Municipal); personal names of current office-holders are intentionally NOT stored",
      "hq": "{\":line-en\":\"Lisbon\",\":country\":\"prt\",\":kind\":\"capital\",\":provenance\":\"https://www.wikidata.org/wiki/Q597\",\":last-verified\":\"2026-07-18\",\":sourcing\":\"authoritative\"}",
      "sourcedFrom": "verified directly (WebFetch) 2026-07-18 -- Lisbon is Portugal's stable capital, with no ongoing ambiguity (Wikidata Q597). Wave 0 cited pgdlisboa.pt (the Portuguese Public Prosecutor's Office's own official legal database) and en.wikipedia.org. Extended 2026-09-01 with nine entries from Portugal's official gazette (files.diariodarepublica.pt) and Lisbon's own published regulation PDFs (lisboa.pt); every citation is re-checked against a verbatim phrase by tools/verify_citations.cljk."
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
        "City of Lisbon (Cidade de Lisboa)"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.lisboa.pt/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q597"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (Mayor of Lisbon / Presidente da Câmara Municipal); personal names of current office-holders are intentionally NOT stored"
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
              "Lisbon"
            ],
            [
              {
                "$edn": "kw",
                "name": "country"
              },
              "prt"
            ],
            [
              {
                "$edn": "kw",
                "name": "kind"
              },
              "capital"
            ],
            [
              {
                "$edn": "kw",
                "name": "provenance"
              },
              "https://www.wikidata.org/wiki/Q597"
            ],
            [
              {
                "$edn": "kw",
                "name": "last-verified"
              },
              "2026-07-18"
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
        "verified directly (WebFetch) 2026-07-18 -- Lisbon is Portugal's stable capital, with no ongoing ambiguity (Wikidata Q597). Wave 0 cited pgdlisboa.pt (the Portuguese Public Prosecutor's Office's own official legal database) and en.wikipedia.org. Extended 2026-09-01 with nine entries from Portugal's official gazette (files.diariodarepublica.pt) and Lisbon's own published regulation PDFs (lisboa.pt); every citation is re-checked against a verbatim phrase by tools/verify_citations.cljk."
      ]
    ]
  }
] as const;
