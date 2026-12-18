// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-ken-kam/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-ken-kam/organization.edn",
  "sourceSha256": "81475d7b694be12595fb57e261c28a5bf79f2b33f0358614832908261b36ef57",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj9411KenKamOrganizationRecord"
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
    "objectApiName": "Obj9411KenKamOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ken-kam/organization.edn#root",
      "nameEn": "Kenya Association of Manufacturers (KAM)",
      "abbreviation": "KAM",
      "officialUrl": "https://kam.co.ke/",
      "isic": "9411",
      "country": "KEN",
      "establishedDate": "1959",
      "headRoleNote": "institutional office title only (Chairman/CEO); personal names of current/former office-holders incidentally encountered (e.g. inside a directly attributed quote about the founding) but never persisted here as standalone facts",
      "sourcedFrom": "kam.co.ke's own domain returned a TLS certificate-verification error on every page tried (both bare and www hostnames) 2026-07-17. Verified instead directly (WebFetch) against Manufacturing Outlook's KAM spotlight article, which quotes KAM's own Chairman verbatim: 'Established in 1959, we have evolved into a dynamic, vibrant, credible and respected business association...'. Independently corroborated by LinkedIn's official company profile field 'Founded: 1959', directly read. The 2009 golden-jubilee rebrand is WebSearch-corroborated only (zero conflicting alternative date, internally consistent with 1959+50)."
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
        "Kenya Association of Manufacturers (KAM)"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "KAM"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://kam.co.ke/"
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
        "KEN"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1959"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (Chairman/CEO); personal names of current/former office-holders incidentally encountered (e.g. inside a directly attributed quote about the founding) but never persisted here as standalone facts"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "kam.co.ke's own domain returned a TLS certificate-verification error on every page tried (both bare and www hostnames) 2026-07-17. Verified instead directly (WebFetch) against Manufacturing Outlook's KAM spotlight article, which quotes KAM's own Chairman verbatim: 'Established in 1959, we have evolved into a dynamic, vibrant, credible and respected business association...'. Independently corroborated by LinkedIn's official company profile field 'Founded: 1959', directly read. The 2009 golden-jubilee rebrand is WebSearch-corroborated only (zero conflicting alternative date, internally consistent with 1959+50)."
      ]
    ]
  }
] as const;
