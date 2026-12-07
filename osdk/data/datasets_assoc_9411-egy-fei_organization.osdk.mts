// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-egy-fei/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-egy-fei/organization.edn",
  "sourceSha256": "da055999f8d335bc58b20016e0df787fb358f81beac767ac334bdaf3f4109baf",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj9411EgyFeiOrganizationRecord"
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
    "objectApiName": "Obj9411EgyFeiOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-egy-fei/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-egy-fei/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-egy-fei/organization.edn#root",
      "nameEn": "Federation of Egyptian Industries (FEI, اتحاد الصناعات المصرية)",
      "abbreviation": "FEI",
      "officialUrl": "https://fei.org.eg/",
      "isic": "9411",
      "country": "EGY",
      "establishedDate": "1922",
      "headRoleNote": "institutional office title only (Chairman); personal names of current/former office-holders incidentally encountered but never persisted here",
      "sourcedFrom": "verified directly (WebFetch) 2026-07-18 -- fei.org.eg's own site states verbatim (Arabic): 'يقوم إتحاد الصناعات المصرية منذ أن نشأت فكرته في عام 1915' (the idea originated in 1915). ar.wikipedia.org's own article, directly read, states verbatim: 'أنشأ سنة 1922 تحت اسم \"رابطة الصناعات في مصر\"' (formally established 1922) and 'في سنة 1947 صدور القانون رقم 73 لسنة 1947 بإنشاء اتحاد للغرف الصناعية تحت اسم \"اتحاد الصناعات المصرية\"' (Law No. 73 of 1947 established the current name). No dedicated Wikidata entry exists for FEI itself (only a specific internal office, Q131883883, unrelated to the founding date) -- noted transparently as a genuine data gap."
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
        "Federation of Egyptian Industries (FEI, اتحاد الصناعات المصرية)"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "FEI"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://fei.org.eg/"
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
        "EGY"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1922"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (Chairman); personal names of current/former office-holders incidentally encountered but never persisted here"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "verified directly (WebFetch) 2026-07-18 -- fei.org.eg's own site states verbatim (Arabic): 'يقوم إتحاد الصناعات المصرية منذ أن نشأت فكرته في عام 1915' (the idea originated in 1915). ar.wikipedia.org's own article, directly read, states verbatim: 'أنشأ سنة 1922 تحت اسم \"رابطة الصناعات في مصر\"' (formally established 1922) and 'في سنة 1947 صدور القانون رقم 73 لسنة 1947 بإنشاء اتحاد للغرف الصناعية تحت اسم \"اتحاد الصناعات المصرية\"' (Law No. 73 of 1947 established the current name). No dedicated Wikidata entry exists for FEI itself (only a specific internal office, Q131883883, unrelated to the founding date) -- noted transparently as a genuine data gap."
      ]
    ]
  }
] as const;
