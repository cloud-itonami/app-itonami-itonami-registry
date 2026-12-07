// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-kor-kcci/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-kor-kcci/organization.edn",
  "sourceSha256": "8c0b1e79a0e367f90833ff78ac28133f26cb7d088d2f0c78a63bbc8daef8db9a",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj9411KorKcciOrganizationRecord"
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
    "ednKey": ":history-url",
    "keyKind": "keyword",
    "localName": "history-url",
    "osdkProperty": "historyUrl",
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
    "ednKey": ":statute-enforcement-decree-url",
    "keyKind": "keyword",
    "localName": "statute-enforcement-decree-url",
    "osdkProperty": "statuteEnforcementDecreeUrl",
    "occurrences": 1
  },
  {
    "ednKey": ":statute-url",
    "keyKind": "keyword",
    "localName": "statute-url",
    "osdkProperty": "statuteUrl",
    "occurrences": 1
  },
  {
    "ednKey": ":wikidata",
    "keyKind": "keyword",
    "localName": "wikidata",
    "osdkProperty": "wikidata",
    "occurrences": 1
  },
  {
    "ednKey": ":wikidata-url",
    "keyKind": "keyword",
    "localName": "wikidata-url",
    "osdkProperty": "wikidataUrl",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "Obj9411KorKcciOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/organization.edn#root",
      "nameEn": "Korea Chamber of Commerce and Industry (KCCI, 대한상공회의소)",
      "abbreviation": "KCCI",
      "officialUrl": "https://www.korcham.net/",
      "wikidata": "Q12592604",
      "isic": "9411",
      "country": "KOR",
      "establishedDate": "1884",
      "headRoleNote": "institutional office title only (Chairman); personal names of current/former office-holders incidentally encountered but never persisted here",
      "historyUrl": "https://www.korcham.net/nCham/Service/Kcci/appl/History.asp",
      "statuteUrl": "https://www.law.go.kr/법령/상공회의소법",
      "statuteEnforcementDecreeUrl": "https://www.law.go.kr/법령/상공회의소법시행령",
      "wikidataUrl": "https://www.wikidata.org/wiki/Q12592604",
      "sourcedFrom": "Corrected 2026-09-10. An earlier tick reported that korcham.net could not be navigated to a founding-history page and that a guessed history URL 404'd, and seeded the catalog from Wikipedia instead. The page does exist and is linked from korcham.net's own home page (:history-url); following the site's own links rather than guessing a path reaches KCCI's published chronology, which confirms the 1884 Hanseong Chamber of Commerce and dates the Chambers of Commerce and Industry Act to 1952-12-20. Note that BOTH cited hosts answer HTTP 200 for paths that do not exist (korcham.net returns a Korean not-found page, law.go.kr an error page), so a status probe cannot verify a citation on either host -- check for a marker in the body. The two statutes were cross-checked against law.go.kr's open API, which returned the same Act/Decree numbers and effective dates. Wikidata Q12592604's inception statement (1884) independently corroborates the founding year."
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
        "Korea Chamber of Commerce and Industry (KCCI, 대한상공회의소)"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "KCCI"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.korcham.net/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q12592604"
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
        "KOR"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1884"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (Chairman); personal names of current/former office-holders incidentally encountered but never persisted here"
      ],
      [
        {
          "$edn": "kw",
          "name": "history-url"
        },
        "https://www.korcham.net/nCham/Service/Kcci/appl/History.asp"
      ],
      [
        {
          "$edn": "kw",
          "name": "statute-url"
        },
        "https://www.law.go.kr/법령/상공회의소법"
      ],
      [
        {
          "$edn": "kw",
          "name": "statute-enforcement-decree-url"
        },
        "https://www.law.go.kr/법령/상공회의소법시행령"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata-url"
        },
        "https://www.wikidata.org/wiki/Q12592604"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "Corrected 2026-09-10. An earlier tick reported that korcham.net could not be navigated to a founding-history page and that a guessed history URL 404'd, and seeded the catalog from Wikipedia instead. The page does exist and is linked from korcham.net's own home page (:history-url); following the site's own links rather than guessing a path reaches KCCI's published chronology, which confirms the 1884 Hanseong Chamber of Commerce and dates the Chambers of Commerce and Industry Act to 1952-12-20. Note that BOTH cited hosts answer HTTP 200 for paths that do not exist (korcham.net returns a Korean not-found page, law.go.kr an error page), so a status probe cannot verify a citation on either host -- check for a marker in the body. The two statutes were cross-checked against law.go.kr's open API, which returned the same Act/Decree numbers and effective dates. Wikidata Q12592604's inception statement (1884) independently corroborates the founding year."
      ]
    ]
  }
] as const;
