// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: compat/com-stripe/schema/customer_policy.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "compat/com-stripe/schema/customer_policy.edn",
  "sourceSha256": "e4e7fda1bcfdf3bb22771fd3802419fcef8880c55d0542db0b53738cca24ad01",
  "artifactKind": "schema",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "SchemaCustomerPolicyRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":kotoba.policy/capabilities",
    "keyKind": "keyword",
    "namespace": "kotoba.policy",
    "localName": "capabilities",
    "osdkProperty": "kotobaPolicyCapabilities",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "SchemaCustomerPolicyRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-stripe/schema/customer_policy.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-stripe/schema/customer_policy.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-stripe/schema/customer_policy.edn#root",
      "kotobaPolicyCapabilities": "[\":graph/kotoba\"]"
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
          "ns": "kotoba.policy",
          "name": "capabilities"
        },
        {
          "$edn": "set",
          "items": [
            {
              "$edn": "kw",
              "ns": "graph",
              "name": "kotoba"
            }
          ]
        }
      ]
    ]
  }
] as const;
