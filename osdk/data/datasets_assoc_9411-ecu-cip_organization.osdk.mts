// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-ecu-cip/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-ecu-cip/organization.edn",
  "sourceSha256": "6c8850fdc537300bfd9391a906c741861e194abdfbfa7581e5a23ad2fe260cff",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj9411EcuCipOrganizationRecord"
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
    "objectApiName": "Obj9411EcuCipOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ecu-cip/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ecu-cip/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-ecu-cip/organization.edn#root",
      "nameEn": "Cámara de Industrias y Producción de Ecuador (CIP)",
      "abbreviation": "CIP",
      "officialUrl": "https://www.cip.org.ec/",
      "wikidata": "Q20014352",
      "isic": "9411",
      "country": "ECU",
      "establishedDate": "1936",
      "headRoleNote": "institutional office title only (Executive President); personal names of current/former office-holders (e.g. the current executive president incidentally encountered on the official site) are never persisted here",
      "sourcedFrom": "verified directly (WebFetch) 2026-07-18 -- es.wikipedia.org's own article states verbatim: 'En 1936, luego de una crisis económica originada por la debacle en la producción cacaotera' (founded as Cámara de Industriales de la Provincia de Pichincha) and 'En el año 2009, la Cámara reformó sus estatutos, dejando de ser una entidad gremial provincial y convirtiéndose en una institución de cobertura nacional'. cip.org.ec's own 'Somos CIP' page gives a decade-bucketed (not individually dated) history but internally corroborates 1936 via multiple independent anniversary references across the site (82 years in 2018, 87 years in October 2023, 90 years currently). Wikidata Q20014352 exists but has NO inception-date property -- noted transparently as a genuine data gap."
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
        "Cámara de Industrias y Producción de Ecuador (CIP)"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "CIP"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.cip.org.ec/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q20014352"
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
        "ECU"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1936"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (Executive President); personal names of current/former office-holders (e.g. the current executive president incidentally encountered on the official site) are never persisted here"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "verified directly (WebFetch) 2026-07-18 -- es.wikipedia.org's own article states verbatim: 'En 1936, luego de una crisis económica originada por la debacle en la producción cacaotera' (founded as Cámara de Industriales de la Provincia de Pichincha) and 'En el año 2009, la Cámara reformó sus estatutos, dejando de ser una entidad gremial provincial y convirtiéndose en una institución de cobertura nacional'. cip.org.ec's own 'Somos CIP' page gives a decade-bucketed (not individually dated) history but internally corroborates 1936 via multiple independent anniversary references across the site (82 years in 2018, 87 years in October 2023, 90 years currently). Wikidata Q20014352 exists but has NO inception-date property -- noted transparently as a genuine data gap."
      ]
    ]
  }
] as const;
