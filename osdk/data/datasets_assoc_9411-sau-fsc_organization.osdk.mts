// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-sau-fsc/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-sau-fsc/organization.edn",
  "sourceSha256": "949f0973728cc3895c604a095cd2df9e883b831b6358262626cbedf58605015b",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj9411SauFscOrganizationRecord"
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
    "ednKey": ":name-former",
    "keyKind": "keyword",
    "localName": "name-former",
    "osdkProperty": "nameFormer",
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
    "objectApiName": "Obj9411SauFscOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-sau-fsc/organization.edn#root",
      "nameEn": "Federation of Saudi Chambers",
      "nameFormer": "Council of Saudi Chambers (renamed 2021)",
      "abbreviation": "FSC",
      "officialUrl": "https://fsc.org.sa/?lang=en",
      "isic": "9411",
      "country": "SAU",
      "establishedDate": "1980-03",
      "headRoleNote": "institutional office title only; personal names of current/former office-holders were not encountered on the pages read for this catalog",
      "sourcedFrom": "verified directly (WebFetch) 2026-07-17 -- fsc.org.sa's own 'Establishment of FSC' page states verbatim: 'The Council was formed as per the Royal Decree # R/6 dated 30/04/1400 Hijri (March 1980) with its head office in Riyadh.' No Wikidata Q-id was found for FSC/CSC specifically -- :wikidata deliberately omitted rather than guessed, matching the pattern used for BAP at tick 108."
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
        "Federation of Saudi Chambers"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-former"
        },
        "Council of Saudi Chambers (renamed 2021)"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "FSC"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://fsc.org.sa/?lang=en"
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
        "SAU"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1980-03"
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
        "verified directly (WebFetch) 2026-07-17 -- fsc.org.sa's own 'Establishment of FSC' page states verbatim: 'The Council was formed as per the Royal Decree # R/6 dated 30/04/1400 Hijri (March 1980) with its head office in Riyadh.' No Wikidata Q-id was found for FSC/CSC specifically -- :wikidata deliberately omitted rather than guessed, matching the pattern used for BAP at tick 108."
      ]
    ]
  }
] as const;
