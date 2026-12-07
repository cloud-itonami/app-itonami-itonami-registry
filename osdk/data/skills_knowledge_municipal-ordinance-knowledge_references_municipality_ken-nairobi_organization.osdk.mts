// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/ken-nairobi/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/ken-nairobi/organization.edn",
  "sourceSha256": "c7667f046134787379b4dfd05905f99bc6ac774384683128eb5df99a7167d399",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "KenNairobiOrganizationRecord"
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
    "objectApiName": "KenNairobiOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/ken-nairobi/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/ken-nairobi/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/ken-nairobi/organization.edn#root",
      "nameEn": "Nairobi City County",
      "officialUrl": "https://nairobi.go.ke/",
      "wikidata": "Q3870",
      "headRoleNote": "institutional office title only (Governor, and Nairobi City County Assembly); personal names of current office-holders are intentionally NOT stored",
      "hq": "{\":line-en\":\"Nairobi\",\":country\":\"ken\",\":kind\":\"capital\",\":provenance\":\"https://www.wikidata.org/wiki/Q3870\",\":last-verified\":\"2026-07-16\",\":sourcing\":\"authoritative\"}",
      "sourcedFrom": "verified directly (WebFetch/Read) 2026-07-16 -- nairobi.go.ke returned a whole-domain TLS certificate error ('unable to verify the first certificate') on every URL tried, matching the same failure class hit earlier this session for Chile's transparencia.munistgo.cl and Bolivia's economiayfinanzas.gob.bo; kenyalaw.org (the national legal-reporting body) returned HTTP 403 site-wide. Both entries here instead cite two working sources: ecolex.org (a joint FAO/UNEP/IUCN international environmental-law database) for the Solid Waste Management Act, and nairobiassembly.go.ke (the County Assembly's own PDF hosting, a different domain than the TLS-broken nairobi.go.ke) for the Finance Act 2023, whose Kenya Gazette Supplement cover page and Act text both rendered fully legibly via the Read-on-saved-path fallback"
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
        "Nairobi City County"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://nairobi.go.ke/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q3870"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (Governor, and Nairobi City County Assembly); personal names of current office-holders are intentionally NOT stored"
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
              "Nairobi"
            ],
            [
              {
                "$edn": "kw",
                "name": "country"
              },
              "ken"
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
              "https://www.wikidata.org/wiki/Q3870"
            ],
            [
              {
                "$edn": "kw",
                "name": "last-verified"
              },
              "2026-07-16"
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
        "verified directly (WebFetch/Read) 2026-07-16 -- nairobi.go.ke returned a whole-domain TLS certificate error ('unable to verify the first certificate') on every URL tried, matching the same failure class hit earlier this session for Chile's transparencia.munistgo.cl and Bolivia's economiayfinanzas.gob.bo; kenyalaw.org (the national legal-reporting body) returned HTTP 403 site-wide. Both entries here instead cite two working sources: ecolex.org (a joint FAO/UNEP/IUCN international environmental-law database) for the Solid Waste Management Act, and nairobiassembly.go.ke (the County Assembly's own PDF hosting, a different domain than the TLS-broken nairobi.go.ke) for the Finance Act 2023, whose Kenya Gazette Supplement cover page and Act text both rendered fully legibly via the Read-on-saved-path fallback"
      ]
    ]
  }
] as const;
