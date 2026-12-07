// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: compat/com-github/connector.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "compat/com-github/connector.edn",
  "sourceSha256": "ba9c82c0b8aa81081a68a4974976981357333e3f5a84ec1ff9a0bdf26837a818",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ComGithubConnectorRecord",
  "ComGithubConnectorConnectorToolsItem"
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
    "occurrences": 7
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
    "occurrences": 7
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
    "occurrences": 8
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
    "occurrences": 8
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
    "objectApiName": "ComGithubConnectorRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-github/connector.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-github/connector.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-github/connector.edn#root",
      "schema": "kotoba.connector.repository.v1",
      "connectorDocsUrl": "https://docs.github.com/rest",
      "connectorOriginDomain": "github.com",
      "connectorBaseScopes": "[]",
      "connectorId": "com.github",
      "connectorVar": "provider",
      "connectorScopes": "[\"read:org\",\"read:user\",\"repo\"]",
      "authority": "90-docs/adr/2608097000-connector-plane-one-repo-per-connector.edn",
      "connectorNamespace": "github.connector",
      "connectorAuthKind": ":oauth2",
      "connectorAuthPkce": false,
      "connectorSummary": "Repositories, issues and pull requests on GitHub.",
      "connectorName": "GitHub",
      "connectorClientIdEnv": "GITHUB_CLIENT_ID",
      "connectorTools": "[{\":connector/name\":\"github_create_issue\",\":connector/effect\":\":write\",\":connector/scopes\":[\"repo\"],\":connector/description\":\"Open an issue on a repository.\"},{\":connector/name\":\"github_get_authenticated_user\",\":connector/effect\":\":read\",\":connector/scopes\":[\"read:user\"],\":connector/description\":\"The account this grant belongs to.\"},{\":connector/name\":\"github_get_repository\",\":connector/effect\":\":read\",\":connector/scopes\":[\"repo\"],\":connector/description\":\"One repository's metadata.\"},{\":connector/name\":\"github_list_issues\",\":connector/effect\":\":read\",\":connector/scopes\":[\"repo\"],\":connector/description\":\"Issues on a repository. Pull requests are excluded — GitHub returns them from this endpoint too, and a caller asking for issues does not mean PRs.\"},{\":connector/name\":\"github_list_organizations\",\":connector/effect\":\":read\",\":connector/scopes\":[\"read:org\"],\":connector/description\":\"Organizations this grant can see.\"},{\":connector/name\":\"github_list_pull_requests\",\":connector/effect\":\":read\",\":connector/scopes\":[\"repo\"],\":connector/description\":\"Pull requests on a repository.\"},{\":connector/name\":\"github_list_repositories\",\":connector/effect\":\":read\",\":connector/scopes\":[\"repo\"],\":connector/description\":\"Repositories this grant can see, most recently pushed first.\"}]"
    }
  },
  {
    "objectApiName": "ComGithubConnectorConnectorToolsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-github/connector.edn#:connector/tools[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-github/connector.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-github/connector.edn#:connector/tools[0]",
      "connectorName": "github_create_issue",
      "connectorEffect": ":write",
      "connectorScopes": "[\"repo\"]",
      "connectorDescription": "Open an issue on a repository."
    }
  },
  {
    "objectApiName": "ComGithubConnectorConnectorToolsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-github/connector.edn#:connector/tools[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-github/connector.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-github/connector.edn#:connector/tools[1]",
      "connectorName": "github_get_authenticated_user",
      "connectorEffect": ":read",
      "connectorScopes": "[\"read:user\"]",
      "connectorDescription": "The account this grant belongs to."
    }
  },
  {
    "objectApiName": "ComGithubConnectorConnectorToolsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-github/connector.edn#:connector/tools[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-github/connector.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-github/connector.edn#:connector/tools[2]",
      "connectorName": "github_get_repository",
      "connectorEffect": ":read",
      "connectorScopes": "[\"repo\"]",
      "connectorDescription": "One repository's metadata."
    }
  },
  {
    "objectApiName": "ComGithubConnectorConnectorToolsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-github/connector.edn#:connector/tools[3]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-github/connector.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-github/connector.edn#:connector/tools[3]",
      "connectorName": "github_list_issues",
      "connectorEffect": ":read",
      "connectorScopes": "[\"repo\"]",
      "connectorDescription": "Issues on a repository. Pull requests are excluded — GitHub returns them from this endpoint too, and a caller asking for issues does not mean PRs."
    }
  },
  {
    "objectApiName": "ComGithubConnectorConnectorToolsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-github/connector.edn#:connector/tools[4]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-github/connector.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-github/connector.edn#:connector/tools[4]",
      "connectorName": "github_list_organizations",
      "connectorEffect": ":read",
      "connectorScopes": "[\"read:org\"]",
      "connectorDescription": "Organizations this grant can see."
    }
  },
  {
    "objectApiName": "ComGithubConnectorConnectorToolsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-github/connector.edn#:connector/tools[5]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-github/connector.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-github/connector.edn#:connector/tools[5]",
      "connectorName": "github_list_pull_requests",
      "connectorEffect": ":read",
      "connectorScopes": "[\"repo\"]",
      "connectorDescription": "Pull requests on a repository."
    }
  },
  {
    "objectApiName": "ComGithubConnectorConnectorToolsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-github/connector.edn#:connector/tools[6]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-github/connector.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-github/connector.edn#:connector/tools[6]",
      "connectorName": "github_list_repositories",
      "connectorEffect": ":read",
      "connectorScopes": "[\"repo\"]",
      "connectorDescription": "Repositories this grant can see, most recently pushed first."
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
        "https://docs.github.com/rest"
      ],
      [
        {
          "$edn": "kw",
          "ns": "connector",
          "name": "origin-domain"
        },
        "github.com"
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
        "com.github"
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
            "read:org",
            "read:user",
            "repo"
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
        "github.connector"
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
        "Repositories, issues and pull requests on GitHub."
      ],
      [
        {
          "$edn": "kw",
          "ns": "connector",
          "name": "name"
        },
        "GitHub"
      ],
      [
        {
          "$edn": "kw",
          "ns": "connector",
          "name": "client-id-env"
        },
        "GITHUB_CLIENT_ID"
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
                  "github_create_issue"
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
                      "repo"
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "connector",
                    "name": "description"
                  },
                  "Open an issue on a repository."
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
                  "github_get_authenticated_user"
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
                      "read:user"
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "connector",
                    "name": "description"
                  },
                  "The account this grant belongs to."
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
                  "github_get_repository"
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
                      "repo"
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "connector",
                    "name": "description"
                  },
                  "One repository's metadata."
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
                  "github_list_issues"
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
                      "repo"
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "connector",
                    "name": "description"
                  },
                  "Issues on a repository. Pull requests are excluded — GitHub returns them from this endpoint too, and a caller asking for issues does not mean PRs."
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
                  "github_list_organizations"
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
                      "read:org"
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "connector",
                    "name": "description"
                  },
                  "Organizations this grant can see."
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
                  "github_list_pull_requests"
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
                      "repo"
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "connector",
                    "name": "description"
                  },
                  "Pull requests on a repository."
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
                  "github_list_repositories"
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
                      "repo"
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "connector",
                    "name": "description"
                  },
                  "Repositories this grant can see, most recently pushed first."
                ]
              ]
            }
          ]
        }
      ]
    ]
  }
] as const;
