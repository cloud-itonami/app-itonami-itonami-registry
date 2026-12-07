// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/2910-chn-caam/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/2910-chn-caam/organization.edn",
  "sourceSha256": "478c7f8bcba35ca23e04da840aae28ac05e3f4310fcb806cfb9a961d889ca039",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj2910ChnCaamOrganizationRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":abbreviation",
    "keyKind": "keyword",
    "localName": "abbreviation",
    "osdkProperty": "abbreviation",
    "occurrences": 1
  },
  {
    "ednKey": ":business-scope",
    "keyKind": "keyword",
    "localName": "business-scope",
    "osdkProperty": "businessScope",
    "occurrences": 1
  },
  {
    "ednKey": ":country",
    "keyKind": "keyword",
    "localName": "country",
    "osdkProperty": "country",
    "occurrences": 2
  },
  {
    "ednKey": ":established-date",
    "keyKind": "keyword",
    "localName": "established-date",
    "osdkProperty": "establishedDate",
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
    "ednKey": ":international-membership",
    "keyKind": "keyword",
    "localName": "international-membership",
    "osdkProperty": "internationalMembership",
    "occurrences": 1
  },
  {
    "ednKey": ":isic",
    "keyKind": "keyword",
    "localName": "isic",
    "osdkProperty": "isic",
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
    "ednKey": ":legal-form",
    "keyKind": "keyword",
    "localName": "legal-form",
    "osdkProperty": "legalForm",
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
    "ednKey": ":member-count",
    "keyKind": "keyword",
    "localName": "member-count",
    "osdkProperty": "memberCount",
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
    "ednKey": ":nature",
    "keyKind": "keyword",
    "localName": "nature",
    "osdkProperty": "nature",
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
    "ednKey": ":structure",
    "keyKind": "keyword",
    "localName": "structure",
    "osdkProperty": "structure",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "Obj2910ChnCaamOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/2910-chn-caam/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/2910-chn-caam/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/2910-chn-caam/organization.edn#root",
      "nameEn": "China Association of Automobile Manufacturers",
      "nameLocal": "中国汽车工业协会",
      "abbreviation": "CAAM",
      "legalForm": "社会团体法人 (social-organization legal person), 经中华人民共和国民政部批准",
      "nature": "自律性、非营利性的社会团体 (self-regulatory, non-profit social organization)",
      "officialUrl": "http://www.caam.org.cn/",
      "isic": "2910",
      "country": "CHN",
      "establishedDate": "1990-01-01",
      "hq": "{\":line-en\":\"Beijing\",\":line-local\":\"北京\",\":country\":\"chn\",\":kind\":\"association-headquarters\",\":provenance\":\"http://www.caam.org.cn/chn/2/cate_7/con_5223237.html\",\":last-verified\":\"2026-07-27\",\":sourcing\":\"authoritative\"}",
      "memberCount": "3300+ 会员单位 (as stated on the 协会简介 page, published 2023-06-12)",
      "structure": "会员代表大会 (highest authority) / 理事会制 / 秘书处 with 8 内部部门, 42 分支机构(含筹), 9 下属单位",
      "internationalMembership": "世界汽车组织 (OICA) 常任理事会员单位",
      "businessScope": "[\"政策研究\",\"信息服务\",\"标准制订\",\"贸易协调\",\"行业自律\",\"社会责任\",\"反映诉求\",\"品牌宣传\",\"会展服务\",\"咨询论证\",\"国际交流\",\"行业培训\"]",
      "headRoleNote": "institutional office title only; personal names of current office-holders are intentionally NOT stored",
      "sourcedFrom": "verified directly by reading http://www.caam.org.cn/chn/2/cate_7/con_5223237.html on 2026-07-27 (page 发布时间 2023-06-12). Every field above is stated on that page. The site is HTTP-only, so it was read over plain HTTP; the china-cba.net peer candidate was unreachable from the same network and is deliberately NOT recorded anywhere in this repo."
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
        "China Association of Automobile Manufacturers"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "中国汽车工业协会"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "CAAM"
      ],
      [
        {
          "$edn": "kw",
          "name": "legal-form"
        },
        "社会团体法人 (social-organization legal person), 经中华人民共和国民政部批准"
      ],
      [
        {
          "$edn": "kw",
          "name": "nature"
        },
        "自律性、非营利性的社会团体 (self-regulatory, non-profit social organization)"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "http://www.caam.org.cn/"
      ],
      [
        {
          "$edn": "kw",
          "name": "isic"
        },
        "2910"
      ],
      [
        {
          "$edn": "kw",
          "name": "country"
        },
        "CHN"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1990-01-01"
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
              "北京"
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
              "association-headquarters"
            ],
            [
              {
                "$edn": "kw",
                "name": "provenance"
              },
              "http://www.caam.org.cn/chn/2/cate_7/con_5223237.html"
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
          "name": "member-count"
        },
        "3300+ 会员单位 (as stated on the 协会简介 page, published 2023-06-12)"
      ],
      [
        {
          "$edn": "kw",
          "name": "structure"
        },
        "会员代表大会 (highest authority) / 理事会制 / 秘书处 with 8 内部部门, 42 分支机构(含筹), 9 下属单位"
      ],
      [
        {
          "$edn": "kw",
          "name": "international-membership"
        },
        "世界汽车组织 (OICA) 常任理事会员单位"
      ],
      [
        {
          "$edn": "kw",
          "name": "business-scope"
        },
        {
          "$edn": "vec",
          "items": [
            "政策研究",
            "信息服务",
            "标准制订",
            "贸易协调",
            "行业自律",
            "社会责任",
            "反映诉求",
            "品牌宣传",
            "会展服务",
            "咨询论证",
            "国际交流",
            "行业培训"
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only; personal names of current office-holders are intentionally NOT stored"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "verified directly by reading http://www.caam.org.cn/chn/2/cate_7/con_5223237.html on 2026-07-27 (page 发布时间 2023-06-12). Every field above is stated on that page. The site is HTTP-only, so it was read over plain HTTP; the china-cba.net peer candidate was unreachable from the same network and is deliberately NOT recorded anywhere in this repo."
      ]
    ]
  }
] as const;
