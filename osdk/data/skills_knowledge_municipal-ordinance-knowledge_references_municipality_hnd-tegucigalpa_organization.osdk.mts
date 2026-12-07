// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/hnd-tegucigalpa/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/hnd-tegucigalpa/organization.edn",
  "sourceSha256": "d3d3f0d75910e02bc3d6bd1ce38fcf6ec94117c81123ed3492adbafdbf24287e",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "HndTegucigalpaOrganizationRecord"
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
    "ednKey": ":head-role-note",
    "keyKind": "keyword",
    "localName": "head-role-note",
    "osdkProperty": "headRoleNote",
    "occurrences": 1
  },
  {
    "ednKey": ":hq",
    "keyKind": "keyword",
    "localName": "hq",
    "osdkProperty": "hq",
    "occurrences": 1
  },
  {
    "ednKey": ":kind",
    "keyKind": "keyword",
    "localName": "kind",
    "osdkProperty": "kind",
    "occurrences": 1
  },
  {
    "ednKey": ":last-verified",
    "keyKind": "keyword",
    "localName": "last-verified",
    "osdkProperty": "lastVerified",
    "occurrences": 1
  },
  {
    "ednKey": ":line-en",
    "keyKind": "keyword",
    "localName": "line-en",
    "osdkProperty": "lineEn",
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
    "ednKey": ":provenance",
    "keyKind": "keyword",
    "localName": "provenance",
    "osdkProperty": "provenance",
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
    "ednKey": ":sourcing",
    "keyKind": "keyword",
    "localName": "sourcing",
    "osdkProperty": "sourcing",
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
    "objectApiName": "HndTegucigalpaOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/hnd-tegucigalpa/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/hnd-tegucigalpa/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/hnd-tegucigalpa/organization.edn#root",
      "nameEn": "Tegucigalpa (Distrito Central, Francisco Morazán)",
      "officialUrl": "https://amdc.hn/",
      "wikidata": "Q3238",
      "headRoleNote": "institutional office title only (Mayor of the Central District / Alcalde del Distrito Central); personal names of current office-holders are intentionally NOT stored",
      "hq": "{\":line-en\":\"Tegucigalpa\",\":country\":\"hnd\",\":kind\":\"capital\",\":provenance\":\"https://www.wikidata.org/wiki/Q3238\",\":last-verified\":\"2026-07-18\",\":sourcing\":\"authoritative\"}",
      "sourcedFrom": "verified directly (WebFetch/Read) 2026-07-18 -- Tegucigalpa is Honduras's capital (Wikidata Q3238, capital-of Honduras since 1880, corroborated independently by en.wikipedia.org's own account of the 30 October 1880 relocation of the seat of government from Comayagua under President Marco Aurelio Soto). This catalog's entries directly cite the official Ley de Municipalidades (Decreto Número 134-90, confirmed via the Honduran Tribunal Superior de Cuentas' own PDF, read via the PDF saved-path fallback) and Wikipedia/Wikidata (for the city's 29 September 1578 founding, on which both sources independently agree with no discrepancy)."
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
        "Tegucigalpa (Distrito Central, Francisco Morazán)"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://amdc.hn/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q3238"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (Mayor of the Central District / Alcalde del Distrito Central); personal names of current office-holders are intentionally NOT stored"
      ],
      [
        {
          "$edn": "kw",
          "name": "hq"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "line-en"
              },
              "Tegucigalpa"
            ],
            [
              {
                "$edn": "kw",
                "name": "country"
              },
              "hnd"
            ],
            [
              {
                "$edn": "kw",
                "name": "kind"
              },
              "capital"
            ],
            [
              {
                "$edn": "kw",
                "name": "provenance"
              },
              "https://www.wikidata.org/wiki/Q3238"
            ],
            [
              {
                "$edn": "kw",
                "name": "last-verified"
              },
              "2026-07-18"
            ],
            [
              {
                "$edn": "kw",
                "name": "sourcing"
              },
              "authoritative"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "verified directly (WebFetch/Read) 2026-07-18 -- Tegucigalpa is Honduras's capital (Wikidata Q3238, capital-of Honduras since 1880, corroborated independently by en.wikipedia.org's own account of the 30 October 1880 relocation of the seat of government from Comayagua under President Marco Aurelio Soto). This catalog's entries directly cite the official Ley de Municipalidades (Decreto Número 134-90, confirmed via the Honduran Tribunal Superior de Cuentas' own PDF, read via the PDF saved-path fallback) and Wikipedia/Wikidata (for the city's 29 September 1578 founding, on which both sources independently agree with no discrepancy)."
      ]
    ]
  }
] as const;
