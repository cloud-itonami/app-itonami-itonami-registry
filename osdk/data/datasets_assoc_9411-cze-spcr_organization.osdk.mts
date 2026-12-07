// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-cze-spcr/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-cze-spcr/organization.edn",
  "sourceSha256": "5c51da1972a0dc9c099cc14eab36f35704e7762c7224825cacd06473b4429f72",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj9411CzeSpcrOrganizationRecord"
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
    "ednKey": ":legal-basis",
    "keyKind": "keyword",
    "localName": "legal-basis",
    "osdkProperty": "legalBasis",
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
    "ednKey": ":seat",
    "keyKind": "keyword",
    "localName": "seat",
    "osdkProperty": "seat",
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
    "ednKey": ":statutes-approved",
    "keyKind": "keyword",
    "localName": "statutes-approved",
    "osdkProperty": "statutesApproved",
    "occurrences": 1
  },
  {
    "ednKey": ":statutes-url",
    "keyKind": "keyword",
    "localName": "statutes-url",
    "osdkProperty": "statutesUrl",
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
    "objectApiName": "Obj9411CzeSpcrOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cze-spcr/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cze-spcr/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cze-spcr/organization.edn#root",
      "nameEn": "Confederation of Industry of the Czech Republic (Svaz průmyslu a dopravy ČR, SP ČR)",
      "abbreviation": "SP ČR",
      "officialUrl": "https://www.spcr.cz/",
      "wikidata": "Q12057458",
      "isic": "9411",
      "country": "CZE",
      "establishedDate": "1990-05-05",
      "headRoleNote": "institutional office title only (President); personal names of current/former office-holders incidentally encountered but never persisted here",
      "statutesUrl": "https://www.spcr.cz/stanovy-2026",
      "statutesApproved": "2026-05-13",
      "seat": "Praha (Article 1(3) of the Statutes)",
      "legalBasis": "organisation of employers under § 320 of Act No. 262/2006 Sb. (Labour Code), § 3025 of Act No. 89/2012 Sb. (Civil Code) and ILO Convention No. 87 (Article 1(2) of the Statutes)",
      "sourcedFrom": "Founding dates: verified directly (WebFetch) 2026-07-17. cs.wikipedia.org's own article, directly read, states verbatim: '5. kvetna 1990, kdy byl v Ostrave z iniciativy 153 podniku a organizaci zalozen Svaz prumyslu Ceske republiky' and 'Dne 17. brezna 1994 schvalila valna hromada prejmenovani na Svaz prumyslu a dopravy Ceske republiky'. The 1990 date is independently corroborated by Wikidata Q12057458's own 'inception' statement, read directly. Identity and legal basis: read 2026-09-09 from the Statutes PDF at https://www.spcr.cz/stanovy-2026, Article 1, approved by the general assembly on 13 May 2026. The English name recorded here is the one Article 1(5) of those Statutes gives."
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
        "Confederation of Industry of the Czech Republic (Svaz průmyslu a dopravy ČR, SP ČR)"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "SP ČR"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.spcr.cz/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q12057458"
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
        "CZE"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1990-05-05"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (President); personal names of current/former office-holders incidentally encountered but never persisted here"
      ],
      [
        {
          "$edn": "kw",
          "name": "statutes-url"
        },
        "https://www.spcr.cz/stanovy-2026"
      ],
      [
        {
          "$edn": "kw",
          "name": "statutes-approved"
        },
        "2026-05-13"
      ],
      [
        {
          "$edn": "kw",
          "name": "seat"
        },
        "Praha (Article 1(3) of the Statutes)"
      ],
      [
        {
          "$edn": "kw",
          "name": "legal-basis"
        },
        "organisation of employers under § 320 of Act No. 262/2006 Sb. (Labour Code), § 3025 of Act No. 89/2012 Sb. (Civil Code) and ILO Convention No. 87 (Article 1(2) of the Statutes)"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "Founding dates: verified directly (WebFetch) 2026-07-17. cs.wikipedia.org's own article, directly read, states verbatim: '5. kvetna 1990, kdy byl v Ostrave z iniciativy 153 podniku a organizaci zalozen Svaz prumyslu Ceske republiky' and 'Dne 17. brezna 1994 schvalila valna hromada prejmenovani na Svaz prumyslu a dopravy Ceske republiky'. The 1990 date is independently corroborated by Wikidata Q12057458's own 'inception' statement, read directly. Identity and legal basis: read 2026-09-09 from the Statutes PDF at https://www.spcr.cz/stanovy-2026, Article 1, approved by the general assembly on 13 May 2026. The English name recorded here is the one Article 1(5) of those Statutes gives."
      ]
    ]
  }
] as const;
