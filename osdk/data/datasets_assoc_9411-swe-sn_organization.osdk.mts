// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-swe-sn/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-swe-sn/organization.edn",
  "sourceSha256": "505245e9cd7581b7882399cec5dc8de8e733d44613c8be071d422fbb93fe2331",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj9411SweSnOrganizationRecord"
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
    "objectApiName": "Obj9411SweSnOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-swe-sn/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-swe-sn/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-swe-sn/organization.edn#root",
      "nameEn": "Svenskt Näringsliv (Confederation of Swedish Enterprise)",
      "abbreviation": "SN",
      "officialUrl": "https://www.svensktnaringsliv.se/",
      "wikidata": "Q1474680",
      "isic": "9411",
      "country": "SWE",
      "establishedDate": "2001-03",
      "headRoleNote": "institutional office title only (CEO/Chairman); personal names of current/former office-holders incidentally encountered but never persisted here",
      "sourcedFrom": "svensktnaringsliv.se's own domain did not surface founding-history detail on the pages checked this tick. Verified instead directly (WebFetch) against sv.wikipedia.org's own article, which states verbatim: 'Organisationen bildades i mars 2001 genom en sammanslagning av Sveriges Industriförbund och Svenska Arbetsgivareföreningen, i sin tur bildade 1910 respektive 1902'. The 2001 date is independently corroborated by en.wikipedia.org's own article and Wikidata Q1474680's own inception statement."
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
        "Svenskt Näringsliv (Confederation of Swedish Enterprise)"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "SN"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.svensktnaringsliv.se/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q1474680"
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
        "SWE"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "2001-03"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (CEO/Chairman); personal names of current/former office-holders incidentally encountered but never persisted here"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "svensktnaringsliv.se's own domain did not surface founding-history detail on the pages checked this tick. Verified instead directly (WebFetch) against sv.wikipedia.org's own article, which states verbatim: 'Organisationen bildades i mars 2001 genom en sammanslagning av Sveriges Industriförbund och Svenska Arbetsgivareföreningen, i sin tur bildade 1910 respektive 1902'. The 2001 date is independently corroborated by en.wikipedia.org's own article and Wikidata Q1474680's own inception statement."
      ]
    ]
  }
] as const;
