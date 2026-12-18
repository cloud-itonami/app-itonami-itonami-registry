// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-ita-confindustria/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-ita-confindustria/organization.edn",
  "sourceSha256": "95fed2b3118cf0835a18996f84cd6e52bf010d44f5b85991801af473cb7e4a27",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj9411ItaConfindustriaOrganizationRecord"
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
    "objectApiName": "Obj9411ItaConfindustriaOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ita-confindustria/organization.edn#root",
      "nameEn": "Confindustria (Confederazione Generale dell'Industria Italiana)",
      "abbreviation": "Confindustria",
      "officialUrl": "https://www.confindustria.it/",
      "wikidata": "Q1125309",
      "isic": "9411",
      "country": "ITA",
      "establishedDate": "1910-05-05",
      "headRoleNote": "institutional office title only (President); personal names of current/former office-holders incidentally encountered but never persisted here",
      "sourcedFrom": "verified directly (WebFetch) 2026-07-17 -- confindustria.it's own 'Storia' page (https://www.confindustria.it/storia/), directly read, states verbatim: 'Da questi primi nuclei di associazionismo imprenditoriale sorti in ordine sparso nacque, il 5 maggio 1910, la \"Confederazione italiana dell'industria\"' and 'Prima con sede a Torino – e successivamente dal 1919 a Roma'. The 1910 date is independently corroborated by Wikidata Q1125309's own 'inception' statement, read directly."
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
        "Confindustria (Confederazione Generale dell'Industria Italiana)"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "Confindustria"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.confindustria.it/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q1125309"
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
        "ITA"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1910-05-05"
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
          "name": "sourced-from"
        },
        "verified directly (WebFetch) 2026-07-17 -- confindustria.it's own 'Storia' page (https://www.confindustria.it/storia/), directly read, states verbatim: 'Da questi primi nuclei di associazionismo imprenditoriale sorti in ordine sparso nacque, il 5 maggio 1910, la \"Confederazione italiana dell'industria\"' and 'Prima con sede a Torino – e successivamente dal 1919 a Roma'. The 1910 date is independently corroborated by Wikidata Q1125309's own 'inception' statement, read directly."
      ]
    ]
  }
] as const;
