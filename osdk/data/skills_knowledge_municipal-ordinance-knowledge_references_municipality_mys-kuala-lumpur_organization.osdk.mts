// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/mys-kuala-lumpur/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/mys-kuala-lumpur/organization.edn",
  "sourceSha256": "8b3f187c7dce72aeb18b41105d7e539d9a8adf215fa52dfbba8c71a45e94848c",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "MysKualaLumpurOrganizationRecord"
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
    "objectApiName": "MysKualaLumpurOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/mys-kuala-lumpur/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/mys-kuala-lumpur/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/mys-kuala-lumpur/organization.edn#root",
      "nameEn": "Kuala Lumpur City Hall (Dewan Bandaraya Kuala Lumpur, DBKL)",
      "officialUrl": "https://www.dbkl.gov.my/en",
      "wikidata": "Q1865",
      "headRoleNote": "institutional office title only (Mayor of Kuala Lumpur / Yang di-Pertua Bandaraya); personal names of current office-holders are intentionally NOT stored",
      "hq": "{\":line-en\":\"Kuala Lumpur\",\":country\":\"mys\",\":kind\":\"capital\",\":provenance\":\"https://www.wikidata.org/wiki/Q1865\",\":last-verified\":\"2026-07-17\",\":sourcing\":\"authoritative\"}",
      "sourcedFrom": "verified directly (WebFetch/WebSearch) 2026-07-17 -- Malaysia operates a stable, SETTLED dual-capital arrangement (unlike Egypt/Indonesia's ongoing transitions): Kuala Lumpur remains the constitutional/national/royal capital (seat of the Yang di-Pertuan Agong and Parliament) per Article 154 of the Federal Constitution, while Putrajaya has been the separate administrative/judicial capital since 1999/2003 -- this arrangement has been stable for over two decades, not an unresolved transition, and Wikidata's P36 for Malaysia correctly lists Kuala Lumpur. Both catalog entries directly confirmed by reading official 'Laws of Malaysia' government reprints (published by the Commissioner of Law Revision, Malaysia) hosted at simplymalaysia.wordpress.com via the Read-tool saved-path fallback."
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
        "Kuala Lumpur City Hall (Dewan Bandaraya Kuala Lumpur, DBKL)"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.dbkl.gov.my/en"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q1865"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (Mayor of Kuala Lumpur / Yang di-Pertua Bandaraya); personal names of current office-holders are intentionally NOT stored"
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
              "Kuala Lumpur"
            ],
            [
              {
                "$edn": "kw",
                "name": "country"
              },
              "mys"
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
              "https://www.wikidata.org/wiki/Q1865"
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
        "verified directly (WebFetch/WebSearch) 2026-07-17 -- Malaysia operates a stable, SETTLED dual-capital arrangement (unlike Egypt/Indonesia's ongoing transitions): Kuala Lumpur remains the constitutional/national/royal capital (seat of the Yang di-Pertuan Agong and Parliament) per Article 154 of the Federal Constitution, while Putrajaya has been the separate administrative/judicial capital since 1999/2003 -- this arrangement has been stable for over two decades, not an unresolved transition, and Wikidata's P36 for Malaysia correctly lists Kuala Lumpur. Both catalog entries directly confirmed by reading official 'Laws of Malaysia' government reprints (published by the Commissioner of Law Revision, Malaysia) hosted at simplymalaysia.wordpress.com via the Read-tool saved-path fallback."
      ]
    ]
  }
] as const;
