// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/nga-abuja/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/nga-abuja/organization.edn",
  "sourceSha256": "a61425a71b8ba125bb8d8c6dcd094ce7141f4da436e0b17a69b6bcb00079c4fa",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "NgaAbujaOrganizationRecord"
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
    "objectApiName": "NgaAbujaOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/nga-abuja/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/nga-abuja/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/nga-abuja/organization.edn#root",
      "nameEn": "Federal Capital Territory, Abuja (Federal Capital Development Authority)",
      "officialUrl": "https://fcta.gov.ng/",
      "wikidata": "Q3787",
      "headRoleNote": "institutional office title only (Minister of the Federal Capital Territory); personal names of current office-holders are intentionally NOT stored",
      "hq": "{\":line-en\":\"Abuja\",\":country\":\"nga\",\":kind\":\"capital\",\":provenance\":\"https://www.wikidata.org/wiki/Q3787\",\":last-verified\":\"2026-07-17\",\":sourcing\":\"authoritative\"}",
      "sourcedFrom": "verified directly (WebFetch/WebSearch) 2026-07-17 -- Abuja replaced Lagos as Nigeria's capital on 12 December 1991, a fully completed historical transition with no ongoing ambiguity (unlike Egypt/Indonesia checked earlier this session). amacfct.org.ng (Abuja Municipal Area Council's own portal) returned DNS failure (ENOTFOUND); a candidate second law (a 2019 Act to establish the FCT Area Councils Service Commission, HB.975) was abandoned after cross-checking found news coverage describing it as still at bill/second-reading stage rather than confirmed enacted -- this catalog's entries instead cite the 1976 Federal Capital Territory Act (directly read via lawsofnigeria.placng.org) and the AEPB Act No. 10 of 1997 (directly confirmed via fcta.gov.ng, the official FCT Administration government domain)."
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
        "Federal Capital Territory, Abuja (Federal Capital Development Authority)"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://fcta.gov.ng/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q3787"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (Minister of the Federal Capital Territory); personal names of current office-holders are intentionally NOT stored"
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
              "Abuja"
            ],
            [
              {
                "$edn": "kw",
                "name": "country"
              },
              "nga"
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
              "https://www.wikidata.org/wiki/Q3787"
            ],
            [
              {
                "$edn": "kw",
                "name": "last-verified"
              },
              "2026-07-17"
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
        "verified directly (WebFetch/WebSearch) 2026-07-17 -- Abuja replaced Lagos as Nigeria's capital on 12 December 1991, a fully completed historical transition with no ongoing ambiguity (unlike Egypt/Indonesia checked earlier this session). amacfct.org.ng (Abuja Municipal Area Council's own portal) returned DNS failure (ENOTFOUND); a candidate second law (a 2019 Act to establish the FCT Area Councils Service Commission, HB.975) was abandoned after cross-checking found news coverage describing it as still at bill/second-reading stage rather than confirmed enacted -- this catalog's entries instead cite the 1976 Federal Capital Territory Act (directly read via lawsofnigeria.placng.org) and the AEPB Act No. 10 of 1997 (directly confirmed via fcta.gov.ng, the official FCT Administration government domain)."
      ]
    ]
  }
] as const;
