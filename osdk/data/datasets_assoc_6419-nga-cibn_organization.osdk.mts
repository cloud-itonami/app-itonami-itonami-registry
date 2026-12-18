// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/6419-nga-cibn/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/6419-nga-cibn/organization.edn",
  "sourceSha256": "9c35d494858353b3ca1f69674d807e3f17b4bbe5f9f0b7aebf096ff52c949a09",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj6419NgaCibnOrganizationRecord"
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
    "objectApiName": "Obj6419NgaCibnOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-nga-cibn/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-nga-cibn/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-nga-cibn/organization.edn#root",
      "nameEn": "Chartered Institute of Bankers of Nigeria",
      "abbreviation": "CIBN",
      "officialUrl": "https://cibng.org/",
      "wikidata": "Q5086805",
      "isic": "6419",
      "country": "NGA",
      "establishedDate": "1963-11-28",
      "headRoleNote": "institutional office title only; personal names of current/former office-holders were not encountered on the pages read for this catalog",
      "sourcedFrom": "verified directly (WebFetch) 2026-07-17 -- cibng.org's own 'Corporate Information' page states the founding date as 28 November 1963 (as the Local Centre of the Institute of Bankers, London, in Nigeria) and directly quotes 'the attainment of a Chartered Status, achieved on May 18th, 1990 by the Federal Government Act No. 12 of 1990', now re-enacted as CIBN Act No. 5 of 2007"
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
        "Chartered Institute of Bankers of Nigeria"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "CIBN"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://cibng.org/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q5086805"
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
        "NGA"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1963-11-28"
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
        "verified directly (WebFetch) 2026-07-17 -- cibng.org's own 'Corporate Information' page states the founding date as 28 November 1963 (as the Local Centre of the Institute of Bankers, London, in Nigeria) and directly quotes 'the attainment of a Chartered Status, achieved on May 18th, 1990 by the Federal Government Act No. 12 of 1990', now re-enacted as CIBN Act No. 5 of 2007"
      ]
    ]
  }
] as const;
