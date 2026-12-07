// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-bra-cni/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-bra-cni/organization.edn",
  "sourceSha256": "c35a4951c4442647a1f92b337d57832833e30115139eb68ed9b22e54ca0a100d",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj9411BraCniOrganizationRecord"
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
    "objectApiName": "Obj9411BraCniOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-bra-cni/organization.edn#root",
      "nameEn": "National Confederation of Industry (Confederação Nacional da Indústria, CNI)",
      "abbreviation": "CNI",
      "officialUrl": "https://cni.portaldaindustria.com.br/",
      "wikidata": "Q1125075",
      "isic": "9411",
      "country": "BRA",
      "establishedDate": "1938-08-12",
      "headRoleNote": "institutional office title only (President); personal names of current/former office-holders (e.g. founding president) incidentally encountered but never persisted here",
      "sourcedFrom": "verified directly (WebFetch) 2026-07-17 -- cni.portaldaindustria.com.br's own institutional page renders successfully but does not surface founding-history detail on the page checked. The FGV CPDOC (Centro de Pesquisa e Documentação de História Contemporânea do Brasil, Fundação Getulio Vargas) historical dictionary entry, directly read, states verbatim: 'criada em 12 de agosto de 1938 e reconhecida por carta do Ministério do Trabalho, Indústria e Comércio em 17 de setembro do mesmo ano' and, on its predecessor Confederação Industrial do Brasil (CIB): '25 de janeiro de 1933'. No dedicated Wikidata 'inception' statement exists for CNI (Q1125075 has no such property) -- noted transparently rather than fabricated."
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
        "National Confederation of Industry (Confederação Nacional da Indústria, CNI)"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "CNI"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://cni.portaldaindustria.com.br/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q1125075"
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
        "BRA"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1938-08-12"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (President); personal names of current/former office-holders (e.g. founding president) incidentally encountered but never persisted here"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "verified directly (WebFetch) 2026-07-17 -- cni.portaldaindustria.com.br's own institutional page renders successfully but does not surface founding-history detail on the page checked. The FGV CPDOC (Centro de Pesquisa e Documentação de História Contemporânea do Brasil, Fundação Getulio Vargas) historical dictionary entry, directly read, states verbatim: 'criada em 12 de agosto de 1938 e reconhecida por carta do Ministério do Trabalho, Indústria e Comércio em 17 de setembro do mesmo ano' and, on its predecessor Confederação Industrial do Brasil (CIB): '25 de janeiro de 1933'. No dedicated Wikidata 'inception' statement exists for CNI (Q1125075 has no such property) -- noted transparently rather than fabricated."
      ]
    ]
  }
] as const;
