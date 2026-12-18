// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/6419-che-sba/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/6419-che-sba/organization.edn",
  "sourceSha256": "eb5cb7cd34b74bfa4cb2f8678dfd3c0f71aaf3f97c0ee3a93c57908979a2bdeb",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj6419CheSbaOrganizationRecord"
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
    "objectApiName": "Obj6419CheSbaOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-che-sba/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-che-sba/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-che-sba/organization.edn#root",
      "nameEn": "Swiss Bankers Association",
      "nameLocal": "Schweizerische Bankiervereinigung",
      "abbreviation": "SBA",
      "officialUrl": "https://www.swissbanking.ch/en",
      "wikidata": "Q798804",
      "isic": "6419",
      "country": "CHE",
      "establishedDate": "1912",
      "headRoleNote": "institutional office title only; personal names of current/former office-holders (e.g. board members/chairmen incidentally encountered) were never persisted here",
      "sourcedFrom": "verified directly (WebFetch) 2026-07-17 -- en.wikipedia.org's own article, directly read, states verbatim: 'The trade association known as the Swiss Bankers Association was founded in 1912 in Basel, Switzerland.' Separately, swissbanking.ch's own hosted PDF cover page directly confirms the 2020 release of its due-diligence self-regulatory code: 'Agreement on the Swiss banks' code of conduct with regard to the exercise of due diligence (CDB 20)', dated 2020; an earlier 1977 origin for this Agreement was found via WebSearch but the CDB 20 document itself (read via the Read-tool saved-path fallback) does not state that earlier date in its own preamble, so only the directly-confirmable 2020 release is used."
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
        "Swiss Bankers Association"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "Schweizerische Bankiervereinigung"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "SBA"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.swissbanking.ch/en"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q798804"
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
        "CHE"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1912"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only; personal names of current/former office-holders (e.g. board members/chairmen incidentally encountered) were never persisted here"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "verified directly (WebFetch) 2026-07-17 -- en.wikipedia.org's own article, directly read, states verbatim: 'The trade association known as the Swiss Bankers Association was founded in 1912 in Basel, Switzerland.' Separately, swissbanking.ch's own hosted PDF cover page directly confirms the 2020 release of its due-diligence self-regulatory code: 'Agreement on the Swiss banks' code of conduct with regard to the exercise of due diligence (CDB 20)', dated 2020; an earlier 1977 origin for this Agreement was found via WebSearch but the CDB 20 document itself (read via the Read-tool saved-path fallback) does not state that earlier date in its own preamble, so only the directly-confirmable 2020 release is used."
      ]
    ]
  }
] as const;
