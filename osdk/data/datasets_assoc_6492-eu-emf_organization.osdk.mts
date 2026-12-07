// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/6492-eu-emf/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/6492-eu-emf/organization.edn",
  "sourceSha256": "671a15859aa256b08038c7b4557ded7d6e8c3eb5f8aeb1099e2a400578e2ed52",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj6492EuEmfOrganizationRecord"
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
    "ednKey": ":also-known-as",
    "keyKind": "keyword",
    "localName": "also-known-as",
    "osdkProperty": "alsoKnownAs",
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
    "ednKey": ":country-code-note",
    "keyKind": "keyword",
    "localName": "country-code-note",
    "osdkProperty": "countryCodeNote",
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
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "Obj6492EuEmfOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6492-eu-emf/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6492-eu-emf/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6492-eu-emf/organization.edn#root",
      "nameEn": "European Mortgage Federation",
      "nameLocal": "European Mortgage Federation (EMF)",
      "abbreviation": "EMF",
      "alsoKnownAs": "EMF-ECBC (the EMF is co-located and jointly branded with the European Covered Bond Council)",
      "legalForm": "European industry federation (Brussels-based trade association)",
      "officialUrl": "https://hypo.org/",
      "isic": "6492",
      "country": "EU",
      "countryCodeNote": "ISO 3166-1 exceptionally reserved code EU, not an iso3 country. Membership spans 11 EU Member States as of the retrieved source.",
      "establishedDate": "1967",
      "headRoleNote": "institutional office title only; personal names of current office-holders are intentionally NOT stored",
      "sourcedFrom": "verified directly (WebFetch of https://hypo.org/about-emf and https://hypo.org/emf) 2026-08-01"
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
        "European Mortgage Federation"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "European Mortgage Federation (EMF)"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "EMF"
      ],
      [
        {
          "$edn": "kw",
          "name": "also-known-as"
        },
        "EMF-ECBC (the EMF is co-located and jointly branded with the European Covered Bond Council)"
      ],
      [
        {
          "$edn": "kw",
          "name": "legal-form"
        },
        "European industry federation (Brussels-based trade association)"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://hypo.org/"
      ],
      [
        {
          "$edn": "kw",
          "name": "isic"
        },
        "6492"
      ],
      [
        {
          "$edn": "kw",
          "name": "country"
        },
        "EU"
      ],
      [
        {
          "$edn": "kw",
          "name": "country-code-note"
        },
        "ISO 3166-1 exceptionally reserved code EU, not an iso3 country. Membership spans 11 EU Member States as of the retrieved source."
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1967"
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
        "verified directly (WebFetch of https://hypo.org/about-emf and https://hypo.org/emf) 2026-08-01"
      ]
    ]
  }
] as const;
