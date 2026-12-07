// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/4719-chn-ccfa/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/4719-chn-ccfa/organization.edn",
  "sourceSha256": "7b4f32142a1dc8b392c06f1dff1c9dfff026db38d65c82052d3296ecbc648819",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj4719ChnCcfaOrganizationRecord"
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
    "ednKey": ":country",
    "keyKind": "keyword",
    "localName": "country",
    "osdkProperty": "country",
    "occurrences": 1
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
    "ednKey": ":isic",
    "keyKind": "keyword",
    "localName": "isic",
    "osdkProperty": "isic",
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
    "ednKey": ":member-scope",
    "keyKind": "keyword",
    "localName": "member-scope",
    "osdkProperty": "memberScope",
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
    "ednKey": ":official-url-en",
    "keyKind": "keyword",
    "localName": "official-url-en",
    "osdkProperty": "officialUrlEn",
    "occurrences": 1
  },
  {
    "ednKey": ":scope-caveat",
    "keyKind": "keyword",
    "localName": "scope-caveat",
    "osdkProperty": "scopeCaveat",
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
    "ednKey": ":stated-purpose",
    "keyKind": "keyword",
    "localName": "stated-purpose",
    "osdkProperty": "statedPurpose",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "Obj4719ChnCcfaOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/4719-chn-ccfa/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/4719-chn-ccfa/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/4719-chn-ccfa/organization.edn#root",
      "nameEn": "China Chain Store & Franchise Association",
      "nameLocal": "中国连锁经营协会",
      "abbreviation": "CCFA",
      "officialUrl": "http://www.ccfa.org.cn/",
      "officialUrlEn": "http://www.chinaretail.org.cn/",
      "isic": "4719",
      "country": "CHN",
      "establishedDate": "1997",
      "memberCount": "会员企业1600余家 (as stated on the 简介 page, 发布 2025/01/01)",
      "memberScope": "会员涵盖零售、餐饮、服务、供应商及相关机构；连锁会员经营方式包括直营及特许经营",
      "statedPurpose": "参与政策制定与协调，维护行业和会员权益，为会员提供系列化专业培训和行业发展信息与数据，搭建业内交流与合作平台",
      "headRoleNote": "institutional office title only; personal names of current office-holders are intentionally NOT stored",
      "scopeCaveat": "CCFA's own membership scope (retail + food service + services + suppliers) is WIDER than ISIC 4719. The code follows the assignment cloud-itonami-assoc-4719-usa-nrf already uses so the two are joinable; it is not a claim that CCFA is confined to 4719.",
      "sourcedFrom": "verified directly by reading http://www.ccfa.org.cn/portal/cn/xiangxic.jsp?type=11 on 2026-07-27 (page 发布时间 2025/01/01). Every field above is stated on that page. The site is HTTP-only, so it was read over plain HTTP."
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
        "China Chain Store & Franchise Association"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "中国连锁经营协会"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "CCFA"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "http://www.ccfa.org.cn/"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url-en"
        },
        "http://www.chinaretail.org.cn/"
      ],
      [
        {
          "$edn": "kw",
          "name": "isic"
        },
        "4719"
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
        "1997"
      ],
      [
        {
          "$edn": "kw",
          "name": "member-count"
        },
        "会员企业1600余家 (as stated on the 简介 page, 发布 2025/01/01)"
      ],
      [
        {
          "$edn": "kw",
          "name": "member-scope"
        },
        "会员涵盖零售、餐饮、服务、供应商及相关机构；连锁会员经营方式包括直营及特许经营"
      ],
      [
        {
          "$edn": "kw",
          "name": "stated-purpose"
        },
        "参与政策制定与协调，维护行业和会员权益，为会员提供系列化专业培训和行业发展信息与数据，搭建业内交流与合作平台"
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
          "name": "scope-caveat"
        },
        "CCFA's own membership scope (retail + food service + services + suppliers) is WIDER than ISIC 4719. The code follows the assignment cloud-itonami-assoc-4719-usa-nrf already uses so the two are joinable; it is not a claim that CCFA is confined to 4719."
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "verified directly by reading http://www.ccfa.org.cn/portal/cn/xiangxic.jsp?type=11 on 2026-07-27 (page 发布时间 2025/01/01). Every field above is stated on that page. The site is HTTP-only, so it was read over plain HTTP."
      ]
    ]
  }
] as const;
