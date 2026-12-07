// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/aus-sydney/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/aus-sydney/organization.edn",
  "sourceSha256": "17180c7532fd229a35f43ff08d7468663663dbe6272ceda46381543dfaa6dca3",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "AusSydneyOrganizationRecord"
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
    "objectApiName": "AusSydneyOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/aus-sydney/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/aus-sydney/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/aus-sydney/organization.edn#root",
      "nameEn": "City of Sydney",
      "nameLocal": "City of Sydney",
      "officialUrl": "https://www.cityofsydney.nsw.gov.au/",
      "wikidata": "Q3130",
      "ordinanceDatabaseUrl": "https://www.cityofsydney.nsw.gov.au/policies",
      "headRoleNote": "institutional office title only (Lord Mayor of Sydney); personal names of current office-holders are intentionally NOT stored",
      "hq": "{\":line-en\":\"Sydney\",\":country\":\"aus\",\":kind\":\"city\",\":provenance\":\"https://www.wikidata.org/wiki/Q3130\",\":last-verified\":\"2026-07-15\",\":sourcing\":\"authoritative\"}",
      "sourcedFrom": "verified directly (WebFetch/WebSearch) 2026-07-15 -- direct PDF links 404'd/403'd, so both entries cite cityofsydney.nsw.gov.au's own HTML policy pages instead, which rendered cleanly with publication/last-modified dates"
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
        "City of Sydney"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "City of Sydney"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.cityofsydney.nsw.gov.au/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q3130"
      ],
      [
        {
          "$edn": "kw",
          "name": "ordinance-database-url"
        },
        "https://www.cityofsydney.nsw.gov.au/policies"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (Lord Mayor of Sydney); personal names of current office-holders are intentionally NOT stored"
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
              "Sydney"
            ],
            [
              {
                "$edn": "kw",
                "name": "country"
              },
              "aus"
            ],
            [
              {
                "$edn": "kw",
                "name": "kind"
              },
              "city"
            ],
            [
              {
                "$edn": "kw",
                "name": "provenance"
              },
              "https://www.wikidata.org/wiki/Q3130"
            ],
            [
              {
                "$edn": "kw",
                "name": "last-verified"
              },
              "2026-07-15"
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
        "verified directly (WebFetch/WebSearch) 2026-07-15 -- direct PDF links 404'd/403'd, so both entries cite cityofsydney.nsw.gov.au's own HTML policy pages instead, which rendered cleanly with publication/last-modified dates"
      ]
    ]
  }
] as const;
