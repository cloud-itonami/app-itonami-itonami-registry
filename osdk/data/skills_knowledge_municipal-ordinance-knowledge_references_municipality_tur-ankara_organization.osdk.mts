// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/tur-ankara/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/tur-ankara/organization.edn",
  "sourceSha256": "41b167ff33a8392cd18f32628e5500337f20299430962f56b9a522aa9ea7523a",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "TurAnkaraOrganizationRecord"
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
    "objectApiName": "TurAnkaraOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/tur-ankara/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/tur-ankara/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/tur-ankara/organization.edn#root",
      "nameEn": "Ankara Metropolitan Municipality (Ankara Büyükşehir Belediyesi)",
      "officialUrl": "https://www.ankara.bel.tr/",
      "wikidata": "Q3640",
      "headRoleNote": "institutional office title only (Mayor of Ankara Metropolitan Municipality); personal names of current office-holders are intentionally NOT stored",
      "hq": "{\":line-en\":\"Ankara\",\":country\":\"tur\",\":kind\":\"capital\",\":provenance\":\"https://www.wikidata.org/wiki/Q3640\",\":last-verified\":\"2026-07-17\",\":sourcing\":\"authoritative\"}",
      "sourcedFrom": "verified directly (WebFetch/WebSearch) 2026-07-17 -- Ankara has been Turkey's stable capital since 29 October 1923 (replacing Istanbul/Constantinople), with no ongoing ambiguity; Wikidata's P36 for Turkey (Q43) correctly lists Ankara. ankara.bel.tr (the municipality's own portal) returned HTTP 403 on every URL tried (both /meclis/kararlar and a council-decisions news page), so this catalog's entries instead cite the two national founding-charter laws that establish and currently govern Ankara's büyükşehir (metropolitan municipality) status, directly WebFetch/Read-tool-verified against their own text as rendered from mevzuat.gov.tr and the TBMM (Turkish Grand National Assembly) archive."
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
        "Ankara Metropolitan Municipality (Ankara Büyükşehir Belediyesi)"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.ankara.bel.tr/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q3640"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (Mayor of Ankara Metropolitan Municipality); personal names of current office-holders are intentionally NOT stored"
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
              "Ankara"
            ],
            [
              {
                "$edn": "kw",
                "name": "country"
              },
              "tur"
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
              "https://www.wikidata.org/wiki/Q3640"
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
        "verified directly (WebFetch/WebSearch) 2026-07-17 -- Ankara has been Turkey's stable capital since 29 October 1923 (replacing Istanbul/Constantinople), with no ongoing ambiguity; Wikidata's P36 for Turkey (Q43) correctly lists Ankara. ankara.bel.tr (the municipality's own portal) returned HTTP 403 on every URL tried (both /meclis/kararlar and a council-decisions news page), so this catalog's entries instead cite the two national founding-charter laws that establish and currently govern Ankara's büyükşehir (metropolitan municipality) status, directly WebFetch/Read-tool-verified against their own text as rendered from mevzuat.gov.tr and the TBMM (Turkish Grand National Assembly) archive."
      ]
    ]
  }
] as const;
