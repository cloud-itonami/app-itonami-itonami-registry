// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/4923-usa-ata/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/4923-usa-ata/organization.edn",
  "sourceSha256": "3dbc6eed88a61fe528b25452059e0cadfbf7410b6f3f230fb4ddc14dd4524baa",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj4923UsaAtaOrganizationRecord"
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
    "ednKey": ":legal-form",
    "keyKind": "keyword",
    "localName": "legal-form",
    "osdkProperty": "legalForm",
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
    "objectApiName": "Obj4923UsaAtaOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/4923-usa-ata/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/4923-usa-ata/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/4923-usa-ata/organization.edn#root",
      "nameEn": "American Trucking Associations",
      "nameLocal": "American Trucking Associations",
      "abbreviation": "ATA",
      "legalForm": "national trade association (self-described); federation with state trucking association affiliates in all 50 states",
      "officialUrl": "https://www.trucking.org/",
      "wikidata": "Q4745283",
      "isic": "4923",
      "country": "USA",
      "establishedDate": "1933-09-23",
      "headRoleNote": "institutional office title only; personal names of current office-holders are intentionally NOT stored",
      "sourcedFrom": "verified directly (WebFetch/WebSearch) 2026-07-15 -- founding directly confirmed on ATA's own 'ATA: 90 Years and Rolling' article ('The ATA was incorporated on September 23, 1933 in Washington, D.C.')"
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
        "American Trucking Associations"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "American Trucking Associations"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "ATA"
      ],
      [
        {
          "$edn": "kw",
          "name": "legal-form"
        },
        "national trade association (self-described); federation with state trucking association affiliates in all 50 states"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.trucking.org/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q4745283"
      ],
      [
        {
          "$edn": "kw",
          "name": "isic"
        },
        "4923"
      ],
      [
        {
          "$edn": "kw",
          "name": "country"
        },
        "USA"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1933-09-23"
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
        "verified directly (WebFetch/WebSearch) 2026-07-15 -- founding directly confirmed on ATA's own 'ATA: 90 Years and Rolling' article ('The ATA was incorporated on September 23, 1933 in Washington, D.C.')"
      ]
    ]
  }
] as const;
