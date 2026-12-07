// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: profiles/animeka/substance/itonami.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "profiles/animeka/substance/itonami.edn",
  "sourceSha256": "978c322788b39bc0174d31d16e93086059ce47f835a6638aaf6162cd227f129f",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "SubstanceItonamiRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":cron?",
    "keyKind": "keyword",
    "localName": "cron?",
    "osdkProperty": "cron",
    "occurrences": 1
  },
  {
    "ednKey": ":engine",
    "keyKind": "keyword",
    "localName": "engine",
    "osdkProperty": "engine",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami/schema",
    "keyKind": "keyword",
    "namespace": "itonami",
    "localName": "schema",
    "osdkProperty": "itonamiSchema",
    "occurrences": 1
  },
  {
    "ednKey": ":profile/hermes-compatible",
    "keyKind": "keyword",
    "namespace": "profile",
    "localName": "hermes-compatible",
    "osdkProperty": "profileHermesCompatible",
    "occurrences": 1
  },
  {
    "ednKey": ":profile/id",
    "keyKind": "keyword",
    "namespace": "profile",
    "localName": "id",
    "osdkProperty": "profileId",
    "occurrences": 1
  },
  {
    "ednKey": ":runtime",
    "keyKind": "keyword",
    "localName": "runtime",
    "osdkProperty": "runtime",
    "occurrences": 1
  },
  {
    "ednKey": ":scheduler",
    "keyKind": "keyword",
    "localName": "scheduler",
    "osdkProperty": "scheduler",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "SubstanceItonamiRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::profiles/animeka/substance/itonami.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::profiles/animeka/substance/itonami.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::profiles/animeka/substance/itonami.edn#root",
      "profileId": "animeka",
      "profileHermesCompatible": true,
      "runtime": "{\":engine\":\":itonami-agent\",\":scheduler\":\":itonami\"}",
      "itonamiSchema": "cloud.itonami.profile.v1",
      "cron": true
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
          "ns": "profile",
          "name": "id"
        },
        "animeka"
      ],
      [
        {
          "$edn": "kw",
          "ns": "profile",
          "name": "hermes-compatible"
        },
        true
      ],
      [
        {
          "$edn": "kw",
          "name": "runtime"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "engine"
              },
              {
                "$edn": "kw",
                "name": "itonami-agent"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "scheduler"
              },
              {
                "$edn": "kw",
                "name": "itonami"
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami",
          "name": "schema"
        },
        "cloud.itonami.profile.v1"
      ],
      [
        {
          "$edn": "kw",
          "name": "cron?"
        },
        true
      ]
    ]
  }
] as const;
