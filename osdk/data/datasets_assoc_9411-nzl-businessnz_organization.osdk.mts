// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-nzl-businessnz/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-nzl-businessnz/organization.edn",
  "sourceSha256": "0166b1fe44749504299a07379b83ac100a65c8afdd628746af904e528a5971ef",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj9411NzlBusinessnzOrganizationRecord"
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
    "objectApiName": "Obj9411NzlBusinessnzOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-nzl-businessnz/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-nzl-businessnz/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-nzl-businessnz/organization.edn#root",
      "nameEn": "Business New Zealand (BusinessNZ)",
      "abbreviation": "BusinessNZ",
      "officialUrl": "https://businessnz.org.nz/",
      "wikidata": "Q5001766",
      "isic": "9411",
      "country": "NZL",
      "establishedDate": "2001",
      "headRoleNote": "institutional office title only (Chief Executive); personal names of current/former office-holders incidentally encountered but never persisted here",
      "sourcedFrom": "verified directly (WebFetch) 2026-07-17 -- businessnz.org.nz and teara.govt.nz (Te Ara Encyclopedia of New Zealand, an official government-run resource) both returned HTTP 403 on every URL tried. en.wikipedia.org's own article, directly read, states verbatim: 'In 1902 several regional employers' associations came together to form the New Zealand Employers Federation... In 2001 the New Zealand Employers Federation merged with the New Zealand Manufacturers Federation to form Business New Zealand (BusinessNZ)'."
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
        "Business New Zealand (BusinessNZ)"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "BusinessNZ"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://businessnz.org.nz/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q5001766"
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
        "NZL"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "2001"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (Chief Executive); personal names of current/former office-holders incidentally encountered but never persisted here"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "verified directly (WebFetch) 2026-07-17 -- businessnz.org.nz and teara.govt.nz (Te Ara Encyclopedia of New Zealand, an official government-run resource) both returned HTTP 403 on every URL tried. en.wikipedia.org's own article, directly read, states verbatim: 'In 1902 several regional employers' associations came together to form the New Zealand Employers Federation... In 2001 the New Zealand Employers Federation merged with the New Zealand Manufacturers Federation to form Business New Zealand (BusinessNZ)'."
      ]
    ]
  }
] as const;
