// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: compat/com-github/fixtures/demo.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "compat/com-github/fixtures/demo.edn",
  "sourceSha256": "8b37d2f443440387d7c0d0ff3fd4229fc2dceff876c491765892e7b1fce1d67f",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "FixturesDemoRecord",
  "FixturesDemoEdnVecItemsEdnKwNameGetReposKotobaLangDemoIssuesStateAllPerPage100Item",
  "FixturesDemoEdnVecItemsEdnKwNameGetReposKotobaLangDemoPullsStateAllPerPage100Item"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":check_runs",
    "keyKind": "keyword",
    "localName": "check_runs",
    "osdkProperty": "checkRuns",
    "occurrences": 1
  },
  {
    "ednKey": ":closed",
    "keyKind": "keyword",
    "localName": "closed",
    "osdkProperty": "closed",
    "occurrences": 1
  },
  {
    "ednKey": ":conclusion",
    "keyKind": "keyword",
    "localName": "conclusion",
    "osdkProperty": "conclusion",
    "occurrences": 2
  },
  {
    "ednKey": ":data",
    "keyKind": "keyword",
    "localName": "data",
    "osdkProperty": "data",
    "occurrences": 1
  },
  {
    "ednKey": ":id",
    "keyKind": "keyword",
    "localName": "id",
    "osdkProperty": "id",
    "occurrences": 7
  },
  {
    "ednKey": ":login",
    "keyKind": "keyword",
    "localName": "login",
    "osdkProperty": "login",
    "occurrences": 1
  },
  {
    "ednKey": ":name",
    "keyKind": "keyword",
    "localName": "name",
    "osdkProperty": "name",
    "occurrences": 4
  },
  {
    "ednKey": ":nodes",
    "keyKind": "keyword",
    "localName": "nodes",
    "osdkProperty": "nodes",
    "occurrences": 2
  },
  {
    "ednKey": ":number",
    "keyKind": "keyword",
    "localName": "number",
    "osdkProperty": "number",
    "occurrences": 3
  },
  {
    "ednKey": ":organization",
    "keyKind": "keyword",
    "localName": "organization",
    "osdkProperty": "organization",
    "occurrences": 1
  },
  {
    "ednKey": ":projectsV2",
    "keyKind": "keyword",
    "localName": "projectsV2",
    "osdkProperty": "projectsv2",
    "occurrences": 2
  },
  {
    "ednKey": ":repository",
    "keyKind": "keyword",
    "localName": "repository",
    "osdkProperty": "repository",
    "occurrences": 1
  },
  {
    "ednKey": ":state",
    "keyKind": "keyword",
    "localName": "state",
    "osdkProperty": "state",
    "occurrences": 2
  },
  {
    "ednKey": ":status",
    "keyKind": "keyword",
    "localName": "status",
    "osdkProperty": "status",
    "occurrences": 2
  },
  {
    "ednKey": ":title",
    "keyKind": "keyword",
    "localName": "title",
    "osdkProperty": "title",
    "occurrences": 3
  },
  {
    "ednKey": ":workflow_runs",
    "keyKind": "keyword",
    "localName": "workflow_runs",
    "osdkProperty": "workflowRuns",
    "occurrences": 1
  },
  {
    "ednKey": ":workflows",
    "keyKind": "keyword",
    "localName": "workflows",
    "osdkProperty": "workflows",
    "occurrences": 1
  },
  {
    "ednKey": "{\"$edn\":\"vec\",\"items\":[{\"$edn\":\"kw\",\"name\":\"get\"},\"/orgs/kotoba-lang\"]}",
    "keyKind": "other",
    "localName": "{\"$edn\":\"vec\",\"items\":[{\"$edn\":\"kw\",\"name\":\"get\"},\"/orgs/kotoba-lang\"]}",
    "osdkProperty": "ednVecItemsEdnKwNameGetOrgsKotobaLang",
    "occurrences": 1
  },
  {
    "ednKey": "{\"$edn\":\"vec\",\"items\":[{\"$edn\":\"kw\",\"name\":\"get\"},\"/repos/kotoba-lang/demo\"]}",
    "keyKind": "other",
    "localName": "{\"$edn\":\"vec\",\"items\":[{\"$edn\":\"kw\",\"name\":\"get\"},\"/repos/kotoba-lang/demo\"]}",
    "osdkProperty": "ednVecItemsEdnKwNameGetReposKotobaLangDemo",
    "occurrences": 1
  },
  {
    "ednKey": "{\"$edn\":\"vec\",\"items\":[{\"$edn\":\"kw\",\"name\":\"get\"},\"/repos/kotoba-lang/demo/actions/runs?per_page=100\"]}",
    "keyKind": "other",
    "localName": "{\"$edn\":\"vec\",\"items\":[{\"$edn\":\"kw\",\"name\":\"get\"},\"/repos/kotoba-lang/demo/actions/runs?per_page=100\"]}",
    "osdkProperty": "ednVecItemsEdnKwNameGetReposKotobaLangDemoActionsRunsPerPage100",
    "occurrences": 1
  },
  {
    "ednKey": "{\"$edn\":\"vec\",\"items\":[{\"$edn\":\"kw\",\"name\":\"get\"},\"/repos/kotoba-lang/demo/actions/workflows?per_page=100\"]}",
    "keyKind": "other",
    "localName": "{\"$edn\":\"vec\",\"items\":[{\"$edn\":\"kw\",\"name\":\"get\"},\"/repos/kotoba-lang/demo/actions/workflows?per_page=100\"]}",
    "osdkProperty": "ednVecItemsEdnKwNameGetReposKotobaLangDemoActionsWorkflowsPerPage100",
    "occurrences": 1
  },
  {
    "ednKey": "{\"$edn\":\"vec\",\"items\":[{\"$edn\":\"kw\",\"name\":\"get\"},\"/repos/kotoba-lang/demo/commits/HEAD/check-runs?per_page=100\"]}",
    "keyKind": "other",
    "localName": "{\"$edn\":\"vec\",\"items\":[{\"$edn\":\"kw\",\"name\":\"get\"},\"/repos/kotoba-lang/demo/commits/HEAD/check-runs?per_page=100\"]}",
    "osdkProperty": "ednVecItemsEdnKwNameGetReposKotobaLangDemoCommitsHeadCheckRunsPerPage100",
    "occurrences": 1
  },
  {
    "ednKey": "{\"$edn\":\"vec\",\"items\":[{\"$edn\":\"kw\",\"name\":\"get\"},\"/repos/kotoba-lang/demo/issues?state=all&per_page=100\"]}",
    "keyKind": "other",
    "localName": "{\"$edn\":\"vec\",\"items\":[{\"$edn\":\"kw\",\"name\":\"get\"},\"/repos/kotoba-lang/demo/issues?state=all&per_page=100\"]}",
    "osdkProperty": "ednVecItemsEdnKwNameGetReposKotobaLangDemoIssuesStateAllPerPage100",
    "occurrences": 1
  },
  {
    "ednKey": "{\"$edn\":\"vec\",\"items\":[{\"$edn\":\"kw\",\"name\":\"get\"},\"/repos/kotoba-lang/demo/pulls?state=all&per_page=100\"]}",
    "keyKind": "other",
    "localName": "{\"$edn\":\"vec\",\"items\":[{\"$edn\":\"kw\",\"name\":\"get\"},\"/repos/kotoba-lang/demo/pulls?state=all&per_page=100\"]}",
    "osdkProperty": "ednVecItemsEdnKwNameGetReposKotobaLangDemoPullsStateAllPerPage100",
    "occurrences": 1
  },
  {
    "ednKey": "{\"$edn\":\"vec\",\"items\":[{\"$edn\":\"kw\",\"name\":\"post\"},\"/graphql\"]}",
    "keyKind": "other",
    "localName": "{\"$edn\":\"vec\",\"items\":[{\"$edn\":\"kw\",\"name\":\"post\"},\"/graphql\"]}",
    "osdkProperty": "ednVecItemsEdnKwNamePostGraphql",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "FixturesDemoRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-github/fixtures/demo.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-github/fixtures/demo.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-github/fixtures/demo.edn#root",
      "ednVecItemsEdnKwNameGetOrgsKotobaLang": "{\":login\":\"kotoba-lang\"}",
      "ednVecItemsEdnKwNameGetReposKotobaLangDemo": "{\":id\":1,\":name\":\"demo\"}",
      "ednVecItemsEdnKwNameGetReposKotobaLangDemoIssuesStateAllPerPage100": "[{\":id\":10,\":number\":1,\":title\":\"Common workflow\",\":state\":\"open\"}]",
      "ednVecItemsEdnKwNameGetReposKotobaLangDemoPullsStateAllPerPage100": "[{\":id\":11,\":number\":2,\":title\":\"Ship harness\",\":state\":\"open\"}]",
      "ednVecItemsEdnKwNameGetReposKotobaLangDemoActionsWorkflowsPerPage100": "{\":workflows\":[{\":id\":20,\":name\":\"ci\"}]}",
      "ednVecItemsEdnKwNameGetReposKotobaLangDemoActionsRunsPerPage100": "{\":workflow_runs\":[{\":id\":21,\":name\":\"ci\",\":status\":\"completed\",\":conclusion\":\"success\"}]}",
      "ednVecItemsEdnKwNameGetReposKotobaLangDemoCommitsHeadCheckRunsPerPage100": "{\":check_runs\":[{\":id\":22,\":name\":\"test\",\":status\":\"completed\",\":conclusion\":\"success\"}]}",
      "ednVecItemsEdnKwNamePostGraphql": "{\":data\":{\":organization\":{\":projectsV2\":{\":nodes\":[{\":id\":\"P1\",\":number\":1,\":title\":\"Roadmap\",\":closed\":false}]}},\":repository\":{\":projectsV2\":{\":nodes\":[]}}}}"
    }
  },
  {
    "objectApiName": "FixturesDemoEdnVecItemsEdnKwNameGetReposKotobaLangDemoIssuesStateAllPerPage100Item",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-github/fixtures/demo.edn#{\"$edn\":\"vec\",\"items\":[{\"$edn\":\"kw\",\"name\":\"get\"},\"/repos/kotoba-lang/demo/issues?state=all&per_page=100\"]}[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-github/fixtures/demo.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-github/fixtures/demo.edn#{\"$edn\":\"vec\",\"items\":[{\"$edn\":\"kw\",\"name\":\"get\"},\"/repos/kotoba-lang/demo/issues?state=all&per_page=100\"]}[0]",
      "id": 10,
      "number": 1,
      "state": "open"
    }
  },
  {
    "objectApiName": "FixturesDemoEdnVecItemsEdnKwNameGetReposKotobaLangDemoPullsStateAllPerPage100Item",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-github/fixtures/demo.edn#{\"$edn\":\"vec\",\"items\":[{\"$edn\":\"kw\",\"name\":\"get\"},\"/repos/kotoba-lang/demo/pulls?state=all&per_page=100\"]}[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-github/fixtures/demo.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-github/fixtures/demo.edn#{\"$edn\":\"vec\",\"items\":[{\"$edn\":\"kw\",\"name\":\"get\"},\"/repos/kotoba-lang/demo/pulls?state=all&per_page=100\"]}[0]",
      "id": 11,
      "number": 2,
      "state": "open"
    }
  }
] as const;

