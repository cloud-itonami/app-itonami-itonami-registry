// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: absorbed/animeka-actor/storage-profile.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "absorbed/animeka-actor/storage-profile.edn",
  "sourceSha256": "33f1c0a5bc118dd413d967b6eed0079616be6667225bc7740cbe7b45aa320c0f",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "AnimekaActorStorageProfileRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":mutation/membrane",
    "keyKind": "keyword",
    "namespace": "mutation",
    "localName": "membrane",
    "osdkProperty": "mutationMembrane",
    "occurrences": 1
  },
  {
    "ednKey": ":persistence/shape",
    "keyKind": "keyword",
    "namespace": "persistence",
    "localName": "shape",
    "osdkProperty": "persistenceShape",
    "occurrences": 1
  },
  {
    "ednKey": ":profile/id",
    "keyKind": "keyword",
    "namespace": "profile",
    "localName": "id",
    "osdkProperty": "profileId",
    "occurrences": 1
  },
  {
    "ednKey": ":query/api",
    "keyKind": "keyword",
    "namespace": "query",
    "localName": "api",
    "osdkProperty": "queryApi",
    "occurrences": 1
  },
  {
    "ednKey": ":query/location",
    "keyKind": "keyword",
    "namespace": "query",
    "localName": "location",
    "osdkProperty": "queryLocation",
    "occurrences": 1
  },
  {
    "ednKey": ":query/remote-capability?",
    "keyKind": "keyword",
    "namespace": "query",
    "localName": "remote-capability?",
    "osdkProperty": "queryRemoteCapability",
    "occurrences": 1
  },
  {
    "ednKey": ":remote/head",
    "keyKind": "keyword",
    "namespace": "remote",
    "localName": "head",
    "osdkProperty": "remoteHead",
    "occurrences": 1
  },
  {
    "ednKey": ":remote/payload",
    "keyKind": "keyword",
    "namespace": "remote",
    "localName": "payload",
    "osdkProperty": "remotePayload",
    "occurrences": 1
  },
  {
    "ednKey": ":remote/transport",
    "keyKind": "keyword",
    "namespace": "remote",
    "localName": "transport",
    "osdkProperty": "remoteTransport",
    "occurrences": 1
  },
  {
    "ednKey": ":repo/kind",
    "keyKind": "keyword",
    "namespace": "repo",
    "localName": "kind",
    "osdkProperty": "repoKind",
    "occurrences": 1
  },
  {
    "ednKey": ":working-edn/editable?",
    "keyKind": "keyword",
    "namespace": "working-edn",
    "localName": "editable?",
    "osdkProperty": "workingEdnEditable",
    "occurrences": 1
  },
  {
    "ednKey": ":working-edn/private-git-policy",
    "keyKind": "keyword",
    "namespace": "working-edn",
    "localName": "private-git-policy",
    "osdkProperty": "workingEdnPrivateGitPolicy",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "AnimekaActorStorageProfileRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::absorbed/animeka-actor/storage-profile.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::absorbed/animeka-actor/storage-profile.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::absorbed/animeka-actor/storage-profile.edn#root",
      "profileId": ":kotoba/local-agent-kagi-chunks-v1",
      "repoKind": ":actor",
      "queryLocation": ":local",
      "queryApi": ":datomic-datascript-subset",
      "queryRemoteCapability": false,
      "workingEdnEditable": true,
      "workingEdnPrivateGitPolicy": ":deny",
      "mutationMembrane": ":reconcile",
      "persistenceShape": ":append-only-transactions",
      "remotePayload": ":kagi-chunked-edn",
      "remoteHead": ":kotobase",
      "remoteTransport": ":datalad"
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
          "ns": "profile",
          "name": "id"
        },
        {
          "$edn": "kw",
          "ns": "kotoba",
          "name": "local-agent-kagi-chunks-v1"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "repo",
          "name": "kind"
        },
        {
          "$edn": "kw",
          "name": "actor"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "query",
          "name": "location"
        },
        {
          "$edn": "kw",
          "name": "local"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "query",
          "name": "api"
        },
        {
          "$edn": "kw",
          "name": "datomic-datascript-subset"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "query",
          "name": "remote-capability?"
        },
        false
      ],
      [
        {
          "$edn": "kw",
          "ns": "working-edn",
          "name": "editable?"
        },
        true
      ],
      [
        {
          "$edn": "kw",
          "ns": "working-edn",
          "name": "private-git-policy"
        },
        {
          "$edn": "kw",
          "name": "deny"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "mutation",
          "name": "membrane"
        },
        {
          "$edn": "kw",
          "name": "reconcile"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "persistence",
          "name": "shape"
        },
        {
          "$edn": "kw",
          "name": "append-only-transactions"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "remote",
          "name": "payload"
        },
        {
          "$edn": "kw",
          "name": "kagi-chunked-edn"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "remote",
          "name": "head"
        },
        {
          "$edn": "kw",
          "name": "kotobase"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "remote",
          "name": "transport"
        },
        {
          "$edn": "kw",
          "name": "datalad"
        }
      ]
    ]
  }
] as const;
