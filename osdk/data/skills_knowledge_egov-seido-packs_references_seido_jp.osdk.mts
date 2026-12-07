// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/egov-seido-packs/references/seido/jp.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/egov-seido-packs/references/seido/jp.edn",
  "sourceSha256": "8277259d897b266a06651e45485120a8704964f0f8f9c51f02359b93750bef28",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "SeidoJpRecord",
  "SeidoJpPackProceduresItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":anchor",
    "keyKind": "keyword",
    "localName": "anchor",
    "osdkProperty": "anchor",
    "occurrences": 4
  },
  {
    "ednKey": ":api",
    "keyKind": "keyword",
    "localName": "api",
    "osdkProperty": "api",
    "occurrences": 4
  },
  {
    "ednKey": ":applies-when",
    "keyKind": "keyword",
    "localName": "applies-when",
    "osdkProperty": "appliesWhen",
    "occurrences": 4
  },
  {
    "ednKey": ":days",
    "keyKind": "keyword",
    "localName": "days",
    "osdkProperty": "days",
    "occurrences": 3
  },
  {
    "ednKey": ":deadline",
    "keyKind": "keyword",
    "localName": "deadline",
    "osdkProperty": "deadline",
    "occurrences": 4
  },
  {
    "ednKey": ":fixture",
    "keyKind": "keyword",
    "localName": "fixture",
    "osdkProperty": "fixture",
    "occurrences": 2
  },
  {
    "ednKey": ":in-force-from",
    "keyKind": "keyword",
    "localName": "in-force-from",
    "osdkProperty": "inForceFrom",
    "occurrences": 4
  },
  {
    "ednKey": ":issuer",
    "keyKind": "keyword",
    "localName": "issuer",
    "osdkProperty": "issuer",
    "occurrences": 4
  },
  {
    "ednKey": ":jp.fixture/city-a",
    "keyKind": "keyword",
    "namespace": "jp.fixture",
    "localName": "city-a",
    "osdkProperty": "jpFixtureCityA",
    "occurrences": 1
  },
  {
    "ednKey": ":jp.fixture/city-b",
    "keyKind": "keyword",
    "namespace": "jp.fixture",
    "localName": "city-b",
    "osdkProperty": "jpFixtureCityB",
    "occurrences": 1
  },
  {
    "ednKey": ":jp.law/jumin-22",
    "keyKind": "keyword",
    "namespace": "jp.law",
    "localName": "jumin-22",
    "osdkProperty": "jpLawJumin22",
    "occurrences": 1
  },
  {
    "ednKey": ":jp.law/jumin-23",
    "keyKind": "keyword",
    "namespace": "jp.law",
    "localName": "jumin-23",
    "osdkProperty": "jpLawJumin23",
    "occurrences": 1
  },
  {
    "ednKey": ":jp.law/jumin-24",
    "keyKind": "keyword",
    "namespace": "jp.law",
    "localName": "jumin-24",
    "osdkProperty": "jpLawJumin24",
    "occurrences": 1
  },
  {
    "ednKey": ":jp.law/kaisha-915",
    "keyKind": "keyword",
    "namespace": "jp.law",
    "localName": "kaisha-915",
    "osdkProperty": "jpLawKaisha915",
    "occurrences": 1
  },
  {
    "ednKey": ":kind",
    "keyKind": "keyword",
    "localName": "kind",
    "osdkProperty": "kind",
    "occurrences": 4
  },
  {
    "ednKey": ":law-revision-id",
    "keyKind": "keyword",
    "localName": "law-revision-id",
    "osdkProperty": "lawRevisionId",
    "occurrences": 4
  },
  {
    "ednKey": ":name",
    "keyKind": "keyword",
    "localName": "name",
    "osdkProperty": "name",
    "occurrences": 2
  },
  {
    "ednKey": ":pack/checked-on",
    "keyKind": "keyword",
    "namespace": "pack",
    "localName": "checked-on",
    "osdkProperty": "packCheckedOn",
    "occurrences": 1
  },
  {
    "ednKey": ":pack/id",
    "keyKind": "keyword",
    "namespace": "pack",
    "localName": "id",
    "osdkProperty": "packId",
    "occurrences": 1
  },
  {
    "ednKey": ":pack/jurisdiction",
    "keyKind": "keyword",
    "namespace": "pack",
    "localName": "jurisdiction",
    "osdkProperty": "packJurisdiction",
    "occurrences": 1
  },
  {
    "ednKey": ":pack/language",
    "keyKind": "keyword",
    "namespace": "pack",
    "localName": "language",
    "osdkProperty": "packLanguage",
    "occurrences": 1
  },
  {
    "ednKey": ":pack/procedures",
    "keyKind": "keyword",
    "namespace": "pack",
    "localName": "procedures",
    "osdkProperty": "packProcedures",
    "occurrences": 1
  },
  {
    "ednKey": ":pack/requires-subdivision",
    "keyKind": "keyword",
    "namespace": "pack",
    "localName": "requires-subdivision",
    "osdkProperty": "packRequiresSubdivision",
    "occurrences": 1
  },
  {
    "ednKey": ":pack/review-by",
    "keyKind": "keyword",
    "namespace": "pack",
    "localName": "review-by",
    "osdkProperty": "packReviewBy",
    "occurrences": 1
  },
  {
    "ednKey": ":pack/sources",
    "keyKind": "keyword",
    "namespace": "pack",
    "localName": "sources",
    "osdkProperty": "packSources",
    "occurrences": 1
  },
  {
    "ednKey": ":pack/subdivisions",
    "keyKind": "keyword",
    "namespace": "pack",
    "localName": "subdivisions",
    "osdkProperty": "packSubdivisions",
    "occurrences": 1
  },
  {
    "ednKey": ":pack/version",
    "keyKind": "keyword",
    "namespace": "pack",
    "localName": "version",
    "osdkProperty": "packVersion",
    "occurrences": 1
  },
  {
    "ednKey": ":procedure/id",
    "keyKind": "keyword",
    "namespace": "procedure",
    "localName": "id",
    "osdkProperty": "procedureId",
    "occurrences": 4
  },
  {
    "ednKey": ":procedure/title",
    "keyKind": "keyword",
    "namespace": "procedure",
    "localName": "title",
    "osdkProperty": "procedureTitle",
    "occurrences": 4
  },
  {
    "ednKey": ":retrieved-on",
    "keyKind": "keyword",
    "localName": "retrieved-on",
    "osdkProperty": "retrievedOn",
    "occurrences": 4
  },
  {
    "ednKey": ":review/reviewed-on",
    "keyKind": "keyword",
    "namespace": "review",
    "localName": "reviewed-on",
    "osdkProperty": "reviewReviewedOn",
    "occurrences": 1
  },
  {
    "ednKey": ":review/reviewer",
    "keyKind": "keyword",
    "namespace": "review",
    "localName": "reviewer",
    "osdkProperty": "reviewReviewer",
    "occurrences": 1
  },
  {
    "ednKey": ":review/status",
    "keyKind": "keyword",
    "namespace": "review",
    "localName": "status",
    "osdkProperty": "reviewStatus",
    "occurrences": 1
  },
  {
    "ednKey": ":sha256",
    "keyKind": "keyword",
    "localName": "sha256",
    "osdkProperty": "sha256",
    "occurrences": 4
  },
  {
    "ednKey": ":sources",
    "keyKind": "keyword",
    "localName": "sources",
    "osdkProperty": "sources",
    "occurrences": 4
  },
  {
    "ednKey": ":subject",
    "keyKind": "keyword",
    "localName": "subject",
    "osdkProperty": "subject",
    "occurrences": 4
  },
  {
    "ednKey": ":submit-to",
    "keyKind": "keyword",
    "localName": "submit-to",
    "osdkProperty": "submitTo",
    "occurrences": 4
  },
  {
    "ednKey": ":title",
    "keyKind": "keyword",
    "localName": "title",
    "osdkProperty": "title",
    "occurrences": 4
  },
  {
    "ednKey": ":unknowns",
    "keyKind": "keyword",
    "localName": "unknowns",
    "osdkProperty": "unknowns",
    "occurrences": 1
  },
  {
    "ednKey": ":url",
    "keyKind": "keyword",
    "localName": "url",
    "osdkProperty": "url",
    "occurrences": 4
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "SeidoJpRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/egov-seido-packs/references/seido/jp.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/egov-seido-packs/references/seido/jp.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/egov-seido-packs/references/seido/jp.edn#root",
      "packId": ":jp/residence-and-corporate-address",
      "packVersion": "2026.11.18-1",
      "packJurisdiction": "[\":jp\"]",
      "packLanguage": ":ja",
      "packRequiresSubdivision": false,
      "packSubdivisions": "{\":jp.fixture/city-a\":{\":name\":\"架空市A（テスト用・実在しない）\",\":fixture\":true},\":jp.fixture/city-b\":{\":name\":\"架空市B（テスト用・実在しない）\",\":fixture\":true}}",
      "packCheckedOn": "2026-11-18",
      "packReviewBy": "2027-02-18",
      "reviewStatus": ":unreviewed",
      "reviewReviewer": "",
      "reviewReviewedOn": "",
      "packSources": "{\":jp.law/jumin-22\":{\":title\":\"住民基本台帳法 第22条（転入届）\",\":issuer\":\"e-Gov 法令検索（デジタル庁）\",\":url\":\"https://laws.e-gov.go.jp/law/342AC0000000081\",\":api\":\"https://laws.e-gov.go.jp/api/2/law_data/342AC0000000081?law_full_text_format=json&elm=MainProvision-Article_22\",\":law-revision-id\":\"342AC0000000081_20261024_508AC0000000066\",\":in-force-from\":\"2026-10-24\",\":retrieved-on\":\"2026-11-18\",\":sha256\":\"4fcd8ce5cb628859634e33ac4c64fe14c2a9f768caf7a72d4395ed83d21ccd2b\"},\":jp.law/jumin-23\":{\":title\":\"住民基本台帳法 第23条（転居届）\",\":issuer\":\"e-Gov 法令検索（デジタル庁）\",\":url\":\"https://laws.e-gov.go.jp/law/342AC0000000081\",\":api\":\"https://laws.e-gov.go.jp/api/2/law_data/342AC0000000081?law_full_text_format=json&elm=MainProvision-Article_23\",\":law-revision-id\":\"342AC0000000081_20261024_508AC0000000066\",\":in-force-from\":\"2026-10-24\",\":retrieved-on\":\"2026-11-18\",\":sha256\":\"04a5056658bf91d0d65e169f9afd340854aa8460ed8b22baa8fd98926094cb1f\"},\":jp.law/jumin-24\":{\":title\":\"住民基本台帳法 第24条（転出届）\",\":issuer\":\"e-Gov 法令検索（デジタル庁）\",\":url\":\"https://laws.e-gov.go.jp/law/342AC0000000081\",\":api\":\"https://laws.e-gov.go.jp/api/2/law_data/342AC0000000081?law_full_text_format=json&elm=MainProvision-Article_24\",\":law-revision-id\":\"342AC0000000081_20261024_508AC0000000066\",\":in-force-from\":\"2026-10-24\",\":retrieved-on\":\"2026-11-18\",\":sha256\":\"0b2692450e352983aa517f667e46c6935e206468b3cec92c735ef306121570da\"},\":jp.law/kaisha-915\":{\":title\":\"会社法 第915条（変更の登記）\",\":issuer\":\"e-Gov 法令検索（デジタル庁）\",\":url\":\"https://laws.e-gov.go.jp/law/417AC0000000086\",\":api\":\"https://laws.e-gov.go.jp/api/2/law_data/417AC0000000086?law_full_text_format=json&elm=MainProvision-Article_915\",\":law-revision-id\":\"417AC0000000086_20260812_508AC0000000064\",\":in-force-from\":\"2026-08-12\",\":retrieved-on\":\"2026-11-18\",\":sha256\":\"48bdca4c76f3685e4463760d511a9cb9aae5d5c981d6b4ee03b57501aab6321a\"}}",
      "packProcedures": "[{\":procedure/id\":\":jp/tenshutsu-todoke\",\":procedure/title\":\"転出届\",\":subject\":\":person\",\":applies-when\":\":move-between-municipalities\",\":deadline\":{\":kind\":\":before\",\":anchor\":\":moved-on\"},\":submit-to\":\":from-municipality\",\":sources\":[\":jp.law/jumin-24\"]},{\":procedure/id\":\":jp/tennyu-todoke\",\":procedure/title\":\"転入届\",\":subject\":\":person\",\":applies-when\":\":move-between-municipalities\",\":deadline\":{\":kind\":\":within-days\",\":days\":14,\":anchor\":\":moved-on\"},\":submit-to\":\":to-municipality\",\":sources\":[\":jp.law/jumin-22\"]},{\":procedure/id\":\":jp/tenkyo-todoke\",\":procedure/title\":\"転居届\",\":subject\":\":person\",\":applies-when\":\":move-within-municipality\",\":deadline\":{\":kind\":\":within-days\",\":days\":14,\":anchor\":\":moved-on\"},\":submit-to\":\":to-municipality\",\":sources\":[\":jp.law/jumin-23\"]},{\":procedure/id\":\":jp/honten-iten-toki\",\":procedure/title\":\"本店移転の変更登記\",\":subject\":\":kabushiki-kaisha\",\":applies-when\":\":head-office-move\",\":deadline\":{\":kind\":\":within-days\",\":days\":14,\":anchor\":\":moved-on\"},\":submit-to\":\":registry-office\",\":unknowns\":[\":jp/honten-iten-across-registry-offices\"],\":sources\":[\":jp.law/kaisha-915\"]}]"
    }
  },
  {
    "objectApiName": "SeidoJpPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/egov-seido-packs/references/seido/jp.edn#:pack/procedures[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/egov-seido-packs/references/seido/jp.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/egov-seido-packs/references/seido/jp.edn#:pack/procedures[0]",
      "procedureId": ":jp/tenshutsu-todoke",
      "procedureTitle": "転出届",
      "subject": ":person",
      "appliesWhen": ":move-between-municipalities",
      "deadline": "{\":kind\":\":before\",\":anchor\":\":moved-on\"}",
      "submitTo": ":from-municipality",
      "sources": "[\":jp.law/jumin-24\"]",
      "unknowns": ""
    }
  },
  {
    "objectApiName": "SeidoJpPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/egov-seido-packs/references/seido/jp.edn#:pack/procedures[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/egov-seido-packs/references/seido/jp.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/egov-seido-packs/references/seido/jp.edn#:pack/procedures[1]",
      "procedureId": ":jp/tennyu-todoke",
      "procedureTitle": "転入届",
      "subject": ":person",
      "appliesWhen": ":move-between-municipalities",
      "deadline": "{\":kind\":\":within-days\",\":days\":14,\":anchor\":\":moved-on\"}",
      "submitTo": ":to-municipality",
      "sources": "[\":jp.law/jumin-22\"]",
      "unknowns": ""
    }
  },
  {
    "objectApiName": "SeidoJpPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/egov-seido-packs/references/seido/jp.edn#:pack/procedures[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/egov-seido-packs/references/seido/jp.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/egov-seido-packs/references/seido/jp.edn#:pack/procedures[2]",
      "procedureId": ":jp/tenkyo-todoke",
      "procedureTitle": "転居届",
      "subject": ":person",
      "appliesWhen": ":move-within-municipality",
      "deadline": "{\":kind\":\":within-days\",\":days\":14,\":anchor\":\":moved-on\"}",
      "submitTo": ":to-municipality",
      "sources": "[\":jp.law/jumin-23\"]",
      "unknowns": ""
    }
  },
  {
    "objectApiName": "SeidoJpPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/egov-seido-packs/references/seido/jp.edn#:pack/procedures[3]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/egov-seido-packs/references/seido/jp.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/egov-seido-packs/references/seido/jp.edn#:pack/procedures[3]",
      "procedureId": ":jp/honten-iten-toki",
      "procedureTitle": "本店移転の変更登記",
      "subject": ":kabushiki-kaisha",
      "appliesWhen": ":head-office-move",
      "deadline": "{\":kind\":\":within-days\",\":days\":14,\":anchor\":\":moved-on\"}",
      "submitTo": ":registry-office",
      "sources": "[\":jp.law/kaisha-915\"]",
      "unknowns": "[\":jp/honten-iten-across-registry-offices\"]"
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
          "ns": "pack",
          "name": "id"
        },
        {
          "$edn": "kw",
          "ns": "jp",
          "name": "residence-and-corporate-address"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "pack",
          "name": "version"
        },
        "2026.11.18-1"
      ],
      [
        {
          "$edn": "kw",
          "ns": "pack",
          "name": "jurisdiction"
        },
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "kw",
              "name": "jp"
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "pack",
          "name": "language"
        },
        {
          "$edn": "kw",
          "name": "ja"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "pack",
          "name": "requires-subdivision"
        },
        false
      ],
      [
        {
          "$edn": "kw",
          "ns": "pack",
          "name": "subdivisions"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "jp.fixture",
                "name": "city-a"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "name"
                    },
                    "架空市A（テスト用・実在しない）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "fixture"
                    },
                    true
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "jp.fixture",
                "name": "city-b"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "name"
                    },
                    "架空市B（テスト用・実在しない）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "fixture"
                    },
                    true
                  ]
                ]
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "pack",
          "name": "checked-on"
        },
        "2026-11-18"
      ],
      [
        {
          "$edn": "kw",
          "ns": "pack",
          "name": "review-by"
        },
        "2027-02-18"
      ],
      [
        {
          "$edn": "kw",
          "ns": "review",
          "name": "status"
        },
        {
          "$edn": "kw",
          "name": "unreviewed"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "review",
          "name": "reviewer"
        },
        null
      ],
      [
        {
          "$edn": "kw",
          "ns": "review",
          "name": "reviewed-on"
        },
        null
      ],
      [
        {
          "$edn": "kw",
          "ns": "pack",
          "name": "sources"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "jp.law",
                "name": "jumin-22"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "住民基本台帳法 第22条（転入届）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "e-Gov 法令検索（デジタル庁）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://laws.e-gov.go.jp/law/342AC0000000081"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "api"
                    },
                    "https://laws.e-gov.go.jp/api/2/law_data/342AC0000000081?law_full_text_format=json&elm=MainProvision-Article_22"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "law-revision-id"
                    },
                    "342AC0000000081_20261024_508AC0000000066"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "in-force-from"
                    },
                    "2026-10-24"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    "2026-11-18"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    "4fcd8ce5cb628859634e33ac4c64fe14c2a9f768caf7a72d4395ed83d21ccd2b"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "jp.law",
                "name": "jumin-23"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "住民基本台帳法 第23条（転居届）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "e-Gov 法令検索（デジタル庁）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://laws.e-gov.go.jp/law/342AC0000000081"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "api"
                    },
                    "https://laws.e-gov.go.jp/api/2/law_data/342AC0000000081?law_full_text_format=json&elm=MainProvision-Article_23"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "law-revision-id"
                    },
                    "342AC0000000081_20261024_508AC0000000066"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "in-force-from"
                    },
                    "2026-10-24"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    "2026-11-18"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    "04a5056658bf91d0d65e169f9afd340854aa8460ed8b22baa8fd98926094cb1f"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "jp.law",
                "name": "jumin-24"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "住民基本台帳法 第24条（転出届）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "e-Gov 法令検索（デジタル庁）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://laws.e-gov.go.jp/law/342AC0000000081"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "api"
                    },
                    "https://laws.e-gov.go.jp/api/2/law_data/342AC0000000081?law_full_text_format=json&elm=MainProvision-Article_24"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "law-revision-id"
                    },
                    "342AC0000000081_20261024_508AC0000000066"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "in-force-from"
                    },
                    "2026-10-24"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    "2026-11-18"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    "0b2692450e352983aa517f667e46c6935e206468b3cec92c735ef306121570da"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "jp.law",
                "name": "kaisha-915"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "会社法 第915条（変更の登記）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "e-Gov 法令検索（デジタル庁）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://laws.e-gov.go.jp/law/417AC0000000086"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "api"
                    },
                    "https://laws.e-gov.go.jp/api/2/law_data/417AC0000000086?law_full_text_format=json&elm=MainProvision-Article_915"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "law-revision-id"
                    },
                    "417AC0000000086_20260812_508AC0000000064"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "in-force-from"
                    },
                    "2026-08-12"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    "2026-11-18"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    "48bdca4c76f3685e4463760d511a9cb9aae5d5c981d6b4ee03b57501aab6321a"
                  ]
                ]
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "pack",
          "name": "procedures"
        },
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "id"
                  },
                  {
                    "$edn": "kw",
                    "ns": "jp",
                    "name": "tenshutsu-todoke"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "転出届"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "subject"
                  },
                  {
                    "$edn": "kw",
                    "name": "person"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "applies-when"
                  },
                  {
                    "$edn": "kw",
                    "name": "move-between-municipalities"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "deadline"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "kind"
                        },
                        {
                          "$edn": "kw",
                          "name": "before"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "anchor"
                        },
                        {
                          "$edn": "kw",
                          "name": "moved-on"
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "submit-to"
                  },
                  {
                    "$edn": "kw",
                    "name": "from-municipality"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sources"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "jp.law",
                        "name": "jumin-24"
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "id"
                  },
                  {
                    "$edn": "kw",
                    "ns": "jp",
                    "name": "tennyu-todoke"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "転入届"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "subject"
                  },
                  {
                    "$edn": "kw",
                    "name": "person"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "applies-when"
                  },
                  {
                    "$edn": "kw",
                    "name": "move-between-municipalities"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "deadline"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "kind"
                        },
                        {
                          "$edn": "kw",
                          "name": "within-days"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "days"
                        },
                        14
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "anchor"
                        },
                        {
                          "$edn": "kw",
                          "name": "moved-on"
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "submit-to"
                  },
                  {
                    "$edn": "kw",
                    "name": "to-municipality"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sources"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "jp.law",
                        "name": "jumin-22"
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "id"
                  },
                  {
                    "$edn": "kw",
                    "ns": "jp",
                    "name": "tenkyo-todoke"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "転居届"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "subject"
                  },
                  {
                    "$edn": "kw",
                    "name": "person"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "applies-when"
                  },
                  {
                    "$edn": "kw",
                    "name": "move-within-municipality"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "deadline"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "kind"
                        },
                        {
                          "$edn": "kw",
                          "name": "within-days"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "days"
                        },
                        14
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "anchor"
                        },
                        {
                          "$edn": "kw",
                          "name": "moved-on"
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "submit-to"
                  },
                  {
                    "$edn": "kw",
                    "name": "to-municipality"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sources"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "jp.law",
                        "name": "jumin-23"
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "id"
                  },
                  {
                    "$edn": "kw",
                    "ns": "jp",
                    "name": "honten-iten-toki"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "本店移転の変更登記"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "subject"
                  },
                  {
                    "$edn": "kw",
                    "name": "kabushiki-kaisha"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "applies-when"
                  },
                  {
                    "$edn": "kw",
                    "name": "head-office-move"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "deadline"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "kind"
                        },
                        {
                          "$edn": "kw",
                          "name": "within-days"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "days"
                        },
                        14
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "anchor"
                        },
                        {
                          "$edn": "kw",
                          "name": "moved-on"
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "submit-to"
                  },
                  {
                    "$edn": "kw",
                    "name": "registry-office"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unknowns"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "jp",
                        "name": "honten-iten-across-registry-offices"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sources"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "jp.law",
                        "name": "kaisha-915"
                      }
                    ]
                  }
                ]
              ]
            }
          ]
        }
      ]
    ]
  }
] as const;
