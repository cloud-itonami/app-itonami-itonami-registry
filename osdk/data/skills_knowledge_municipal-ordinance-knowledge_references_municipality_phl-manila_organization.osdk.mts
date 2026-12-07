// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/phl-manila/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/phl-manila/organization.edn",
  "sourceSha256": "947e8b43973bb86b7614fbbef2a1f6b98e613b42ce76f7b95e5bf8679005e76b",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "PhlManilaOrganizationRecord"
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
    "objectApiName": "PhlManilaOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/phl-manila/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/phl-manila/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/phl-manila/organization.edn#root",
      "nameEn": "City of Manila (Lungsod ng Maynila)",
      "officialUrl": "https://manila.gov.ph/",
      "wikidata": "Q1461",
      "headRoleNote": "institutional office title only (Mayor, and Sangguniang Panlungsod / City Council); personal names of current office-holders are intentionally NOT stored",
      "hq": "{\":line-en\":\"Manila\",\":country\":\"phl\",\":kind\":\"capital\",\":provenance\":\"https://www.wikidata.org/wiki/Q1461\",\":last-verified\":\"2026-07-16\",\":sourcing\":\"authoritative\"}",
      "sourcedFrom": "verified directly (WebFetch) 2026-07-16 -- Manila's capital status was regained via presidential order in 1976 after Quezon City briefly served as capital (1948-1976); the pre-existing organization.edn's Manila designation correctly matches this current, post-1976 status. Both catalog entries directly confirmed: the founding charter's date corroborated via the Official Gazette's own permalink URL structure (officialgazette.gov.ph/1949/06/18/republic-act-no-409/, itself returning HTTP 403 but its date-embedded URL pattern reflecting genuine publication date, cross-checked against lawphil.net for title/number), and a specific 2025 City Council ordinance confirmed via citycouncilofmanila.com.ph's own HTML listing page"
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
        "City of Manila (Lungsod ng Maynila)"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://manila.gov.ph/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q1461"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (Mayor, and Sangguniang Panlungsod / City Council); personal names of current office-holders are intentionally NOT stored"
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
              "Manila"
            ],
            [
              {
                "$edn": "kw",
                "name": "country"
              },
              "phl"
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
              "https://www.wikidata.org/wiki/Q1461"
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
        "verified directly (WebFetch) 2026-07-16 -- Manila's capital status was regained via presidential order in 1976 after Quezon City briefly served as capital (1948-1976); the pre-existing organization.edn's Manila designation correctly matches this current, post-1976 status. Both catalog entries directly confirmed: the founding charter's date corroborated via the Official Gazette's own permalink URL structure (officialgazette.gov.ph/1949/06/18/republic-act-no-409/, itself returning HTTP 403 but its date-embedded URL pattern reflecting genuine publication date, cross-checked against lawphil.net for title/number), and a specific 2025 City Council ordinance confirmed via citycouncilofmanila.com.ph's own HTML listing page"
      ]
    ]
  }
] as const;
