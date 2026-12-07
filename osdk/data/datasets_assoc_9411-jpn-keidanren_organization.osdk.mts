// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-jpn-keidanren/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-jpn-keidanren/organization.edn",
  "sourceSha256": "db16928e1eda91bbc7c440c1381fd79b4c24afac58af9166a574cbc8d1ec0c0d",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj9411JpnKeidanrenOrganizationRecord"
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
    "ednKey": ":corporate-number",
    "keyKind": "keyword",
    "localName": "corporate-number",
    "osdkProperty": "corporateNumber",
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
    "ednKey": ":legal-form",
    "keyKind": "keyword",
    "localName": "legal-form",
    "osdkProperty": "legalForm",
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
    "ednKey": ":sourced-from",
    "keyKind": "keyword",
    "localName": "sourced-from",
    "osdkProperty": "sourcedFrom",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "Obj9411JpnKeidanrenOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/organization.edn#root",
      "nameEn": "Keidanren (Japan Business Federation / 日本経済団体連合会)",
      "abbreviation": "Keidanren",
      "officialUrl": "https://www.keidanren.or.jp/",
      "isic": "9411",
      "country": "JPN",
      "establishedDate": "1946-08-16",
      "legalForm": "ippan shadan hojin (general incorporated association) since 2012-03-30; shadan hojin from 1961-06-29",
      "corporateNumber": "1010005018440",
      "headRoleNote": "institutional office titles only (Chairman, Director-General); the officers page names every director and none of them is persisted here",
      "sourcedFrom": "verified directly 2026-09-06 -- https://www.keidanren.or.jp/profile/pro001.html (Keidanren's own profile page) gives, in its overview table, day-level precision for the founding ('設立日 1946（昭和21）年8月16日'), the permission to incorporate as a shadan hojin ('社団法人としての設立許可 1961（昭和36）年6月29日'), the transition to ippan shadan hojin ('一般社団法人への移行日 2012（平成24）年3月30日') and the corporate number ('法人番号 1010005018440'). The rule/history chain drawn from Keidanren's Statutes and Charter of Corporate Behavior is in src/association/facts.cljc, with per-entry urls and provenance tiers; tools/verify_urls.cljs re-fetches every cited url."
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
        "Keidanren (Japan Business Federation / 日本経済団体連合会)"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "Keidanren"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.keidanren.or.jp/"
      ],
      [
        {
          "$edn": "kw",
          "name": "isic"
        },
        "9411"
      ],
      [
        {
          "$edn": "kw",
          "name": "country"
        },
        "JPN"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1946-08-16"
      ],
      [
        {
          "$edn": "kw",
          "name": "legal-form"
        },
        "ippan shadan hojin (general incorporated association) since 2012-03-30; shadan hojin from 1961-06-29"
      ],
      [
        {
          "$edn": "kw",
          "name": "corporate-number"
        },
        "1010005018440"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office titles only (Chairman, Director-General); the officers page names every director and none of them is persisted here"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "verified directly 2026-09-06 -- https://www.keidanren.or.jp/profile/pro001.html (Keidanren's own profile page) gives, in its overview table, day-level precision for the founding ('設立日 1946（昭和21）年8月16日'), the permission to incorporate as a shadan hojin ('社団法人としての設立許可 1961（昭和36）年6月29日'), the transition to ippan shadan hojin ('一般社団法人への移行日 2012（平成24）年3月30日') and the corporate number ('法人番号 1010005018440'). The rule/history chain drawn from Keidanren's Statutes and Charter of Corporate Behavior is in src/association/facts.cljc, with per-entry urls and provenance tiers; tools/verify_urls.cljs re-fetches every cited url."
      ]
    ]
  }
] as const;
