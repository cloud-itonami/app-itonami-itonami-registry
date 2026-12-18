// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/6419-esp-aeb/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/6419-esp-aeb/organization.edn",
  "sourceSha256": "1821e7771dc352e3fad6f430380c17796b13da1eb72d44e4967d2c0d86a1f63c",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj6419EspAebOrganizationRecord"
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
    "objectApiName": "Obj6419EspAebOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-esp-aeb/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-esp-aeb/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6419-esp-aeb/organization.edn#root",
      "nameEn": "Spanish Banking Association",
      "nameLocal": "Asociación Española de Banca",
      "abbreviation": "AEB",
      "officialUrl": "https://aebanca.es/en/",
      "wikidata": "Q5708635",
      "isic": "6419",
      "country": "ESP",
      "establishedDate": "1977",
      "headRoleNote": "institutional office title only (President); personal names of current and former office-holders (e.g. the first president and his successor) were incidentally encountered on the org's own History page -- read only to confirm the historical timeline, never persisted here",
      "sourcedFrom": "verified directly (WebFetch) 2026-07-17 -- aebanca.es's own 'Our history' page states: 'The Spanish Banking Association (AEB) was founded in 1977' following approval of legislation permitting trade union associations; separately confirms 1985 as the year of 'Spain's EU accession and AEB's official entry into the European Banking Federation'. Royal FloraHolland (Netherlands) was attempted first this tick but its domain returned HTTP 403 on all URLs tried; the Federation of Egyptian Industries was also attempted but had unresolved/undocumented founding-date ambiguity (1922 vs 1947) with no primary-source page confirming either -- both abandoned in favor of AEB"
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
        "Spanish Banking Association"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "Asociación Española de Banca"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "AEB"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://aebanca.es/en/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q5708635"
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
        "ESP"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1977"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (President); personal names of current and former office-holders (e.g. the first president and his successor) were incidentally encountered on the org's own History page -- read only to confirm the historical timeline, never persisted here"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "verified directly (WebFetch) 2026-07-17 -- aebanca.es's own 'Our history' page states: 'The Spanish Banking Association (AEB) was founded in 1977' following approval of legislation permitting trade union associations; separately confirms 1985 as the year of 'Spain's EU accession and AEB's official entry into the European Banking Federation'. Royal FloraHolland (Netherlands) was attempted first this tick but its domain returned HTTP 403 on all URLs tried; the Federation of Egyptian Industries was also attempted but had unresolved/undocumented founding-date ambiguity (1922 vs 1947) with no primary-source page confirming either -- both abandoned in favor of AEB"
      ]
    ]
  }
] as const;