export const CANONICAL_EDN_FORMS = [
  {
    "$edn": "map",
    "entries": [
      [
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "kw",
              "name": "get"
            },
            "/orgs/kotoba-lang"
          ]
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "login"
              },
              "kotoba-lang"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "kw",
              "name": "get"
            },
            "/repos/kotoba-lang/demo"
          ]
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "id"
              },
              1
            ],
            [
              {
                "$edn": "kw",
                "name": "name"
              },
              "demo"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "kw",
              "name": "get"
            },
            "/repos/kotoba-lang/demo/issues?state=all&per_page=100"
          ]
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
                    "name": "id"
                  },
                  10
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "number"
                  },
                  1
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "Common workflow"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "state"
                  },
                  "open"
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "kw",
              "name": "get"
            },
            "/repos/kotoba-lang/demo/pulls?state=all&per_page=100"
          ]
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
                    "name": "id"
                  },
                  11
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "number"
                  },
                  2
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "title"
                  },
                  "Ship harness"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "state"
                  },
                  "open"
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "kw",
              "name": "get"
            },
            "/repos/kotoba-lang/demo/actions/workflows?per_page=100"
          ]
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "workflows"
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
                          "name": "id"
                        },
                        20
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "ci"
                      ]
                    ]
                  }
                ]
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "kw",
              "name": "get"
            },
            "/repos/kotoba-lang/demo/actions/runs?per_page=100"
          ]
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "workflow_runs"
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
                          "name": "id"
                        },
                        21
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "ci"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "status"
                        },
                        "completed"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "conclusion"
                        },
                        "success"
                      ]
                    ]
                  }
                ]
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "kw",
              "name": "get"
            },
            "/repos/kotoba-lang/demo/commits/HEAD/check-runs?per_page=100"
          ]
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "check_runs"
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
                          "name": "id"
                        },
                        22
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "test"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "status"
                        },
                        "completed"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "conclusion"
                        },
                        "success"
                      ]
                    ]
                  }
                ]
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "kw",
              "name": "post"
            },
            "/graphql"
          ]
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "data"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "organization"
                    },
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "projectsV2"
                          },
                          {
                            "$edn": "map",
                            "entries": [
                              [
                                {
                                  "$edn": "kw",
                                  "name": "nodes"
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
                                            "name": "id"
                                          },
                                          "P1"
                                        ],
                                        [
                                          {
                                            "$edn": "kw",
                                            "name": "number"
                                          },
                                          1
                                        ],
                                        [
                                          {
                                            "$edn": "kw",
                                            "name": "title"
                                          },
                                          "Roadmap"
                                        ],
                                        [
                                          {
                                            "$edn": "kw",
                                            "name": "closed"
                                          },
                                          false
                                        ]
                                      ]
                                    }
                                  ]
                                }
                              ]
                            ]
                          }
                        ]
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "repository"
                    },
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "projectsV2"
                          },
                          {
                            "$edn": "map",
                            "entries": [
                              [
                                {
                                  "$edn": "kw",
                                  "name": "nodes"
                                },
                                {
                                  "$edn": "vec",
                                  "items": []
                                }
                              ]
                            ]
                          }
                        ]
                      ]
                    }
                  ]
                ]
              }
            ]
          ]
        }
      ]
    ]
  }
] as const;
