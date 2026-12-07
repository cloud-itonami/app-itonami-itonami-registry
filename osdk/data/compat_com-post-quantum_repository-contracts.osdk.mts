// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: compat/com-post-quantum/repository-contracts.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "compat/com-post-quantum/repository-contracts.edn",
  "sourceSha256": "5acdd44c9a4e0caf9b4aa1934333cbb1808f5f05bd6502e39b5b9e1edf28cbd1",
  "artifactKind": "policy",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ComPostQuantumRepositoryContractsRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":canonical-metadata-format",
    "keyKind": "keyword",
    "localName": "canonical-metadata-format",
    "osdkProperty": "canonicalMetadataFormat",
    "occurrences": 1
  },
  {
    "ednKey": ":clean-room-runtime",
    "keyKind": "keyword",
    "localName": "clean-room-runtime",
    "osdkProperty": "cleanRoomRuntime",
    "occurrences": 1
  },
  {
    "ednKey": ":clojure",
    "keyKind": "keyword",
    "localName": "clojure",
    "osdkProperty": "clojure",
    "occurrences": 1
  },
  {
    "ednKey": ":external-wire-formats",
    "keyKind": "keyword",
    "localName": "external-wire-formats",
    "osdkProperty": "externalWireFormats",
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
    "ednKey": ":legacy-source",
    "keyKind": "keyword",
    "localName": "legacy-source",
    "osdkProperty": "legacySource",
    "occurrences": 1
  },
  {
    "ednKey": ":repository",
    "keyKind": "keyword",
    "localName": "repository",
    "osdkProperty": "repository",
    "occurrences": 1
  },
  {
    "ednKey": ":schema",
    "keyKind": "keyword",
    "localName": "schema",
    "osdkProperty": "schema",
    "occurrences": 1
  },
  {
    "ednKey": ":schema-version",
    "keyKind": "keyword",
    "localName": "schema-version",
    "osdkProperty": "schemaVersion",
    "occurrences": 1
  },
  {
    "ednKey": ":source-of-truth",
    "keyKind": "keyword",
    "localName": "source-of-truth",
    "osdkProperty": "sourceOfTruth",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ComPostQuantumRepositoryContractsRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-post-quantum/repository-contracts.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-post-quantum/repository-contracts.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-post-quantum/repository-contracts.edn#root",
      "schemaVersion": 1,
      "repository": "kotoba-lang/com-post-quantum",
      "kind": ":compat-library",
      "canonicalMetadataFormat": ":edn",
      "sourceOfTruth": "{\":clojure\":\"methods\",\":clean-room-runtime\":\"src/main.py\",\":schema\":\"schema/post_quantum.kotoba\"}",
      "externalWireFormats": "[\":openapi-json\",\":actor-manifest-json\"]",
      "legacySource": "etzhayyim/root:20-actors/post_quantum_compat"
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
          "name": "schema-version"
        },
        1
      ],
      [
        {
          "$edn": "kw",
          "name": "repository"
        },
        "kotoba-lang/com-post-quantum"
      ],
      [
        {
          "$edn": "kw",
          "name": "kind"
        },
        {
          "$edn": "kw",
          "name": "compat-library"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "canonical-metadata-format"
        },
        {
          "$edn": "kw",
          "name": "edn"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "source-of-truth"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "clojure"
              },
              "methods"
            ],
            [
              {
                "$edn": "kw",
                "name": "clean-room-runtime"
              },
              "src/main.py"
            ],
            [
              {
                "$edn": "kw",
                "name": "schema"
              },
              "schema/post_quantum.kotoba"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "external-wire-formats"
        },
        {
          "$edn": "set",
          "items": [
            {
              "$edn": "kw",
              "name": "openapi-json"
            },
            {
              "$edn": "kw",
              "name": "actor-manifest-json"
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "legacy-source"
        },
        "etzhayyim/root:20-actors/post_quantum_compat"
      ]
    ]
  }
] as const;
