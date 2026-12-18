// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-fin-ek/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-fin-ek/organization.edn",
  "sourceSha256": "981857ef3f8b80a22aede1b4dbc811fcef8e49b781cfe2c7b8a61b5b00101cf3",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj9411FinEkOrganizationRecord"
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
    "objectApiName": "Obj9411FinEkOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fin-ek/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fin-ek/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-fin-ek/organization.edn#root",
      "nameEn": "EK (Elinkeinoelämän keskusliitto, Confederation of Finnish Industries)",
      "abbreviation": "EK",
      "officialUrl": "https://ek.fi/",
      "wikidata": "Q5159811",
      "isic": "9411",
      "country": "FIN",
      "establishedDate": "2005",
      "headRoleNote": "institutional office title only (Director General/Chairman); personal names of current/former office-holders incidentally encountered but never persisted here",
      "sourcedFrom": "ek.fi's own domain did not surface a navigable founding-history page this tick (main page rendered but had no historical content; a guessed history-page URL 404'd). Verified instead directly (WebFetch) against en.wikipedia.org's own article, which states verbatim: 'The history of the Confederation of Finnish Industries dates back to 1907, when employers established the General Employers' Confederation of Finland'; and fi.wikipedia.org's own article, which states verbatim: 'aloitti toimintansa vuoden 2005 alussa, kun Palvelutyönantajat (lyhenne PT) ja Teollisuuden ja Työnantajain Keskusliitto (TT) yhdistyivät'. The 2005 date is independently corroborated by Wikidata Q5159811's own inception statement."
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
        "EK (Elinkeinoelämän keskusliitto, Confederation of Finnish Industries)"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "EK"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://ek.fi/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q5159811"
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
        "FIN"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "2005"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (Director General/Chairman); personal names of current/former office-holders incidentally encountered but never persisted here"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "ek.fi's own domain did not surface a navigable founding-history page this tick (main page rendered but had no historical content; a guessed history-page URL 404'd). Verified instead directly (WebFetch) against en.wikipedia.org's own article, which states verbatim: 'The history of the Confederation of Finnish Industries dates back to 1907, when employers established the General Employers' Confederation of Finland'; and fi.wikipedia.org's own article, which states verbatim: 'aloitti toimintansa vuoden 2005 alussa, kun Palvelutyönantajat (lyhenne PT) ja Teollisuuden ja Työnantajain Keskusliitto (TT) yhdistyivät'. The 2005 date is independently corroborated by Wikidata Q5159811's own inception statement."
      ]
    ]
  }
] as const;
