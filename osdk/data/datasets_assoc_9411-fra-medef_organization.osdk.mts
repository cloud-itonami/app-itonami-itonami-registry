// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-fra-medef/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-fra-medef/organization.edn",
  "sourceSha256": "a6dc3c9eb17fdb56480cc40616a95323a83d9c2da7a46e4f064baeda6976fe3a",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj9411FraMedefOrganizationRecord"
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
    "objectApiName": "Obj9411FraMedefOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fra-medef/organization.edn#root",
      "nameEn": "MEDEF (Mouvement des entreprises de France)",
      "abbreviation": "MEDEF",
      "officialUrl": "https://www.medef.com/",
      "isic": "9411",
      "country": "FRA",
      "establishedDate": "1945-12-21",
      "headRoleNote": "institutional office title only (President); a personal name (of the individual who inaugurated MEDEF in 1998) appeared in the directly-read source text but is deliberately NOT persisted here, per standing policy against storing personal names of office-holders",
      "sourcedFrom": "verified directly (WebFetch) 2026-07-18 -- fr.wikipedia.org's own article on the CNPF (Conseil National du Patronat Français, MEDEF's direct predecessor) states verbatim 'Son assemblée constitutive se tient le 21 décembre 1945' (its constituent assembly took place on 21 December 1945). Note: en.wikipedia.org's own infobox and article text DISAGREE with each other on this date (infobox: 1945; article body: 'founded in 1946') -- fr.wikipedia.org's precise, directly-read day-level date (21 December 1945) matches en.wikipedia.org's infobox and is used here as the more specific and internally-corroborated figure. fr.wikipedia.org's separate MEDEF article confirms the 27 October 1998 renaming/relaunch in Strasbourg, succeeding CNPF."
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
        "MEDEF (Mouvement des entreprises de France)"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "MEDEF"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.medef.com/"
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
        "FRA"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1945-12-21"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (President); a personal name (of the individual who inaugurated MEDEF in 1998) appeared in the directly-read source text but is deliberately NOT persisted here, per standing policy against storing personal names of office-holders"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "verified directly (WebFetch) 2026-07-18 -- fr.wikipedia.org's own article on the CNPF (Conseil National du Patronat Français, MEDEF's direct predecessor) states verbatim 'Son assemblée constitutive se tient le 21 décembre 1945' (its constituent assembly took place on 21 December 1945). Note: en.wikipedia.org's own infobox and article text DISAGREE with each other on this date (infobox: 1945; article body: 'founded in 1946') -- fr.wikipedia.org's precise, directly-read day-level date (21 December 1945) matches en.wikipedia.org's infobox and is used here as the more specific and internally-corroborated figure. fr.wikipedia.org's separate MEDEF article confirms the 27 October 1998 renaming/relaunch in Strasbourg, succeeding CNPF."
      ]
    ]
  }
] as const;
