// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/vnm-hanoi/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/vnm-hanoi/organization.edn",
  "sourceSha256": "a30d4afbcd5cc2521975b858c6b5064ad2293b1805be0d10ce1e3724c32b2650",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "VnmHanoiOrganizationRecord"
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
    "objectApiName": "VnmHanoiOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/vnm-hanoi/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/vnm-hanoi/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/vnm-hanoi/organization.edn#root",
      "nameEn": "People's Committee of Hanoi City",
      "nameLocal": "Ủy ban nhân dân Thành phố Hà Nội",
      "officialUrl": "https://english.hanoi.gov.vn/",
      "wikidata": "Q1858",
      "headRoleNote": "institutional office title only (Chairman of the People's Committee; National Assembly Chairman for the national Capital Law); personal names of current office-holders are intentionally NOT stored (the primary Law on the Capital citation source incidentally named the National Assembly Chairman who signed it -- read only to confirm the citation, never persisted here)",
      "hq": "{\":line-en\":\"Hanoi\",\":country\":\"vnm\",\":kind\":\"capital\",\":provenance\":\"https://www.wikidata.org/wiki/Q1858\",\":last-verified\":\"2026-07-16\",\":sourcing\":\"authoritative\"}",
      "sourcedFrom": "verified directly (WebFetch) 2026-07-16 -- english.hanoi.gov.vn's own homepage lists dated administrative decisions; the national Law on the Capital (Luật Thủ đô) was instead confirmed via english.luatvietnam.vn, a private legal-translation distributor of Vietnam's Official Gazette texts (not a government domain itself, but citing genuine official-gazette content)"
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
        "People's Committee of Hanoi City"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "Ủy ban nhân dân Thành phố Hà Nội"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://english.hanoi.gov.vn/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q1858"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (Chairman of the People's Committee; National Assembly Chairman for the national Capital Law); personal names of current office-holders are intentionally NOT stored (the primary Law on the Capital citation source incidentally named the National Assembly Chairman who signed it -- read only to confirm the citation, never persisted here)"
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
              "Hanoi"
            ],
            [
              {
                "$edn": "kw",
                "name": "country"
              },
              "vnm"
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
              "https://www.wikidata.org/wiki/Q1858"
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
        "verified directly (WebFetch) 2026-07-16 -- english.hanoi.gov.vn's own homepage lists dated administrative decisions; the national Law on the Capital (Luật Thủ đô) was instead confirmed via english.luatvietnam.vn, a private legal-translation distributor of Vietnam's Official Gazette texts (not a government domain itself, but citing genuine official-gazette content)"
      ]
    ]
  }
] as const;
