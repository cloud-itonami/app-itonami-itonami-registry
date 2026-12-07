// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: compat/com-notion/connector.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "compat/com-notion/connector.edn",
  "sourceSha256": "88320fed0e4780804d3be3a5d828de5f85d0523de1c3dc7cef1b6ea67a4a323f",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ComNotionConnectorRecord",
  "ComNotionConnectorConnectorToolsItem"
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
    "occurrences": 5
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
    "occurrences": 5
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
    "occurrences": 6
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
    "occurrences": 6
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
    "objectApiName": "ComNotionConnectorRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-notion/connector.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-notion/connector.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-notion/connector.edn#root",
      "schema": "kotoba.connector.repository.v1",
      "connectorDocsUrl": "https://developers.notion.com/reference/intro",
      "connectorOriginDomain": "notion.com",
      "connectorBaseScopes": "[]",
      "connectorId": "com.notion",
      "connectorVar": "provider",
      "connectorScopes": "[]",
      "authority": "90-docs/adr/2608097000-connector-plane-one-repo-per-connector.edn",
      "connectorNamespace": "notion.connector",
      "connectorAuthKind": ":oauth2",
      "connectorAuthPkce": false,
      "connectorSummary": "Search a workspace, read pages and databases, create a page.",
      "connectorName": "Notion",
      "connectorClientIdEnv": "NOTION_CLIENT_ID",
      "connectorTools": "[{\":connector/name\":\"notion_create_page\",\":connector/effect\":\":write\",\":connector/scopes\":[],\":connector/description\":\"Create a page under a parent page or database.\"},{\":connector/name\":\"notion_get_block_children\",\":connector/effect\":\":read\",\":connector/scopes\":[],\":connector/description\":\"The blocks inside a page or block — this is where the text lives.\"},{\":connector/name\":\"notion_get_page\",\":connector/effect\":\":read\",\":connector/scopes\":[],\":connector/description\":\"One page's properties. Block content is a separate call — see notion_get_block_children.\"},{\":connector/name\":\"notion_query_database\",\":connector/effect\":\":read\",\":connector/scopes\":[],\":connector/description\":\"Rows of a database, with optional filter and sort.\"},{\":connector/name\":\"notion_search\",\":connector/effect\":\":read\",\":connector/scopes\":[],\":connector/description\":\"Search pages and databases the integration has been shared with.\"}]"
    }
  },
  {
    "objectApiName": "ComNotionConnectorConnectorToolsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-notion/connector.edn#:connector/tools[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-notion/connector.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-notion/connector.edn#:connector/tools[0]",
      "connectorName": "notion_create_page",
      "connectorEffect": ":write",
      "connectorScopes": "[]",
      "connectorDescription": "Create a page under a parent page or database."
    }
  },
  {
    "objectApiName": "ComNotionConnectorConnectorToolsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-notion/connector.edn#:connector/tools[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-notion/connector.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-notion/connector.edn#:connector/tools[1]",
      "connectorName": "notion_get_block_children",
      "connectorEffect": ":read",
      "connectorScopes": "[]",
      "connectorDescription": "The blocks inside a page or block — this is where the text lives."
    }
  },
  {
    "objectApiName": "ComNotionConnectorConnectorToolsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-notion/connector.edn#:connector/tools[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-notion/connector.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-notion/connector.edn#:connector/tools[2]",
      "connectorName": "notion_get_page",
      "connectorEffect": ":read",
      "connectorScopes": "[]",
      "connectorDescription": "One page's properties. Block content is a separate call — see notion_get_block_children."
    }
  },
  {
    "objectApiName": "ComNotionConnectorConnectorToolsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-notion/connector.edn#:connector/tools[3]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-notion/connector.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-notion/connector.edn#:connector/tools[3]",
      "connectorName": "notion_query_database",
      "connectorEffect": ":read",
      "connectorScopes": "[]",
      "connectorDescription": "Rows of a database, with optional filter and sort."
    }
  },
  {
    "objectApiName": "ComNotionConnectorConnectorToolsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-notion/connector.edn#:connector/tools[4]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-notion/connector.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-notion/connector.edn#:connector/tools[4]",
      "connectorName": "notion_search",
      "connectorEffect": ":read",
      "connectorScopes": "[]",
      "connectorDescription": "Search pages and databases the integration has been shared with."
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
        "https://developers.notion.com/reference/intro"
      ],
      [
        {
          "$edn": "kw",
          "ns": "connector",
          "name": "origin-domain"
        },
        "notion.com"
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
        "com.notion"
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
          "items": []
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
        "notion.connector"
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
        "Search a workspace, read pages and databases, create a page."
      ],
      [
        {
          "$edn": "kw",
          "ns": "connector",
          "name": "name"
        },
        "Notion"
      ],
      [
        {
          "$edn": "kw",
          "ns": "connector",
          "name": "client-id-env"
        },
        "NOTION_CLIENT_ID"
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
                  "notion_create_page"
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
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "connector",
                    "name": "description"
                  },
                  "Create a page under a parent page or database."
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
                  "notion_get_block_children"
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
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "connector",
                    "name": "description"
                  },
                  "The blocks inside a page or block — this is where the text lives."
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
                  "notion_get_page"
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
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "connector",
                    "name": "description"
                  },
                  "One page's properties. Block content is a separate call — see notion_get_block_children."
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
                  "notion_query_database"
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
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "connector",
                    "name": "description"
                  },
                  "Rows of a database, with optional filter and sort."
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
                  "notion_search"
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
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "connector",
                    "name": "description"
                  },
                  "Search pages and databases the integration has been shared with."
                ]
              ]
            }
          ]
        }
      ]
    ]
  }
] as const;
