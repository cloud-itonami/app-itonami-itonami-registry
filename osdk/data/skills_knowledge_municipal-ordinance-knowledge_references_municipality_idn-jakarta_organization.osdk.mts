// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/idn-jakarta/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/idn-jakarta/organization.edn",
  "sourceSha256": "0232f39d3e17f5a50a8a68d1163a617253583b7f4c8bde25369242f3629f3077",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "IdnJakartaOrganizationRecord"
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
    "objectApiName": "IdnJakartaOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/idn-jakarta/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/idn-jakarta/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/idn-jakarta/organization.edn#root",
      "nameEn": "Special Capital Region of Jakarta (DKI Jakarta)",
      "nameLocal": "Daerah Khusus Ibukota Jakarta",
      "officialUrl": "https://jdih.jakarta.go.id/",
      "wikidata": "Q3630",
      "headRoleNote": "institutional office title only (Governor of Jakarta); personal names of current office-holders are intentionally NOT stored",
      "hq": "{\":line-en\":\"Jakarta\",\":country\":\"idn\",\":kind\":\"capital\",\":provenance\":\"https://www.wikidata.org/wiki/Q3630\",\":last-verified\":\"2026-07-16\",\":sourcing\":\"authoritative\"}",
      "sourcedFrom": "verified directly (WebFetch/Read) 2026-07-16 -- as of this tick, Indonesia's Constitutional Court has confirmed Jakarta REMAINS the official capital, not Nusantara (the planned new capital in East Kalimantan, whose transition remains incomplete and is targeted only as a 'political capital' by 2028 under a 2025 policy reclassification) -- Jakarta's designation here is current and correct, not affected by the ongoing relocation process. Both catalog entries directly confirmed via jdih.jakarta.go.id (Jakarta's own Legal Documentation and Information Network): one via a PDF cover page read, one via the site's own HTML regulation-detail page"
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
        "Special Capital Region of Jakarta (DKI Jakarta)"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "Daerah Khusus Ibukota Jakarta"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://jdih.jakarta.go.id/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q3630"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (Governor of Jakarta); personal names of current office-holders are intentionally NOT stored"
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
              "Jakarta"
            ],
            [
              {
                "$edn": "kw",
                "name": "country"
              },
              "idn"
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
              "https://www.wikidata.org/wiki/Q3630"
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
        "verified directly (WebFetch/Read) 2026-07-16 -- as of this tick, Indonesia's Constitutional Court has confirmed Jakarta REMAINS the official capital, not Nusantara (the planned new capital in East Kalimantan, whose transition remains incomplete and is targeted only as a 'political capital' by 2028 under a 2025 policy reclassification) -- Jakarta's designation here is current and correct, not affected by the ongoing relocation process. Both catalog entries directly confirmed via jdih.jakarta.go.id (Jakarta's own Legal Documentation and Information Network): one via a PDF cover page read, one via the site's own HTML regulation-detail page"
      ]
    ]
  }
] as const;
