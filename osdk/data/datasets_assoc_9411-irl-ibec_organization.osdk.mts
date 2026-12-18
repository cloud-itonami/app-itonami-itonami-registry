// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-irl-ibec/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-irl-ibec/organization.edn",
  "sourceSha256": "d0401962d4f8a446c64d6caaef65a35a2cfeb898a257b1bc6c6584119d6b9cd6",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj9411IrlIbecOrganizationRecord"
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
    "objectApiName": "Obj9411IrlIbecOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-irl-ibec/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-irl-ibec/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-irl-ibec/organization.edn#root",
      "nameEn": "Ibec (Irish Business and Employers Confederation)",
      "abbreviation": "Ibec",
      "officialUrl": "https://www.ibec.ie/",
      "wikidata": "Q6070569",
      "isic": "9411",
      "country": "IRL",
      "establishedDate": "1993",
      "headRoleNote": "institutional office title only; personal names of historical figures (e.g. the 1911 founder of a predecessor body) incidentally encountered but never persisted here",
      "sourcedFrom": "verified directly (WebFetch) 2026-07-17 -- en.wikipedia.org's own article, directly read, states verbatim: 'IBEC was founded in 1993 by the merger of the Federation of Irish Employers (FIE) and the Confederation of Irish Industry (CII).' The same article separately confirms: 'The FIE's history begins with the foundation of the Dublin Employers' Federation... in 1911, which was incorporated in 1928 as Federated Employers Ltd, renamed the Federated Union of Employers (FUE) in 1942... and finally renamed FIE in 1989.' ibec.ie's own 'About us' page did not itself state an exact founding date."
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
        "Ibec (Irish Business and Employers Confederation)"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "Ibec"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.ibec.ie/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q6070569"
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
        "IRL"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1993"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only; personal names of historical figures (e.g. the 1911 founder of a predecessor body) incidentally encountered but never persisted here"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "verified directly (WebFetch) 2026-07-17 -- en.wikipedia.org's own article, directly read, states verbatim: 'IBEC was founded in 1993 by the merger of the Federation of Irish Employers (FIE) and the Confederation of Irish Industry (CII).' The same article separately confirms: 'The FIE's history begins with the foundation of the Dublin Employers' Federation... in 1911, which was incorporated in 1928 as Federated Employers Ltd, renamed the Federated Union of Employers (FUE) in 1942... and finally renamed FIE in 1989.' ibec.ie's own 'About us' page did not itself state an exact founding date."
      ]
    ]
  }
] as const;
