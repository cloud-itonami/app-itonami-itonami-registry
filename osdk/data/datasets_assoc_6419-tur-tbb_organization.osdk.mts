// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/6419-tur-tbb/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/6419-tur-tbb/organization.edn",
  "sourceSha256": "174f2e2249136a79b5e3815ffa0c8c65856ec498e32335974a222d4275ac29ed",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj6419TurTbbOrganizationRecord"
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
    "ednKey": ":sourced-from",
    "keyKind": "keyword",
    "localName": "sourced-from",
    "osdkProperty": "sourcedFrom",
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
    "objectApiName": "Obj6419TurTbbOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-tur-tbb/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-tur-tbb/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-tur-tbb/organization.edn#root",
      "nameEn": "Banks Association of Turkey",
      "nameLocal": "Türkiye Bankalar Birliği",
      "abbreviation": "TBB",
      "officialUrl": "https://www.tbb.org.tr/en",
      "wikidata": "Q6034678",
      "isic": "6419",
      "country": "TUR",
      "establishedDate": "1958-10-08",
      "headRoleNote": "institutional office title only; personal names of current/former office-holders were not encountered on the pages read for this catalog",
      "sourcedFrom": "verified directly (WebFetch) 2026-07-17 -- tbb.org.tr's own 'Vision Mission Values' page states 'Kurulduğu 1958 yılından bu yana' (since its founding in 1958); tbb.org.tr's own 'Milestones' (Kilometre Taşları) page gives the exact founding date as '8 Ekim'de Kuruldu' (Established on October 8) under the 1958 heading, and separately confirms under 2007 that 'Bireysel Müşteriler Hakem Heyeti uygulaması hayata geçirildi' (Individual Customer Arbitration Board application was implemented)"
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
        "Banks Association of Turkey"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "Türkiye Bankalar Birliği"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "TBB"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.tbb.org.tr/en"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q6034678"
      ],
      [
        {
          "$edn": "kw",
          "name": "isic"
        },
        "6419"
      ],
      [
        {
          "$edn": "kw",
          "name": "country"
        },
        "TUR"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1958-10-08"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only; personal names of current/former office-holders were not encountered on the pages read for this catalog"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "verified directly (WebFetch) 2026-07-17 -- tbb.org.tr's own 'Vision Mission Values' page states 'Kurulduğu 1958 yılından bu yana' (since its founding in 1958); tbb.org.tr's own 'Milestones' (Kilometre Taşları) page gives the exact founding date as '8 Ekim'de Kuruldu' (Established on October 8) under the 1958 heading, and separately confirms under 2007 that 'Bireysel Müşteriler Hakem Heyeti uygulaması hayata geçirildi' (Individual Customer Arbitration Board application was implemented)"
      ]
    ]
  }
] as const;
