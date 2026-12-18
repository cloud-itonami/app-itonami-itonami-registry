// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: compat/com-acorrd-standards/policy.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "compat/com-acorrd-standards/policy.edn",
  "sourceSha256": "9cdb20fa1e4656120e772706de8c239535310e39a1298cadc544933436809dc5",
  "artifactKind": "policy",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ComAcorrdStandardsPolicyRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":allow",
    "keyKind": "keyword",
    "localName": "allow",
    "osdkProperty": "allow",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ComAcorrdStandardsPolicyRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-acorrd-standards/policy.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-acorrd-standards/policy.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-acorrd-standards/policy.edn#root",
      "allow": "[[\":cap/call\",7],[\":cap/call\",23]]"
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
          "name": "allow"
        },
        {
          "$edn": "set",
          "items": [
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "ns": "cap",
                  "name": "call"
                },
                7
              ]
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "ns": "cap",
                  "name": "call"
                },
                23
              ]
            }
          ]
        }
      ]
    ]
  }
] as const;
