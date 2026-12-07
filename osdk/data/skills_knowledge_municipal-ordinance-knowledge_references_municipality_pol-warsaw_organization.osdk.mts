// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/pol-warsaw/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/pol-warsaw/organization.edn",
  "sourceSha256": "96e9400996d6f1c5e3cd5a4b9c949a24eb930344acb39ca5392640d9e1a2cd82",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "PolWarsawOrganizationRecord"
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
    "objectApiName": "PolWarsawOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pol-warsaw/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pol-warsaw/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pol-warsaw/organization.edn#root",
      "nameEn": "Capital City of Warsaw",
      "nameLocal": "Miasto Stołeczne Warszawa",
      "officialUrl": "https://um.warszawa.pl/",
      "wikidata": "Q270",
      "headRoleNote": "institutional office title only (Prezydent m.st. Warszawy, and Rada m.st. Warszawy / City Council); personal names of current office-holders are intentionally NOT stored",
      "hq": "{\":line-en\":\"Warsaw\",\":country\":\"pol\",\":kind\":\"capital\",\":provenance\":\"https://www.wikidata.org/wiki/Q270\",\":last-verified\":\"2026-07-16\",\":sourcing\":\"authoritative\"}",
      "sourcedFrom": "verified directly (WebFetch) 2026-07-16 -- isap.sejm.gov.pl (the primary Polish national legal-act database) is CAPTCHA-gated site-wide and was not attempted further (never solve/bypass CAPTCHAs); bip.warszawa.pl, um.warszawa.pl, transport.um.warszawa.pl all returned HTTP 403; edziennik.mazowieckie.pl (the regional official gazette) timed out on three separate document URLs; warszawa19115.pl refused the connection outright. Both entries here instead cite two domains that DID render cleanly: a Kancelaria Sejmu (Sejm Chancellery)-published consolidated-text PDF mirrored on up.warszawa.pl, and eto.um.warszawa.pl's own council-resolution bulletin board"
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
        "Capital City of Warsaw"
      ],
      [
        {
          "$edn": "kw",
          "name": "name-local"
        },
        "Miasto Stołeczne Warszawa"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://um.warszawa.pl/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q270"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (Prezydent m.st. Warszawy, and Rada m.st. Warszawy / City Council); personal names of current office-holders are intentionally NOT stored"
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
              "Warsaw"
            ],
            [
              {
                "$edn": "kw",
                "name": "country"
              },
              "pol"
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
              "https://www.wikidata.org/wiki/Q270"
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
        "verified directly (WebFetch) 2026-07-16 -- isap.sejm.gov.pl (the primary Polish national legal-act database) is CAPTCHA-gated site-wide and was not attempted further (never solve/bypass CAPTCHAs); bip.warszawa.pl, um.warszawa.pl, transport.um.warszawa.pl all returned HTTP 403; edziennik.mazowieckie.pl (the regional official gazette) timed out on three separate document URLs; warszawa19115.pl refused the connection outright. Both entries here instead cite two domains that DID render cleanly: a Kancelaria Sejmu (Sejm Chancellery)-published consolidated-text PDF mirrored on up.warszawa.pl, and eto.um.warszawa.pl's own council-resolution bulletin board"
      ]
    ]
  }
] as const;
