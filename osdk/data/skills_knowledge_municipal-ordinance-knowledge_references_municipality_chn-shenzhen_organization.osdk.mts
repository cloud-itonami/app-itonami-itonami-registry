// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/chn-shenzhen/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/chn-shenzhen/organization.edn",
  "sourceSha256": "bb071c9140bfc946e30ae40aacc3478b2516192dbbb2a49e17f7bdf1f0385a4b",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ChnShenzhenOrganizationRecord"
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
    "ednKey": ":legislative-note",
    "keyKind": "keyword",
    "localName": "legislative-note",
    "osdkProperty": "legislativeNote",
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
    "ednKey": ":provenance",
    "keyKind": "keyword",
    "localName": "provenance",
    "osdkProperty": "provenance",
    "occurrences": 1
  },
  {
    "ednKey": ":source-hosts-note",
    "keyKind": "keyword",
    "localName": "source-hosts-note",
    "osdkProperty": "sourceHostsNote",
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
    "objectApiName": "ChnShenzhenOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/chn-shenzhen/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/chn-shenzhen/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/chn-shenzhen/organization.edn#root",
      "nameEn": "Shenzhen Municipality",
      "nameLocal": "深圳市",
      "officialUrl": "https://www.sz.gov.cn/",
      "legislativeNote": "Shenzhen holds Special Economic Zone legislative power (first SEZ, May 1980) and enacts 经济特区法规 that take effect without provincial approval; it ALSO enacts 地方性法规 as a 较大的市, which require 广东省人民代表大会常务委员会 approval before taking effect. Both instrument types are represented in this repo's catalog.",
      "headRoleNote": "institutional office title only (深圳市市长 / Mayor, 深圳市人民代表大会常务委员会 / Standing Committee of the Shenzhen Municipal People's Congress, and 广东省人民代表大会常务委员会 / the provincial standing committee that approves 地方性法规); personal names of current or past office-holders are intentionally NOT stored",
      "hq": "{\":line-en\":\"Shenzhen\",\":line-local\":\"深圳市\",\":country\":\"chn\",\":kind\":\"sub-provincial city in Guangdong Province; China's first Special Economic Zone (May 1980)\",\":provenance\":\"https://www.sz.gov.cn/\",\":last-verified\":\"2026-07-27\",\":sourcing\":\"authoritative\"}",
      "sourceHostsNote": "Two DIFFERENT official hosts were used and the difference is recorded in :ordinance/url-provenance. cgj.sz.gov.cn is 深圳市城市管理和综合执法局, a municipal body. www.szns.gov.cn is 深圳市南山区人民政府, a DISTRICT government on its OWN domain — szns.gov.cn is not a subdomain of sz.gov.cn, and a test asserts that so the two are never conflated.",
      "sourcedFrom": "verified directly on 2026-07-27 by fetching each cited page and reading its rendered text: the 生活垃圾分类管理条例 announcement (公告第一九九号, incl. the Guangdong approval clause) from cgj.sz.gov.cn, and the 深圳经济特区控制吸烟条例 header line (通过/修订/两次修正) from www.szns.gov.cn"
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
        "Shenzhen Municipality"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "深圳市"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.sz.gov.cn/"
      ],
      [
        {
          "$edn": "kw",
          "name": "legislative-note"
        },
        "Shenzhen holds Special Economic Zone legislative power (first SEZ, May 1980) and enacts 经济特区法规 that take effect without provincial approval; it ALSO enacts 地方性法规 as a 较大的市, which require 广东省人民代表大会常务委员会 approval before taking effect. Both instrument types are represented in this repo's catalog."
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (深圳市市长 / Mayor, 深圳市人民代表大会常务委员会 / Standing Committee of the Shenzhen Municipal People's Congress, and 广东省人民代表大会常务委员会 / the provincial standing committee that approves 地方性法规); personal names of current or past office-holders are intentionally NOT stored"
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
              "Shenzhen"
            ],
            [
              {
                "$edn": "kw",
                "name": "line-local"
              },
              "深圳市"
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
              "sub-provincial city in Guangdong Province; China's first Special Economic Zone (May 1980)"
            ],
            [
              {
                "$edn": "kw",
                "name": "provenance"
              },
              "https://www.sz.gov.cn/"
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
          "name": "source-hosts-note"
        },
        "Two DIFFERENT official hosts were used and the difference is recorded in :ordinance/url-provenance. cgj.sz.gov.cn is 深圳市城市管理和综合执法局, a municipal body. www.szns.gov.cn is 深圳市南山区人民政府, a DISTRICT government on its OWN domain — szns.gov.cn is not a subdomain of sz.gov.cn, and a test asserts that so the two are never conflated."
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "verified directly on 2026-07-27 by fetching each cited page and reading its rendered text: the 生活垃圾分类管理条例 announcement (公告第一九九号, incl. the Guangdong approval clause) from cgj.sz.gov.cn, and the 深圳经济特区控制吸烟条例 header line (通过/修订/两次修正) from www.szns.gov.cn"
      ]
    ]
  }
] as const;
