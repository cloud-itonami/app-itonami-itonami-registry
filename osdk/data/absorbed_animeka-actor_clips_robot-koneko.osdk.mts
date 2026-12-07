// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: absorbed/animeka-actor/clips/robot-koneko.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "absorbed/animeka-actor/clips/robot-koneko.edn",
  "sourceSha256": "12760a816380e65fd3c18ce0bfd68cefce32b4e0e907e2a3b31417710d49f2c1",
  "artifactKind": "data-record",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ClipsRobotKonekoEntry"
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
    "objectApiName": "ClipsRobotKonekoEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::absorbed/animeka-actor/clips/robot-koneko.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::absorbed/animeka-actor/clips/robot-koneko.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::absorbed/animeka-actor/clips/robot-koneko.edn#item[0]",
      "dbId": -1,
      "clipClipId": "robot-koneko",
      "clipTitle": "ロボットと子猫",
      "clipLogline": "配達ロボットが雨の路地で子猫を拾い、届け先を自分の充電ポートに書き換える。",
      "clipGenre": "SFハートフル",
      "clipPremise": ":anime",
      "clipDurationTarget": 40,
      "clipScenes": "[{:seq 0, :setting \"雨の路地裏\", :shots [{:seq 0, :duration 6, :speaker :narration, :prompt \"anime style, vertical 9:16, small delivery robot rolling through a rainy back alley at night, neon reflections on wet asphalt, cardboard box on its tray, cinematic anime lighting\", :subtitle \"配達まで、あと三十分。\"} {:seq 1, :duration 7, :speaker :robot, :prompt \"anime style, vertical 9:16, the robot's round lens eye noticing a tiny kitten sheltering under a vending machine, rain streaks, tender framing\", :subtitle \"……体温、検知。\"}]} {:seq 1, :setting \"路地・雨宿り\", :shots [{:seq 0, :duration 7, :speaker :robot, :prompt \"anime style, vertical 9:16, robot extending a little umbrella arm over the kitten, kitten blinking up, warm light from a street lamp, heartwarming two-shot\", :subtitle \"雨は、荷物に良くない。きみにも。\"} {:seq 1, :duration 7, :speaker :kitten, :prompt \"anime style, vertical 9:16, kitten climbing onto the robot's cargo tray and curling up beside the box, cozy close-up, soft cel shading\", :subtitle \"みゃう。\"}]} {:seq 2, :setting \"充電ステーション\", :shots [{:seq 0, :duration 7, :speaker :robot, :prompt \"anime style, vertical 9:16, robot updating its delivery screen, destination rewritten to 'home', kitten asleep on the tray, gentle glow of the display\", :subtitle \"配達先を変更します——わたしの家に。\"} {:seq 1, :duration 6, :speaker :narration, :prompt \"anime style, vertical 9:16, charging station at dawn, robot docked with the kitten sleeping against its warm side, rain stopped, morning light, peaceful ending\", :subtitle \"その夜、荷物はふたつになった。\"}]}]"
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
            "robot-koneko"
          ],
          [
            {
              "$edn": "kw",
              "ns": "clip",
              "name": "title"
            },
            "ロボットと子猫"
          ],
          [
            {
              "$edn": "kw",
              "ns": "clip",
              "name": "logline"
            },
            "配達ロボットが雨の路地で子猫を拾い、届け先を自分の充電ポートに書き換える。"
          ],
          [
            {
              "$edn": "kw",
              "ns": "clip",
              "name": "genre"
            },
            "SFハートフル"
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
            40
          ],
          [
            {
              "$edn": "kw",
              "ns": "clip",
              "name": "scenes"
            },
            "[{:seq 0, :setting \"雨の路地裏\", :shots [{:seq 0, :duration 6, :speaker :narration, :prompt \"anime style, vertical 9:16, small delivery robot rolling through a rainy back alley at night, neon reflections on wet asphalt, cardboard box on its tray, cinematic anime lighting\", :subtitle \"配達まで、あと三十分。\"} {:seq 1, :duration 7, :speaker :robot, :prompt \"anime style, vertical 9:16, the robot's round lens eye noticing a tiny kitten sheltering under a vending machine, rain streaks, tender framing\", :subtitle \"……体温、検知。\"}]} {:seq 1, :setting \"路地・雨宿り\", :shots [{:seq 0, :duration 7, :speaker :robot, :prompt \"anime style, vertical 9:16, robot extending a little umbrella arm over the kitten, kitten blinking up, warm light from a street lamp, heartwarming two-shot\", :subtitle \"雨は、荷物に良くない。きみにも。\"} {:seq 1, :duration 7, :speaker :kitten, :prompt \"anime style, vertical 9:16, kitten climbing onto the robot's cargo tray and curling up beside the box, cozy close-up, soft cel shading\", :subtitle \"みゃう。\"}]} {:seq 2, :setting \"充電ステーション\", :shots [{:seq 0, :duration 7, :speaker :robot, :prompt \"anime style, vertical 9:16, robot updating its delivery screen, destination rewritten to 'home', kitten asleep on the tray, gentle glow of the display\", :subtitle \"配達先を変更します——わたしの家に。\"} {:seq 1, :duration 6, :speaker :narration, :prompt \"anime style, vertical 9:16, charging station at dawn, robot docked with the kitten sleeping against its warm side, rain stopped, morning light, peaceful ending\", :subtitle \"その夜、荷物はふたつになった。\"}]}]"
          ]
        ]
      }
    ]
  }
] as const;
