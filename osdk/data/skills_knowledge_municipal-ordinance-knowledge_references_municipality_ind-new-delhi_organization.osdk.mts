// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/ind-new-delhi/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/ind-new-delhi/organization.edn",
  "sourceSha256": "384e0b8b3d7572f28221bc6da5f25f7397fb235fc6018062b0eff9ac3d831662",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "IndNewDelhiOrganizationRecord"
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
    "objectApiName": "IndNewDelhiOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/ind-new-delhi/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/ind-new-delhi/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/ind-new-delhi/organization.edn#root",
      "nameEn": "New Delhi Municipal Council",
      "nameLocal": "नई दिल्ली नगर पालिका परिषद",
      "officialUrl": "https://www.ndmc.gov.in/",
      "wikidata": "Q987",
      "headRoleNote": "institutional office title only (Chairperson, NDMC); personal names of current office-holders are intentionally NOT stored",
      "hq": "{\":line-en\":\"New Delhi\",\":country\":\"ind\",\":kind\":\"national capital (NDMC governs only the small Lutyens'-Delhi core area, ~42 sq km, NOT the wider Delhi NCT megacity, which is mostly governed separately by the Municipal Corporation of Delhi / MCD)\",\":provenance\":\"https://www.wikidata.org/wiki/Q987\",\":last-verified\":\"2026-07-16\",\":sourcing\":\"authoritative\"}",
      "sourcedFrom": "verified directly (WebFetch) 2026-07-16 -- NDMC's own PDFs of the New Delhi Municipal Council Act, 1994 rendered with an illegible font-subsetted header; the Act's title and citation (Act No. 44 of 1994) were instead confirmed via ndmc.gov.in's own clean HTML act.aspx page plus an independent NDMC bye-law's own preamble text, which cites '(44 of 1994)' verbatim"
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
        "New Delhi Municipal Council"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "नई दिल्ली नगर पालिका परिषद"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.ndmc.gov.in/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q987"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (Chairperson, NDMC); personal names of current office-holders are intentionally NOT stored"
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
              "New Delhi"
            ],
            [
              {
                "$edn": "kw",
                "name": "country"
              },
              "ind"
            ],
            [
              {
                "$edn": "kw",
                "name": "kind"
              },
              "national capital (NDMC governs only the small Lutyens'-Delhi core area, ~42 sq km, NOT the wider Delhi NCT megacity, which is mostly governed separately by the Municipal Corporation of Delhi / MCD)"
            ],
            [
              {
                "$edn": "kw",
                "name": "provenance"
              },
              "https://www.wikidata.org/wiki/Q987"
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
        "verified directly (WebFetch) 2026-07-16 -- NDMC's own PDFs of the New Delhi Municipal Council Act, 1994 rendered with an illegible font-subsetted header; the Act's title and citation (Act No. 44 of 1994) were instead confirmed via ndmc.gov.in's own clean HTML act.aspx page plus an independent NDMC bye-law's own preamble text, which cites '(44 of 1994)' verbatim"
      ]
    ]
  }
] as const;
