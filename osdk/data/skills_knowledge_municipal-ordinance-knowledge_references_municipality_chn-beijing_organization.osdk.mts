// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/chn-beijing/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/chn-beijing/organization.edn",
  "sourceSha256": "ed875e455b96d6df46f1c235919ed0b640d4d82bb86e47a4c565b1f4d34c70ed",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ChnBeijingOrganizationRecord"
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
    "ednKey": ":ordinance-database-note",
    "keyKind": "keyword",
    "localName": "ordinance-database-note",
    "osdkProperty": "ordinanceDatabaseNote",
    "occurrences": 1
  },
  {
    "ednKey": ":ordinance-database-url",
    "keyKind": "keyword",
    "localName": "ordinance-database-url",
    "osdkProperty": "ordinanceDatabaseUrl",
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
    "objectApiName": "ChnBeijingOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/chn-beijing/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/chn-beijing/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/chn-beijing/organization.edn#root",
      "nameEn": "Beijing Municipality",
      "nameLocal": "北京市",
      "officialUrl": "https://www.beijing.gov.cn/",
      "ordinanceDatabaseUrl": "https://www.beijing.gov.cn/zhengce/dfxfg/",
      "ordinanceDatabaseNote": "地方性法规 (local regulations) section of 首都之窗, the Beijing municipal government portal — the section both ordinance entries were read from",
      "headRoleNote": "institutional office title only (北京市市长 / Mayor, and 北京市人民代表大会常务委员会 / Standing Committee of the Beijing Municipal People's Congress, which enacts the 地方性法规 catalogued here); personal names of current or past office-holders are intentionally NOT stored",
      "hq": "{\":line-en\":\"Beijing\",\":line-local\":\"北京市\",\":country\":\"chn\",\":kind\":\"direct-administered municipality (直辖市) and national capital\",\":provenance\":\"https://www.beijing.gov.cn/\",\":last-verified\":\"2026-07-27\",\":sourcing\":\"authoritative\"}",
      "sourcedFrom": "verified directly on 2026-07-27 by fetching each cited beijing.gov.cn page over HTTP(S) and reading its rendered text, including the 控制吸烟条例 header line (通过/修正 dates) and the 生活垃圾管理条例 amendment decision's metadata block (发文机构/发文字号/成文日期/实施日期/发布日期)"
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
        "Beijing Municipality"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "北京市"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.beijing.gov.cn/"
      ],
      [
        {
          "$edn": "kw",
          "name": "ordinance-database-url"
        },
        "https://www.beijing.gov.cn/zhengce/dfxfg/"
      ],
      [
        {
          "$edn": "kw",
          "name": "ordinance-database-note"
        },
        "地方性法规 (local regulations) section of 首都之窗, the Beijing municipal government portal — the section both ordinance entries were read from"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (北京市市长 / Mayor, and 北京市人民代表大会常务委员会 / Standing Committee of the Beijing Municipal People's Congress, which enacts the 地方性法规 catalogued here); personal names of current or past office-holders are intentionally NOT stored"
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
              "Beijing"
            ],
            [
              {
                "$edn": "kw",
                "name": "line-local"
              },
              "北京市"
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
              "direct-administered municipality (直辖市) and national capital"
            ],
            [
              {
                "$edn": "kw",
                "name": "provenance"
              },
              "https://www.beijing.gov.cn/"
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
          "name": "sourced-from"
        },
        "verified directly on 2026-07-27 by fetching each cited beijing.gov.cn page over HTTP(S) and reading its rendered text, including the 控制吸烟条例 header line (通过/修正 dates) and the 生活垃圾管理条例 amendment decision's metadata block (发文机构/发文字号/成文日期/实施日期/发布日期)"
      ]
    ]
  }
] as const;
