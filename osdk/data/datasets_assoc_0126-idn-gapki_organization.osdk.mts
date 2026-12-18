// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/0126-idn-gapki/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/0126-idn-gapki/organization.edn",
  "sourceSha256": "49bca425ac527421a59864348c6c982e881d8e9cc6275cd9848ef1bf41eb05f8",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj0126IdnGapkiOrganizationRecord"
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
    "objectApiName": "Obj0126IdnGapkiOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/0126-idn-gapki/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/0126-idn-gapki/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/0126-idn-gapki/organization.edn#root",
      "nameEn": "Indonesian Palm Oil Association (GAPKI)",
      "nameLocal": "Gabungan Pengusaha Kelapa Sawit Indonesia",
      "abbreviation": "GAPKI",
      "officialUrl": "https://gapki.id/en/",
      "isic": "0126",
      "country": "IDN",
      "establishedDate": "1981-02-27",
      "headRoleNote": "institutional office title only; personal names of current office-holders are intentionally NOT stored",
      "sourcedFrom": "verified directly (WebFetch) 2026-07-16 -- gapki.id's own History page states plainly: 'The Indonesian Palm Oil Association (GAPKI) was established on 27 February 1981.' No Wikidata Q-id was found for GAPKI specifically -- :wikidata deliberately omitted rather than guessed"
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
        "Indonesian Palm Oil Association (GAPKI)"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "Gabungan Pengusaha Kelapa Sawit Indonesia"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "GAPKI"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://gapki.id/en/"
      ],
      [
        {
          "$edn": "kw",
          "name": "isic"
        },
        "0126"
      ],
      [
        {
          "$edn": "kw",
          "name": "country"
        },
        "IDN"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1981-02-27"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only; personal names of current office-holders are intentionally NOT stored"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "verified directly (WebFetch) 2026-07-16 -- gapki.id's own History page states plainly: 'The Indonesian Palm Oil Association (GAPKI) was established on 27 February 1981.' No Wikidata Q-id was found for GAPKI specifically -- :wikidata deliberately omitted rather than guessed"
      ]
    ]
  }
] as const;
