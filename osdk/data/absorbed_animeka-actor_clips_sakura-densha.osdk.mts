// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: absorbed/animeka-actor/clips/sakura-densha.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "absorbed/animeka-actor/clips/sakura-densha.edn",
  "sourceSha256": "7947ba91c5bc2ed5a76b9c0f0c516a3645094929d50717622fcc9a5a961c2f58",
  "artifactKind": "data-record",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ClipsSakuraDenshaEntry"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":clip/clip-id",
    "keyKind": "keyword",
    "namespace": "clip",
    "localName": "clip-id",
    "osdkProperty": "clipClipId",
    "occurrences": 1
  },
  {
    "ednKey": ":clip/duration-target",
    "keyKind": "keyword",
    "namespace": "clip",
    "localName": "duration-target",
    "osdkProperty": "clipDurationTarget",
    "occurrences": 1
  },
  {
    "ednKey": ":clip/genre",
    "keyKind": "keyword",
    "namespace": "clip",
    "localName": "genre",
    "osdkProperty": "clipGenre",
    "occurrences": 1
  },
  {
    "ednKey": ":clip/logline",
    "keyKind": "keyword",
    "namespace": "clip",
    "localName": "logline",
    "osdkProperty": "clipLogline",
    "occurrences": 1
  },
  {
    "ednKey": ":clip/premise",
    "keyKind": "keyword",
    "namespace": "clip",
    "localName": "premise",
    "osdkProperty": "clipPremise",
    "occurrences": 1
  },
  {
    "ednKey": ":clip/scenes",
    "keyKind": "keyword",
    "namespace": "clip",
    "localName": "scenes",
    "osdkProperty": "clipScenes",
    "occurrences": 1
  },
  {
    "ednKey": ":clip/title",
    "keyKind": "keyword",
    "namespace": "clip",
    "localName": "title",
    "osdkProperty": "clipTitle",
    "occurrences": 1
  },
  {
    "ednKey": ":db/id",
    "keyKind": "keyword",
    "namespace": "db",
    "localName": "id",
    "osdkProperty": "dbId",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ClipsSakuraDenshaEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::absorbed/animeka-actor/clips/sakura-densha.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::absorbed/animeka-actor/clips/sakura-densha.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::absorbed/animeka-actor/clips/sakura-densha.edn#item[0]",
      "dbId": -1,
      "clipClipId": "sakura-densha",
      "clipTitle": "桜と始発電車",
      "clipLogline": "眠れなかった少女が始発電車に乗ると、桜の花びらだけが乗客だった。",
      "clipGenre": "ファンタジー/日常",
      "clipPremise": ":anime",
      "clipDurationTarget": 45,
      "clipScenes": "[{:seq 0, :setting \"夜明け前の無人駅\", :shots [{:seq 0, :duration 7, :speaker :girl, :prompt \"anime style, vertical 9:16, empty rural train platform before dawn, indigo sky, a girl in a school coat alone on a bench, cherry petals drifting, soft cel shading\", :subtitle \"眠れないまま、朝が来ちゃった。\"} {:seq 1, :duration 8, :speaker :narration, :prompt \"anime style, vertical 9:16, first train arriving with warm glowing windows, petals swirling in its wind, wide shot, gentle lighting\", :subtitle \"始発電車は、いつも少しやさしい。\"}]} {:seq 1, :setting \"桜のトンネルを走る車内\", :shots [{:seq 0, :duration 8, :speaker :girl, :prompt \"anime style, vertical 9:16, train interior filled with floating cherry petals instead of passengers, girl's surprised eyes reflecting pink light, dreamy pastel palette\", :subtitle \"……乗客、花びらだけ？\"} {:seq 1, :duration 8, :speaker :girl, :prompt \"anime style, vertical 9:16, girl holding out her palm as a single petal lands on it, close-up, soft focus background of blossoms rushing past the window\", :subtitle \"ひとつだけ、手のひらに。\"} {:seq 2, :duration 7, :speaker :narration, :prompt \"anime style, vertical 9:16, the train running through an endless cherry blossom tunnel, petals streaming like a pink river, sweeping side view\", :subtitle \"春が、線路いっぱいに流れていく。\"}]} {:seq 2, :setting \"終点の海\", :shots [{:seq 0, :duration 7, :speaker :girl, :prompt \"anime style, vertical 9:16, train doors opening to a bright morning sea, petals flying out over the water, girl silhouetted in the doorway smiling, warm sunrise colors\", :subtitle \"着いたら、ちゃんと眠れそう。\"}]}]"
    }
  }
] as const;

export const CANONICAL_EDN_FORMS = [
  {
    "$edn": "vec",
    "items": [
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "ns": "db",
              "name": "id"
            },
            -1
          ],
          [
            {
              "$edn": "kw",
              "ns": "clip",
              "name": "clip-id"
            },
            "sakura-densha"
          ],
          [
            {
              "$edn": "kw",
              "ns": "clip",
              "name": "title"
            },
            "桜と始発電車"
          ],
          [
            {
              "$edn": "kw",
              "ns": "clip",
              "name": "logline"
            },
            "眠れなかった少女が始発電車に乗ると、桜の花びらだけが乗客だった。"
          ],
          [
            {
              "$edn": "kw",
              "ns": "clip",
              "name": "genre"
            },
            "ファンタジー/日常"
          ],
          [
            {
              "$edn": "kw",
              "ns": "clip",
              "name": "premise"
            },
            {
              "$edn": "kw",
              "name": "anime"
            }
          ],
          [
            {
              "$edn": "kw",
              "ns": "clip",
              "name": "duration-target"
            },
            45
          ],
          [
            {
              "$edn": "kw",
              "ns": "clip",
              "name": "scenes"
            },
            "[{:seq 0, :setting \"夜明け前の無人駅\", :shots [{:seq 0, :duration 7, :speaker :girl, :prompt \"anime style, vertical 9:16, empty rural train platform before dawn, indigo sky, a girl in a school coat alone on a bench, cherry petals drifting, soft cel shading\", :subtitle \"眠れないまま、朝が来ちゃった。\"} {:seq 1, :duration 8, :speaker :narration, :prompt \"anime style, vertical 9:16, first train arriving with warm glowing windows, petals swirling in its wind, wide shot, gentle lighting\", :subtitle \"始発電車は、いつも少しやさしい。\"}]} {:seq 1, :setting \"桜のトンネルを走る車内\", :shots [{:seq 0, :duration 8, :speaker :girl, :prompt \"anime style, vertical 9:16, train interior filled with floating cherry petals instead of passengers, girl's surprised eyes reflecting pink light, dreamy pastel palette\", :subtitle \"……乗客、花びらだけ？\"} {:seq 1, :duration 8, :speaker :girl, :prompt \"anime style, vertical 9:16, girl holding out her palm as a single petal lands on it, close-up, soft focus background of blossoms rushing past the window\", :subtitle \"ひとつだけ、手のひらに。\"} {:seq 2, :duration 7, :speaker :narration, :prompt \"anime style, vertical 9:16, the train running through an endless cherry blossom tunnel, petals streaming like a pink river, sweeping side view\", :subtitle \"春が、線路いっぱいに流れていく。\"}]} {:seq 2, :setting \"終点の海\", :shots [{:seq 0, :duration 7, :speaker :girl, :prompt \"anime style, vertical 9:16, train doors opening to a bright morning sea, petals flying out over the water, girl silhouetted in the doorway smiling, warm sunrise colors\", :subtitle \"着いたら、ちゃんと眠れそう。\"}]}]"
          ]
        ]
      }
    ]
  }
] as const;
