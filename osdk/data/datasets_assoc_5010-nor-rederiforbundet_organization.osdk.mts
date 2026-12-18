// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/5010-nor-rederiforbundet/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/5010-nor-rederiforbundet/organization.edn",
  "sourceSha256": "24da801e9539efed2e1eee14bba904ead0d3c00d04cef412a6cd77d2355faf5a",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj5010NorRederiforbundetOrganizationRecord"
] as const;

export const EDN_KEY_MAPPING = [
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
    "objectApiName": "Obj5010NorRederiforbundetOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/5010-nor-rederiforbundet/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/5010-nor-rederiforbundet/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/5010-nor-rederiforbundet/organization.edn#root",
      "nameEn": "Norwegian Shipowners' Association",
      "nameLocal": "Norges Rederiforbund",
      "officialUrl": "https://www.rederi.no/en/",
      "wikidata": "Q7061257",
      "isic": "5010",
      "country": "NOR",
      "establishedDate": "1909-09-15",
      "headRoleNote": "institutional office title only; personal names of current office-holders are intentionally NOT stored (the org's own history page names its first president, a historical figure from the 1909 founding meeting -- read only to confirm the founding date, never persisted here)",
      "sourcedFrom": "verified directly (WebFetch) 2026-07-16 -- rederi.no's own 'Vår historie' page states plainly: 'Konstituerende møte ble avholdt 15. september 1909 og det ble enstemmig vedtatt å stifte Norges Rederforbund' (the constitutive meeting was held 15 September 1909, unanimously deciding to establish the association)"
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
        "Norwegian Shipowners' Association"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "Norges Rederiforbund"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.rederi.no/en/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q7061257"
      ],
      [
        {
          "$edn": "kw",
          "name": "isic"
        },
        "5010"
      ],
      [
        {
          "$edn": "kw",
          "name": "country"
        },
        "NOR"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1909-09-15"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only; personal names of current office-holders are intentionally NOT stored (the org's own history page names its first president, a historical figure from the 1909 founding meeting -- read only to confirm the founding date, never persisted here)"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "verified directly (WebFetch) 2026-07-16 -- rederi.no's own 'Vår historie' page states plainly: 'Konstituerende møte ble avholdt 15. september 1909 og det ble enstemmig vedtatt å stifte Norges Rederforbund' (the constitutive meeting was held 15 September 1909, unanimously deciding to establish the association)"
      ]
    ]
  }
] as const;
