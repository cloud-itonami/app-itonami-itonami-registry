// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/0126-mys-mpoa/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/0126-mys-mpoa/organization.edn",
  "sourceSha256": "e0808953b097e638d28b22b1644e5cb4bd36c13280763dde954db5ca0dcac4a2",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj0126MysMpoaOrganizationRecord"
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
    "objectApiName": "Obj0126MysMpoaOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/0126-mys-mpoa/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/0126-mys-mpoa/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/0126-mys-mpoa/organization.edn#root",
      "nameEn": "Malaysian Palm Oil Association",
      "abbreviation": "MPOA",
      "officialUrl": "https://www.mpoa.org.my/",
      "isic": "0126",
      "country": "MYS",
      "establishedDate": "1999",
      "headRoleNote": "institutional office title only; personal names of current/former office-holders were not encountered on the pages read for this catalog",
      "sourcedFrom": "verified directly (WebFetch) 2026-07-17 -- mpoa.org.my's own 'Introduction' page states verbatim: 'In 1999, a rationalisation exercise of the various associations, advisory bodies, and councils of the plantation industry saw the birth of a single umbrella entity - the government supported Malaysian Palm Oil Association (MPOA).' The same page identifies one of MPOA's predecessor bodies, the United Planting Association of Malaysia, as active since 1897. No Wikidata Q-id was found for MPOA specifically (distinct from the government agency MPOB, which does have one) -- :wikidata deliberately omitted rather than guessed."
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
        "Malaysian Palm Oil Association"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "MPOA"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.mpoa.org.my/"
      ],
      [
        {
          "$edn": "kw",
          "name": "isic"
        },
        "0126"
      ],
      [
        {
          "$edn": "kw",
          "name": "country"
        },
        "MYS"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1999"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only; personal names of current/former office-holders were not encountered on the pages read for this catalog"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "verified directly (WebFetch) 2026-07-17 -- mpoa.org.my's own 'Introduction' page states verbatim: 'In 1999, a rationalisation exercise of the various associations, advisory bodies, and councils of the plantation industry saw the birth of a single umbrella entity - the government supported Malaysian Palm Oil Association (MPOA).' The same page identifies one of MPOA's predecessor bodies, the United Planting Association of Malaysia, as active since 1897. No Wikidata Q-id was found for MPOA specifically (distinct from the government agency MPOB, which does have one) -- :wikidata deliberately omitted rather than guessed."
      ]
    ]
  }
] as const;
