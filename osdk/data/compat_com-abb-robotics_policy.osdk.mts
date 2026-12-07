// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: compat/com-abb-robotics/policy.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "compat/com-abb-robotics/policy.edn",
  "sourceSha256": "51622a6948aeb72f2d5e47acdf65c81be527ce05f96144a1a2071791e1ae63bd",
  "artifactKind": "policy",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ComAbbRoboticsPolicyRecord"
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
    "objectApiName": "ComAbbRoboticsPolicyRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-abb-robotics/policy.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-abb-robotics/policy.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-abb-robotics/policy.edn#root",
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
