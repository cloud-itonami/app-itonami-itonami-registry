// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/6419-vnm-vnba/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/6419-vnm-vnba/organization.edn",
  "sourceSha256": "37bb9eff0e040583f2bbfefced6919f8b4fc665b6523f9ec006124643739593e",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj6419VnmVnbaOrganizationRecord"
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
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "Obj6419VnmVnbaOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-vnm-vnba/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-vnm-vnba/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-vnm-vnba/organization.edn#root",
      "nameEn": "Vietnam Banks Association",
      "nameLocal": "Hiệp hội Ngân hàng Việt Nam",
      "abbreviation": "VNBA",
      "officialUrl": "https://vnba.org.vn/en/",
      "isic": "6419",
      "country": "VNM",
      "establishedDate": "1994-05-14",
      "headRoleNote": "institutional office title only (President, General Secretary); personal names of past office-holders were incidentally encountered on the org's own History page (its first President/General Secretary from 1994-1998) -- read only to confirm the historical timeline, never persisted here",
      "sourcedFrom": "verified directly (WebFetch) 2026-07-16 -- vnba.org.vn's own History page states: 'Vietnam Banks Association (VNBA) was established after the Prime Minister's approval on May 14, 1994' and 'On August 23, 1994, VNBA was officially launched after its 1st Congress'. A different Vietnamese association attempted first this tick (VITAS, the Textile and Apparel Association) had a whole-domain-unreachable source (vietnamtextile.org.vn threw ECONNRESET on four separate URLs) and was abandoned. No Wikidata Q-id was found for VNBA specifically -- :wikidata deliberately omitted rather than guessed"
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
        "Vietnam Banks Association"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "Hiệp hội Ngân hàng Việt Nam"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "VNBA"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://vnba.org.vn/en/"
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
        "VNM"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1994-05-14"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (President, General Secretary); personal names of past office-holders were incidentally encountered on the org's own History page (its first President/General Secretary from 1994-1998) -- read only to confirm the historical timeline, never persisted here"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "verified directly (WebFetch) 2026-07-16 -- vnba.org.vn's own History page states: 'Vietnam Banks Association (VNBA) was established after the Prime Minister's approval on May 14, 1994' and 'On August 23, 1994, VNBA was officially launched after its 1st Congress'. A different Vietnamese association attempted first this tick (VITAS, the Textile and Apparel Association) had a whole-domain-unreachable source (vietnamtextile.org.vn threw ECONNRESET on four separate URLs) and was abandoned. No Wikidata Q-id was found for VNBA specifically -- :wikidata deliberately omitted rather than guessed"
      ]
    ]
  }
] as const;
