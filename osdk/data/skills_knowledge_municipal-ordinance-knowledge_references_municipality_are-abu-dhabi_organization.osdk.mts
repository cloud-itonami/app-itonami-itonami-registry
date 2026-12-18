// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/are-abu-dhabi/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/are-abu-dhabi/organization.edn",
  "sourceSha256": "198134c542197f3462cff7f2794d6c88420624a41e2754aea6c2f5d3efce1e53",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "AreAbuDhabiOrganizationRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":abbreviation",
    "keyKind": "keyword",
    "localName": "abbreviation",
    "osdkProperty": "abbreviation",
    "occurrences": 1
  },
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
    "objectApiName": "AreAbuDhabiOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/are-abu-dhabi/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/are-abu-dhabi/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/are-abu-dhabi/organization.edn#root",
      "nameEn": "Department of Municipalities and Transport (Abu Dhabi)",
      "abbreviation": "DMT",
      "officialUrl": "https://www.dmt.gov.ae/",
      "wikidata": "Q1519",
      "headRoleNote": "institutional office title only (Chairman of DMT); personal names of current and former office-holders/rulers were incidentally encountered on the org's own About page while confirming institutional history -- read only for that purpose, never persisted here",
      "hq": "{\":line-en\":\"Abu Dhabi\",\":country\":\"are\",\":kind\":\"capital\",\":provenance\":\"https://www.wikidata.org/wiki/Q1519\",\":last-verified\":\"2026-07-16\",\":sourcing\":\"authoritative\"}",
      "sourcedFrom": "verified directly (WebFetch/Read) 2026-07-16 -- DMT's own About Us page gave historical narrative without exact law numbers/dates for most milestones; the two entries here instead cite two directly-legible official PDFs: Al Ain City Municipality's own fine/violations document (which legibly states the exact citation 'Law No. (2) of 2012') and the Abu Dhabi Government's own Official Gazette (Eleventh Edition, 30 November 2019), whose table of contents legibly lists 'Law No. (30) of 2019 Concerning the Establishment of the Department of Municipalities and Transport'"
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
        "Department of Municipalities and Transport (Abu Dhabi)"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "DMT"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.dmt.gov.ae/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q1519"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (Chairman of DMT); personal names of current and former office-holders/rulers were incidentally encountered on the org's own About page while confirming institutional history -- read only for that purpose, never persisted here"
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
              "Abu Dhabi"
            ],
            [
              {
                "$edn": "kw",
                "name": "country"
              },
              "are"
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
              "https://www.wikidata.org/wiki/Q1519"
            ],
            [
              {
                "$edn": "kw",
                "name": "last-verified"
              },
              "2026-07-16"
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
        "verified directly (WebFetch/Read) 2026-07-16 -- DMT's own About Us page gave historical narrative without exact law numbers/dates for most milestones; the two entries here instead cite two directly-legible official PDFs: Al Ain City Municipality's own fine/violations document (which legibly states the exact citation 'Law No. (2) of 2012') and the Abu Dhabi Government's own Official Gazette (Eleventh Edition, 30 November 2019), whose table of contents legibly lists 'Law No. (30) of 2019 Concerning the Establishment of the Department of Municipalities and Transport'"
      ]
    ]
  }
] as const;
