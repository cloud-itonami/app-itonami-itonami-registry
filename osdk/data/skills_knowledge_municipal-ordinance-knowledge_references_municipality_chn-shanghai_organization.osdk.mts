// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/chn-shanghai/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/chn-shanghai/organization.edn",
  "sourceSha256": "557fb46702761c75b5d017cd6af9195345a9274b7856d69bb67d8b9abee13b55",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ChnShanghaiOrganizationRecord"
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
    "ednKey": ":enacting-body-note",
    "keyKind": "keyword",
    "localName": "enacting-body-note",
    "osdkProperty": "enactingBodyNote",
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
    "ednKey": ":line-local",
    "keyKind": "keyword",
    "localName": "line-local",
    "osdkProperty": "lineLocal",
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
    "ednKey": ":ordinance-source-note",
    "keyKind": "keyword",
    "localName": "ordinance-source-note",
    "osdkProperty": "ordinanceSourceNote",
    "occurrences": 1
  },
  {
    "ednKey": ":ordinance-source-url",
    "keyKind": "keyword",
    "localName": "ordinance-source-url",
    "osdkProperty": "ordinanceSourceUrl",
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
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ChnShanghaiOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/chn-shanghai/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/chn-shanghai/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/chn-shanghai/organization.edn#root",
      "nameEn": "Shanghai Municipality",
      "nameLocal": "上海市",
      "officialUrl": "https://www.shanghai.gov.cn/",
      "ordinanceSourceUrl": "https://cgzf.sh.gov.cn/channel_89/",
      "ordinanceSourceNote": "法律法规 section of 上海市城市管理行政执法局 (Shanghai Municipal Administration of Urban Management Enforcement) — the municipal body whose site hosts both texts cited here, including the official PDF of 生活垃圾管理条例",
      "headRoleNote": "institutional office title only (上海市市长 / Mayor, 上海市人民代表大会 and its 常务委员会 / the Shanghai Municipal People's Congress and its Standing Committee, which enact the 地方性法规 catalogued here); personal names of current or past office-holders are intentionally NOT stored",
      "hq": "{\":line-en\":\"Shanghai\",\":line-local\":\"上海市\",\":country\":\"chn\",\":kind\":\"direct-administered municipality (直辖市)\",\":provenance\":\"https://www.shanghai.gov.cn/\",\":last-verified\":\"2026-07-27\",\":sourcing\":\"authoritative\"}",
      "enactingBodyNote": "生活垃圾管理条例 was passed by the FULL 上海市第十五届人民代表大会第二次会议, not its Standing Committee — the ordinance's own header line says so, and that distinction is preserved in :ordinance/number rather than flattened to 常务委员会",
      "sourcedFrom": "verified directly on 2026-07-27: the 生活垃圾管理条例 PDF was downloaded from cgzf.sh.gov.cn and its first and last pages read (header 通过 clause + 第六十五条 施行 clause); the 公共场所控制吸烟条例 page was fetched from the same host and its header line and 第一条 read"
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
        "Shanghai Municipality"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "上海市"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.shanghai.gov.cn/"
      ],
      [
        {
          "$edn": "kw",
          "name": "ordinance-source-url"
        },
        "https://cgzf.sh.gov.cn/channel_89/"
      ],
      [
        {
          "$edn": "kw",
          "name": "ordinance-source-note"
        },
        "法律法规 section of 上海市城市管理行政执法局 (Shanghai Municipal Administration of Urban Management Enforcement) — the municipal body whose site hosts both texts cited here, including the official PDF of 生活垃圾管理条例"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (上海市市长 / Mayor, 上海市人民代表大会 and its 常务委员会 / the Shanghai Municipal People's Congress and its Standing Committee, which enact the 地方性法规 catalogued here); personal names of current or past office-holders are intentionally NOT stored"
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
              "Shanghai"
            ],
            [
              {
                "$edn": "kw",
                "name": "line-local"
              },
              "上海市"
            ],
            [
              {
                "$edn": "kw",
                "name": "country"
              },
              "chn"
            ],
            [
              {
                "$edn": "kw",
                "name": "kind"
              },
              "direct-administered municipality (直辖市)"
            ],
            [
              {
                "$edn": "kw",
                "name": "provenance"
              },
              "https://www.shanghai.gov.cn/"
            ],
            [
              {
                "$edn": "kw",
                "name": "last-verified"
              },
              "2026-07-27"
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
          "name": "enacting-body-note"
        },
        "生活垃圾管理条例 was passed by the FULL 上海市第十五届人民代表大会第二次会议, not its Standing Committee — the ordinance's own header line says so, and that distinction is preserved in :ordinance/number rather than flattened to 常务委员会"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "verified directly on 2026-07-27: the 生活垃圾管理条例 PDF was downloaded from cgzf.sh.gov.cn and its first and last pages read (header 通过 clause + 第六十五条 施行 clause); the 公共场所控制吸烟条例 page was fetched from the same host and its header line and 第一条 read"
      ]
    ]
  }
] as const;
