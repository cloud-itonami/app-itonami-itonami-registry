// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-pol-lewiatan/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-pol-lewiatan/organization.edn",
  "sourceSha256": "e49bcb93ddeeb82a7f15113f5f0c5882bb83ff9a2d73cec93df52be6591cc258",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj9411PolLewiatanOrganizationRecord"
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
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "Obj9411PolLewiatanOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pol-lewiatan/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pol-lewiatan/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pol-lewiatan/organization.edn#root",
      "nameEn": "Konfederacja Lewiatan (Polish Confederation Lewiatan)",
      "abbreviation": "Lewiatan",
      "officialUrl": "https://lewiatan.org/",
      "isic": "9411",
      "country": "POL",
      "establishedDate": "1919-12-15",
      "headRoleNote": "institutional office title only (President); personal names of current/former office-holders incidentally encountered but never persisted here",
      "sourcedFrom": "verified directly (WebFetch) 2026-07-18 -- lewiatan.org's own official '100 lat Lewiatana' (100 years of Lewiatan) history page states verbatim: '15 grudnia 1919 roku został powołany do życia Centralny Związek Polskiego Przemysłu, Górnictwa, Handlu i Finansów' (the pre-war predecessor). The same page states the modern Polish Confederation of Private Employers took over this tradition and added the 'Lewiatan' name on 28 October 2004 ('28 października 2004 r. Polska Konfederacja Pracodawców Prywatnych przejęła tradycję przedwojennego Centralnego Związku...i dołączyła do swojej nazwy słowo Lewiatan'), and was shortened to today's 'Konfederacja Lewiatan' in 2015. The modern organization (Polska Konfederacja Pracodawców Prywatnych, pre-Lewiatan-name) was itself established in January 1999 per pl.wikipedia.org ('utworzona w stycznia 1999'), independent of lewiatan.org's own page which does not restate this specific date."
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
        "Konfederacja Lewiatan (Polish Confederation Lewiatan)"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "Lewiatan"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://lewiatan.org/"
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
        "POL"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1919-12-15"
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
        "verified directly (WebFetch) 2026-07-18 -- lewiatan.org's own official '100 lat Lewiatana' (100 years of Lewiatan) history page states verbatim: '15 grudnia 1919 roku został powołany do życia Centralny Związek Polskiego Przemysłu, Górnictwa, Handlu i Finansów' (the pre-war predecessor). The same page states the modern Polish Confederation of Private Employers took over this tradition and added the 'Lewiatan' name on 28 October 2004 ('28 października 2004 r. Polska Konfederacja Pracodawców Prywatnych przejęła tradycję przedwojennego Centralnego Związku...i dołączyła do swojej nazwy słowo Lewiatan'), and was shortened to today's 'Konfederacja Lewiatan' in 2015. The modern organization (Polska Konfederacja Pracodawców Prywatnych, pre-Lewiatan-name) was itself established in January 1999 per pl.wikipedia.org ('utworzona w stycznia 1999'), independent of lewiatan.org's own page which does not restate this specific date."
      ]
    ]
  }
] as const;
