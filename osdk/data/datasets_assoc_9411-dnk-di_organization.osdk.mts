// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-dnk-di/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-dnk-di/organization.edn",
  "sourceSha256": "227d3d8736d39f8aea0027ca6c994ec185e1b5631740bea8de7d20ec8c33f12c",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj9411DnkDiOrganizationRecord"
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
    "ednKey": ":cvr",
    "keyKind": "keyword",
    "localName": "cvr",
    "osdkProperty": "cvr",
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
    "ednKey": ":eu-transparency-register",
    "keyKind": "keyword",
    "localName": "eu-transparency-register",
    "osdkProperty": "euTransparencyRegister",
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
    "ednKey": ":lei",
    "keyKind": "keyword",
    "localName": "lei",
    "osdkProperty": "lei",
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
    "ednKey": ":registered-office",
    "keyKind": "keyword",
    "localName": "registered-office",
    "osdkProperty": "registeredOffice",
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
    "objectApiName": "Obj9411DnkDiOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-dnk-di/organization.edn#root",
      "nameEn": "Dansk Industri (DI, Confederation of Danish Industry)",
      "abbreviation": "DI",
      "officialUrl": "https://www.danskindustri.dk/",
      "wikidata": "Q3374832",
      "isic": "9411",
      "country": "DNK",
      "establishedDate": "1992",
      "cvr": "16077593",
      "lei": "5493005AKRE38Z596314",
      "euTransparencyRegister": "5749958415-41",
      "registeredOffice": "H. C. Andersens Boulevard 18, 1553 København V",
      "headRoleNote": "institutional office title only (CEO/Chairman); personal names of current/former office-holders incidentally encountered but never persisted here -- DI's own organization page and its EU Transparency Register declaration both carry them",
      "sourcedFrom": "Identifiers are DI's own: it publishes CVR-nr. 16077593 and Transparency-nr. 5749958415-41 in the footer of https://www.danskindustri.dk/om-di/hvad-er-di/. The LEI was resolved from that CVR number via GLEIF's own API (api.gleif.org, filter entity.registeredAs=16077593 -> 5493005AKRE38Z596314, FULLY_CORROBORATED against RA000170 = the Danish CVR); note GLEIF reports the entity ACTIVE but the LEI *registration* LAPSED, renewal having been due 2022-01-25. :established-date 1992 is still the one field here with no first-party source: walking DI's own links on 2026-09-10 (home -> /om-di/ -> /om-di/hvad-er-di/ and all children, plus all of /english/about-di/) reaches no founding history, and a guessed /om-di/di-historie/ 404s. It rests on en.wikipedia.org's article, corroborated by Wikidata Q3374832's inception statement. Everything else in association.facts now cites DI's own statutes and site or a first-party register; see README.md for the probes and their negative controls."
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
        "Dansk Industri (DI, Confederation of Danish Industry)"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "DI"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.danskindustri.dk/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q3374832"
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
        "DNK"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1992"
      ],
      [
        {
          "$edn": "kw",
          "name": "cvr"
        },
        "16077593"
      ],
      [
        {
          "$edn": "kw",
          "name": "lei"
        },
        "5493005AKRE38Z596314"
      ],
      [
        {
          "$edn": "kw",
          "name": "eu-transparency-register"
        },
        "5749958415-41"
      ],
      [
        {
          "$edn": "kw",
          "name": "registered-office"
        },
        "H. C. Andersens Boulevard 18, 1553 København V"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (CEO/Chairman); personal names of current/former office-holders incidentally encountered but never persisted here -- DI's own organization page and its EU Transparency Register declaration both carry them"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "Identifiers are DI's own: it publishes CVR-nr. 16077593 and Transparency-nr. 5749958415-41 in the footer of https://www.danskindustri.dk/om-di/hvad-er-di/. The LEI was resolved from that CVR number via GLEIF's own API (api.gleif.org, filter entity.registeredAs=16077593 -> 5493005AKRE38Z596314, FULLY_CORROBORATED against RA000170 = the Danish CVR); note GLEIF reports the entity ACTIVE but the LEI *registration* LAPSED, renewal having been due 2022-01-25. :established-date 1992 is still the one field here with no first-party source: walking DI's own links on 2026-09-10 (home -> /om-di/ -> /om-di/hvad-er-di/ and all children, plus all of /english/about-di/) reaches no founding history, and a guessed /om-di/di-historie/ 404s. It rests on en.wikipedia.org's article, corroborated by Wikidata Q3374832's inception statement. Everything else in association.facts now cites DI's own statutes and site or a first-party register; see README.md for the probes and their negative controls."
      ]
    ]
  }
] as const;
