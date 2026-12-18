// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: compat/com-slack/connector.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "compat/com-slack/connector.edn",
  "sourceSha256": "18a0ff4a07e9293e34c0a7b796233ba4dd0816a4653a3d194499ee50bc857f7e",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ComSlackConnectorRecord",
  "ComSlackConnectorConnectorToolsItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":authority",
    "keyKind": "keyword",
    "localName": "authority",
    "osdkProperty": "authority",
    "occurrences": 1
  },
  {
    "ednKey": ":connector/auth-kind",
    "keyKind": "keyword",
    "namespace": "connector",
    "localName": "auth-kind",
    "osdkProperty": "connectorAuthKind",
    "occurrences": 1
  },
  {
    "ednKey": ":connector/auth-pkce?",
    "keyKind": "keyword",
    "namespace": "connector",
    "localName": "auth-pkce?",
    "osdkProperty": "connectorAuthPkce",
    "occurrences": 1
  },
  {
    "ednKey": ":connector/base-scopes",
    "keyKind": "keyword",
    "namespace": "connector",
    "localName": "base-scopes",
    "osdkProperty": "connectorBaseScopes",
    "occurrences": 1
  },
  {
    "ednKey": ":connector/client-id-env",
    "keyKind": "keyword",
    "namespace": "connector",
    "localName": "client-id-env",
    "osdkProperty": "connectorClientIdEnv",
    "occurrences": 1
  },
  {
    "ednKey": ":connector/description",
    "keyKind": "keyword",
    "namespace": "connector",
    "localName": "description",
    "osdkProperty": "connectorDescription",
    "occurrences": 4
  },
  {
    "ednKey": ":connector/docs-url",
    "keyKind": "keyword",
    "namespace": "connector",
    "localName": "docs-url",
    "osdkProperty": "connectorDocsUrl",
    "occurrences": 1
  },
  {
    "ednKey": ":connector/effect",
    "keyKind": "keyword",
    "namespace": "connector",
    "localName": "effect",
    "osdkProperty": "connectorEffect",
    "occurrences": 4
  },
  {
    "ednKey": ":connector/id",
    "keyKind": "keyword",
    "namespace": "connector",
    "localName": "id",
    "osdkProperty": "connectorId",
    "occurrences": 1
  },
  {
    "ednKey": ":connector/name",
    "keyKind": "keyword",
    "namespace": "connector",
    "localName": "name",
    "osdkProperty": "connectorName",
    "occurrences": 5
  },
  {
    "ednKey": ":connector/namespace",
    "keyKind": "keyword",
    "namespace": "connector",
    "localName": "namespace",
    "osdkProperty": "connectorNamespace",
    "occurrences": 1
  },
  {
    "ednKey": ":connector/origin-domain",
    "keyKind": "keyword",
    "namespace": "connector",
    "localName": "origin-domain",
    "osdkProperty": "connectorOriginDomain",
    "occurrences": 1
  },
  {
    "ednKey": ":connector/scopes",
    "keyKind": "keyword",
    "namespace": "connector",
    "localName": "scopes",
    "osdkProperty": "connectorScopes",
    "occurrences": 5
  },
  {
    "ednKey": ":connector/summary",
    "keyKind": "keyword",
    "namespace": "connector",
    "localName": "summary",
    "osdkProperty": "connectorSummary",
    "occurrences": 1
  },
  {
    "ednKey": ":connector/tools",
    "keyKind": "keyword",
    "namespace": "connector",
    "localName": "tools",
    "osdkProperty": "connectorTools",
    "occurrences": 1
  },
  {
    "ednKey": ":connector/var",
    "keyKind": "keyword",
    "namespace": "connector",
    "localName": "var",
    "osdkProperty": "connectorVar",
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
    "objectApiName": "ComSlackConnectorRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-slack/connector.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-slack/connector.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-slack/connector.edn#root",
      "schema": "kotoba.connector.repository.v1",
      "connectorDocsUrl": "https://api.slack.com/methods",
      "connectorOriginDomain": "slack.com",
      "connectorBaseScopes": "[]",
      "connectorId": "com.slack",
      "connectorVar": "provider",
      "connectorScopes": "[\"channels:history\",\"channels:read\",\"chat:write\",\"users:read\"]",
      "authority": "90-docs/adr/2608097000-connector-plane-one-repo-per-connector.edn",
      "connectorNamespace": "slack.connector",
      "connectorAuthKind": ":oauth2",
      "connectorAuthPkce": false,
      "connectorSummary": "Read channels and history, post messages, look up users.",
      "connectorName": "Slack",
      "connectorClientIdEnv": "SLACK_CLIENT_ID",
      "connectorTools": "[{\":connector/name\":\"slack_channel_history\",\":connector/effect\":\":read\",\":connector/scopes\":[\"channels:history\"],\":connector/description\":\"Recent messages in a channel.\"},{\":connector/name\":\"slack_list_channels\",\":connector/effect\":\":read\",\":connector/scopes\":[\"channels:read\"],\":connector/description\":\"Public channels in the workspace.\"},{\":connector/name\":\"slack_list_users\",\":connector/effect\":\":read\",\":connector/scopes\":[\"users:read\"],\":connector/description\":\"Members of the workspace.\"},{\":connector/name\":\"slack_post_message\",\":connector/effect\":\":write\",\":connector/scopes\":[\"chat:write\"],\":connector/description\":\"Post a message to a channel.\"}]"
    }
  },
  {
    "objectApiName": "ComSlackConnectorConnectorToolsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-slack/connector.edn#:connector/tools[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-slack/connector.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-slack/connector.edn#:connector/tools[0]",
      "connectorName": "slack_channel_history",
      "connectorEffect": ":read",
      "connectorScopes": "[\"channels:history\"]",
      "connectorDescription": "Recent messages in a channel."
    }
  },
  {
    "objectApiName": "ComSlackConnectorConnectorToolsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-slack/connector.edn#:connector/tools[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-slack/connector.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-slack/connector.edn#:connector/tools[1]",
      "connectorName": "slack_list_channels",
      "connectorEffect": ":read",
      "connectorScopes": "[\"channels:read\"]",
      "connectorDescription": "Public channels in the workspace."
    }
  },
  {
    "objectApiName": "ComSlackConnectorConnectorToolsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-slack/connector.edn#:connector/tools[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-slack/connector.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-slack/connector.edn#:connector/tools[2]",
      "connectorName": "slack_list_users",
      "connectorEffect": ":read",
      "connectorScopes": "[\"users:read\"]",
      "connectorDescription": "Members of the workspace."
    }
  },
  {
    "objectApiName": "ComSlackConnectorConnectorToolsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-slack/connector.edn#:connector/tools[3]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-slack/connector.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-slack/connector.edn#:connector/tools[3]",
      "connectorName": "slack_post_message",
      "connectorEffect": ":write",
      "connectorScopes": "[\"chat:write\"]",
      "connectorDescription": "Post a message to a channel."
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
        "kotoba.connector.repository.v1"
      ],
      [
        {
          "$edn": "kw",
          "ns": "connector",
          "name": "docs-url"
        },
        "https://api.slack.com/methods"
      ],
      [
        {
          "$edn": "kw",
          "ns": "connector",
          "name": "origin-domain"
        },
        "slack.com"
      ],
      [
        {
          "$edn": "kw",
          "ns": "connector",
          "name": "base-scopes"
        },
        {
          "$edn": "vec",
          "items": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "connector",
          "name": "id"
        },
        "com.slack"
      ],
      [
        {
          "$edn": "kw",
          "ns": "connector",
          "name": "var"
        },
        "provider"
      ],
      [
        {
          "$edn": "kw",
          "ns": "connector",
          "name": "scopes"
        },
        {
          "$edn": "vec",
          "items": [
            "channels:history",
            "channels:read",
            "chat:write",
            "users:read"
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "authority"
        },
        "90-docs/adr/2608097000-connector-plane-one-repo-per-connector.edn"
      ],
      [
        {
          "$edn": "kw",
          "ns": "connector",
          "name": "namespace"
        },
        "slack.connector"
      ],
      [
        {
          "$edn": "kw",
          "ns": "connector",
          "name": "auth-kind"
        },
        {
          "$edn": "kw",
          "name": "oauth2"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "connector",
          "name": "auth-pkce?"
        },
        false
      ],
      [
        {
          "$edn": "kw",
          "ns": "connector",
          "name": "summary"
        },
        "Read channels and history, post messages, look up users."
      ],
      [
        {
          "$edn": "kw",
          "ns": "connector",
          "name": "name"
        },
        "Slack"
      ],
      [
        {
          "$edn": "kw",
          "ns": "connector",
          "name": "client-id-env"
        },
        "SLACK_CLIENT_ID"
      ],
      [
        {
          "$edn": "kw",
          "ns": "connector",
          "name": "tools"
        },
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "connector",
                    "name": "name"
                  },
                  "slack_channel_history"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "connector",
                    "name": "effect"
                  },
                  {
                    "$edn": "kw",
                    "name": "read"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "connector",
                    "name": "scopes"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "channels:history"
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "connector",
                    "name": "description"
                  },
                  "Recent messages in a channel."
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "connector",
                    "name": "name"
                  },
                  "slack_list_channels"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "connector",
                    "name": "effect"
                  },
                  {
                    "$edn": "kw",
                    "name": "read"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "connector",
                    "name": "scopes"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "channels:read"
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "connector",
                    "name": "description"
                  },
                  "Public channels in the workspace."
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "connector",
                    "name": "name"
                  },
                  "slack_list_users"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "connector",
                    "name": "effect"
                  },
                  {
                    "$edn": "kw",
                    "name": "read"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "connector",
                    "name": "scopes"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "users:read"
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "connector",
                    "name": "description"
                  },
                  "Members of the workspace."
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "connector",
                    "name": "name"
                  },
                  "slack_post_message"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "connector",
                    "name": "effect"
                  },
                  {
                    "$edn": "kw",
                    "name": "write"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "connector",
                    "name": "scopes"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "chat:write"
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "connector",
                    "name": "description"
                  },
                  "Post a message to a channel."
                ]
              ]
            }
          ]
        }
      ]
    ]
  }
] as const;
