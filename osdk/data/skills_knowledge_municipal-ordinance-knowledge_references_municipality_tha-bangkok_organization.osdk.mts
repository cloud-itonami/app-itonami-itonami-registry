// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/tha-bangkok/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/tha-bangkok/organization.edn",
  "sourceSha256": "ac6303466f0befbdac550835e6a26a52afb786b8ee645b2d64fc99ba51ad808a",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ThaBangkokOrganizationRecord"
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
    "objectApiName": "ThaBangkokOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/tha-bangkok/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/tha-bangkok/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/tha-bangkok/organization.edn#root",
      "nameEn": "Bangkok Metropolitan Administration",
      "abbreviation": "BMA",
      "officialUrl": "https://official.bangkok.go.th/",
      "wikidata": "Q1861",
      "headRoleNote": "institutional office title only (Governor of Bangkok, and Bangkok Metropolitan Council); personal names of current office-holders are intentionally NOT stored. One historical source page (bmc.go.th's own History page) incidentally named the reigning monarch and Prime Minister at the time of the 1985 Act's promulgation -- read only to confirm the date, never persisted here",
      "hq": "{\":line-en\":\"Bangkok\",\":country\":\"tha\",\":kind\":\"capital\",\":provenance\":\"https://www.wikidata.org/wiki/Q1861\",\":last-verified\":\"2026-07-16\",\":sourcing\":\"authoritative\"}",
      "sourcedFrom": "verified directly (WebFetch) 2026-07-16 -- official.bangkok.go.th's own About page returned HTTP 403; the founding Act's text was instead confirmed via en.wikisource.org (a verbatim Wikimedia translation of the Royal Gazette text), and the Bangkok Metropolitan Council's own founding declaration was confirmed via bmc.go.th (a different, working official domain)"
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
        "Bangkok Metropolitan Administration"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "BMA"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://official.bangkok.go.th/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q1861"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (Governor of Bangkok, and Bangkok Metropolitan Council); personal names of current office-holders are intentionally NOT stored. One historical source page (bmc.go.th's own History page) incidentally named the reigning monarch and Prime Minister at the time of the 1985 Act's promulgation -- read only to confirm the date, never persisted here"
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
              "Bangkok"
            ],
            [
              {
                "$edn": "kw",
                "name": "country"
              },
              "tha"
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
              "https://www.wikidata.org/wiki/Q1861"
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
        "verified directly (WebFetch) 2026-07-16 -- official.bangkok.go.th's own About page returned HTTP 403; the founding Act's text was instead confirmed via en.wikisource.org (a verbatim Wikimedia translation of the Royal Gazette text), and the Bangkok Metropolitan Council's own founding declaration was confirmed via bmc.go.th (a different, working official domain)"
      ]
    ]
  }
] as const;
