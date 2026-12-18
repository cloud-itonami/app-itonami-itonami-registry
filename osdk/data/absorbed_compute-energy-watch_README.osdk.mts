// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: absorbed/compute-energy-watch/README.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "absorbed/compute-energy-watch/README.edn",
  "sourceSha256": "9310869da1ea48fec5bfe4c1b411426465c066530dd9550012b1d107f6bfa749",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ComputeEnergyWatchReadmeRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":canonical-metadata",
    "keyKind": "keyword",
    "localName": "canonical-metadata",
    "osdkProperty": "canonicalMetadata",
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
    "ednKey": ":name",
    "keyKind": "keyword",
    "localName": "name",
    "osdkProperty": "name",
    "occurrences": 1
  },
  {
    "ednKey": ":schema",
    "keyKind": "keyword",
    "localName": "schema",
    "osdkProperty": "schema",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ComputeEnergyWatchReadmeRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::absorbed/compute-energy-watch/README.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::absorbed/compute-energy-watch/README.edn",
      "title": "app-itonami-compute-energy-watch",
      "schema": "etzhayyim.repository/v1",
      "name": "app-itonami-compute-energy-watch",
      "kind": ":app",
      "canonicalMetadata": ":edn"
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
          "name": "schema"
        },
        "etzhayyim.repository/v1"
      ],
      [
        {
          "$edn": "kw",
          "name": "name"
        },
        "app-itonami-compute-energy-watch"
      ],
      [
        {
          "$edn": "kw",
          "name": "kind"
        },
        {
          "$edn": "kw",
          "name": "app"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "canonical-metadata"
        },
        {
          "$edn": "kw",
          "name": "edn"
        }
      ]
    ]
  }
] as const;
