// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-tha-fti/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-tha-fti/organization.edn",
  "sourceSha256": "e7477054658258aafb5235f1fd02835dabf28bd5bf72b6aa27e48277e98f5baf",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj9411ThaFtiOrganizationRecord"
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
    "ednKey": ":established-date-note",
    "keyKind": "keyword",
    "localName": "established-date-note",
    "osdkProperty": "establishedDateNote",
    "occurrences": 1
  },
  {
    "ednKey": ":head-office",
    "keyKind": "keyword",
    "localName": "head-office",
    "osdkProperty": "headOffice",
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
    "ednKey": ":name-th",
    "keyKind": "keyword",
    "localName": "name-th",
    "osdkProperty": "nameTh",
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
    "ednKey": ":predecessor",
    "keyKind": "keyword",
    "localName": "predecessor",
    "osdkProperty": "predecessor",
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
    "ednKey": ":statutory-basis",
    "keyKind": "keyword",
    "localName": "statutory-basis",
    "osdkProperty": "statutoryBasis",
    "occurrences": 1
  },
  {
    "ednKey": ":supervising-minister-role",
    "keyKind": "keyword",
    "localName": "supervising-minister-role",
    "osdkProperty": "supervisingMinisterRole",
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
    "objectApiName": "Obj9411ThaFtiOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-tha-fti/organization.edn#root",
      "nameEn": "Federation of Thai Industries (FTI)",
      "nameTh": "สภาอุตสาหกรรมแห่งประเทศไทย",
      "abbreviation": "FTI",
      "officialUrl": "https://www.fti.or.th/",
      "wikidata": "Q4924184",
      "isic": "9411",
      "country": "THA",
      "predecessor": "Association of Thai Industries (ATI), founded 1967-11-13",
      "establishedDate": "1987-12-29",
      "establishedDateNote": "Two sources, one day apart, both recorded rather than reconciled. FTI's own\n  background page (https://fti.or.th/AboutUs/background) states that the\n  government promulgated the Federation of Thai Industries Act B.E. 2530 in the\n  Royal Gazette on 28 December B.E. 2530, raising ATI to become FTI under the\n  supervision of the Minister of Industry. Wikipedia and Wikidata Q4924184 date\n  the upgrade to 29 December 1987. Thai acts commonly take effect the day after\n  promulgation, which would make both true, but no source consulted says so for\n  THIS act, so the inference is not made here. The value above is the\n  longer-standing one; the catalog carries both as separate entries with\n  separate provenance.",
      "statutoryBasis": "Federation of Thai Industries Act B.E. 2530 (1987)",
      "supervisingMinisterRole": "Minister of Industry",
      "headOffice": "Creative Technology Building, No. 2 Nang Linchi Road, Thung Maha Mek, Sathon, Bangkok 10120",
      "headRoleNote": "institutional office title only (Chairman/President); personal names of current/former office-holders are encountered on the source pages but never persisted here",
      "sourcedFrom": "Re-sourced 2026-09-11 to the federation's own domain. The earlier note here\n  read that fti.or.th 'rendered successfully but did not surface\n  founding-history detail on the pages checked'; that was measured again and is\n  false. fti.or.th is a Next.js site whose longest prose lives in the\n  __NEXT_DATA__ payload rather than in the rendered markup, so a reader that\n  strips tags and looks at the visible text sees the headings and not the\n  history. 19 of the 20 catalog entries are now cited to fti.or.th or\n  mit.fti.or.th; see data/citation-evidence.edn for the substring each one\n  claims, and scripts/verify_citations.cljk for the check that demands it back."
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
        "Federation of Thai Industries (FTI)"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-th"
        },
        "สภาอุตสาหกรรมแห่งประเทศไทย"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "FTI"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.fti.or.th/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q4924184"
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
        "THA"
      ],
      [
        {
          "$edn": "kw",
          "name": "predecessor"
        },
        "Association of Thai Industries (ATI), founded 1967-11-13"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1987-12-29"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date-note"
        },
        "Two sources, one day apart, both recorded rather than reconciled. FTI's own\n  background page (https://fti.or.th/AboutUs/background) states that the\n  government promulgated the Federation of Thai Industries Act B.E. 2530 in the\n  Royal Gazette on 28 December B.E. 2530, raising ATI to become FTI under the\n  supervision of the Minister of Industry. Wikipedia and Wikidata Q4924184 date\n  the upgrade to 29 December 1987. Thai acts commonly take effect the day after\n  promulgation, which would make both true, but no source consulted says so for\n  THIS act, so the inference is not made here. The value above is the\n  longer-standing one; the catalog carries both as separate entries with\n  separate provenance."
      ],
      [
        {
          "$edn": "kw",
          "name": "statutory-basis"
        },
        "Federation of Thai Industries Act B.E. 2530 (1987)"
      ],
      [
        {
          "$edn": "kw",
          "name": "supervising-minister-role"
        },
        "Minister of Industry"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-office"
        },
        "Creative Technology Building, No. 2 Nang Linchi Road, Thung Maha Mek, Sathon, Bangkok 10120"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (Chairman/President); personal names of current/former office-holders are encountered on the source pages but never persisted here"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "Re-sourced 2026-09-11 to the federation's own domain. The earlier note here\n  read that fti.or.th 'rendered successfully but did not surface\n  founding-history detail on the pages checked'; that was measured again and is\n  false. fti.or.th is a Next.js site whose longest prose lives in the\n  __NEXT_DATA__ payload rather than in the rendered markup, so a reader that\n  strips tags and looks at the visible text sees the headings and not the\n  history. 19 of the 20 catalog entries are now cited to fti.or.th or\n  mit.fti.or.th; see data/citation-evidence.edn for the substring each one\n  claims, and scripts/verify_citations.cljk for the check that demands it back."
      ]
    ]
  }
] as const;
