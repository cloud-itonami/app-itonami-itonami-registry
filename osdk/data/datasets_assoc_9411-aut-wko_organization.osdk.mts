// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-aut-wko/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-aut-wko/organization.edn",
  "sourceSha256": "1fdb227c134e3a732b0a50d2bc37341172bc50563fd8a1ea6f658c6e937adb08",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj9411AutWkoOrganizationRecord"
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
    "objectApiName": "Obj9411AutWkoOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-aut-wko/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-aut-wko/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-aut-wko/organization.edn#root",
      "nameEn": "Austrian Federal Economic Chamber",
      "nameLocal": "Wirtschaftskammer Österreich",
      "abbreviation": "WKÖ",
      "officialUrl": "https://www.wko.at/",
      "wikidata": "Q248843",
      "isic": "9411",
      "country": "AUT",
      "establishedDate": "1946-07-24",
      "headRoleNote": "institutional office title only; personal names of current/former office-holders (e.g. the current Director/Manager listed on Wikidata) were incidentally encountered but never persisted here",
      "sourcedFrom": "verified directly (WebFetch) 2026-07-17 -- wko.at's own history page states the 'Neues Handelskammergesetz' (new trade chamber law) was passed on 24 July 1946, establishing the 'Bundeskammer der gewerblichen Wirtschaft' (predecessor name of WKÖ); the same page separately confirms the 'Errichtung der ersten österreichischen Handelskammer in Wien' (establishment of Austria's first trade chamber in Vienna) in 1848 (year-only, exact day not confirmed on this page). Wikidata (Q248843) gives a conflicting 'inception date' of 1839, which is not used here since it could not be corroborated by any directly-read primary source -- :established-date uses the directly-confirmed 1946 statutory founding date instead."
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
        "Austrian Federal Economic Chamber"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "Wirtschaftskammer Österreich"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "WKÖ"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.wko.at/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q248843"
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
        "AUT"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1946-07-24"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only; personal names of current/former office-holders (e.g. the current Director/Manager listed on Wikidata) were incidentally encountered but never persisted here"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "verified directly (WebFetch) 2026-07-17 -- wko.at's own history page states the 'Neues Handelskammergesetz' (new trade chamber law) was passed on 24 July 1946, establishing the 'Bundeskammer der gewerblichen Wirtschaft' (predecessor name of WKÖ); the same page separately confirms the 'Errichtung der ersten österreichischen Handelskammer in Wien' (establishment of Austria's first trade chamber in Vienna) in 1848 (year-only, exact day not confirmed on this page). Wikidata (Q248843) gives a conflicting 'inception date' of 1839, which is not used here since it could not be corroborated by any directly-read primary source -- :established-date uses the directly-confirmed 1946 statutory founding date instead."
      ]
    ]
  }
] as const;
