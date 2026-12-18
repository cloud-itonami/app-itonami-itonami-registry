// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: compat/com-accelbyte/q9-soak-observation.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "compat/com-accelbyte/q9-soak-observation.edn",
  "sourceSha256": "419d194cbefe1135adf3a8adbdf9a4a6f770ea1e7c067110520dd730d262e4c8",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ComAccelbyteQ9SoakObservationRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":consumer-cutover-authorized",
    "keyKind": "keyword",
    "localName": "consumer-cutover-authorized",
    "osdkProperty": "consumerCutoverAuthorized",
    "occurrences": 1
  },
  {
    "ednKey": ":kotoba.lang.q9.soak-observation/version",
    "keyKind": "keyword",
    "namespace": "kotoba.lang.q9.soak-observation",
    "localName": "version",
    "osdkProperty": "kotobaLangQ9SoakObservationVersion",
    "occurrences": 1
  },
  {
    "ednKey": ":note",
    "keyKind": "keyword",
    "localName": "note",
    "osdkProperty": "note",
    "occurrences": 1
  },
  {
    "ednKey": ":prior-qualified-revision",
    "keyKind": "keyword",
    "localName": "prior-qualified-revision",
    "osdkProperty": "priorQualifiedRevision",
    "occurrences": 1
  },
  {
    "ednKey": ":prior-receipt-cid",
    "keyKind": "keyword",
    "localName": "prior-receipt-cid",
    "osdkProperty": "priorReceiptCid",
    "occurrences": 1
  },
  {
    "ednKey": ":qualification-artifacts-unchanged",
    "keyKind": "keyword",
    "localName": "qualification-artifacts-unchanged",
    "osdkProperty": "qualificationArtifactsUnchanged",
    "occurrences": 1
  },
  {
    "ednKey": ":sequence",
    "keyKind": "keyword",
    "localName": "sequence",
    "osdkProperty": "sequence",
    "occurrences": 1
  },
  {
    "ednKey": ":tranche",
    "keyKind": "keyword",
    "localName": "tranche",
    "osdkProperty": "tranche",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ComAccelbyteQ9SoakObservationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-accelbyte/q9-soak-observation.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-accelbyte/q9-soak-observation.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-accelbyte/q9-soak-observation.edn#root",
      "kotobaLangQ9SoakObservationVersion": 1,
      "tranche": ":wave-1-tranche-1",
      "sequence": 2,
      "priorQualifiedRevision": "f3cf038f9103cd564221aaba421140a02347cb1c",
      "priorReceiptCid": "e9cd64eecd6c956c5c55be611b6a86a4f96c2e20b482cf471b18f2de17e61045",
      "qualificationArtifactsUnchanged": true,
      "consumerCutoverAuthorized": false,
      "note": "Operational observation only; authority remains fail-closed until three distinct receipts and 604800 seconds."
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
          "ns": "kotoba.lang.q9.soak-observation",
          "name": "version"
        },
        1
      ],
      [
        {
          "$edn": "kw",
          "name": "tranche"
        },
        {
          "$edn": "kw",
          "name": "wave-1-tranche-1"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "sequence"
        },
        2
      ],
      [
        {
          "$edn": "kw",
          "name": "prior-qualified-revision"
        },
        "f3cf038f9103cd564221aaba421140a02347cb1c"
      ],
      [
        {
          "$edn": "kw",
          "name": "prior-receipt-cid"
        },
        "e9cd64eecd6c956c5c55be611b6a86a4f96c2e20b482cf471b18f2de17e61045"
      ],
      [
        {
          "$edn": "kw",
          "name": "qualification-artifacts-unchanged"
        },
        true
      ],
      [
        {
          "$edn": "kw",
          "name": "consumer-cutover-authorized"
        },
        false
      ],
      [
        {
          "$edn": "kw",
          "name": "note"
        },
        "Operational observation only; authority remains fail-closed until three distinct receipts and 604800 seconds."
      ]
    ]
  }
] as const;
