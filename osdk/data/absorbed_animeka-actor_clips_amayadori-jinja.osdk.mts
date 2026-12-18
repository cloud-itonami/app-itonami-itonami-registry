// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: absorbed/animeka-actor/clips/amayadori-jinja.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "absorbed/animeka-actor/clips/amayadori-jinja.edn",
  "sourceSha256": "2e614e2aee05bd6b3645101f1ff786e2576feff69d8cba61934facb3de2f936a",
  "artifactKind": "data-record",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ClipsAmayadoriJinjaEntry"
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
    "objectApiName": "ClipsAmayadoriJinjaEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::absorbed/animeka-actor/clips/amayadori-jinja.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::absorbed/animeka-actor/clips/amayadori-jinja.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::absorbed/animeka-actor/clips/amayadori-jinja.edn#item[0]",
      "dbId": -1,
      "clipClipId": "amayadori-jinja",
      "clipTitle": "雨宿りの神社",
      "clipLogline": "夕立の神社で雨宿りした少年は、同じ軒下に小さな雷の子どもを見つける。",
      "clipGenre": "和風ファンタジー",
      "clipPremise": ":anime",
      "clipDurationTarget": 60,
      "clipScenes": "[{:seq 0, :setting \"夕立の参道\", :shots [{:seq 0, :duration 8, :speaker :boy, :prompt \"anime style, vertical 9:16, sudden summer downpour on an old shrine path, a boy running with his school bag over his head, stone lanterns, saturated greens, dynamic rain animation\", :subtitle \"うわ、降ってきた！\"} {:seq 1, :duration 7, :speaker :narration, :prompt \"anime style, vertical 9:16, boy ducking under the shrine eaves, water dripping from the roof in strings, quiet framing, ambient grey-blue light\", :subtitle \"軒下は、世界でいちばん狭い避難所。\"} {:seq 2, :duration 8, :speaker :boy, :prompt \"anime style, vertical 9:16, boy noticing a tiny glowing creature made of clouds and sparks sitting on the offering box, wide surprised eyes, magical soft glow\", :subtitle \"……なにか、いる。\"}]} {:seq 1, :setting \"軒下のふたり\", :shots [{:seq 0, :duration 7, :speaker :kaminari, :prompt \"anime style, vertical 9:16, the little thunder child sneezing a tiny lightning bolt that fizzles in a puddle, comedic timing, sparks reflected in the rain\", :subtitle \"へっくしゅん！\"} {:seq 1, :duration 8, :speaker :boy, :prompt \"anime style, vertical 9:16, boy offering half of a melon bread to the thunder child, shy gesture, warm colors against the cool rain, gentle close-up\", :subtitle \"半分、いる？\"} {:seq 2, :duration 7, :speaker :kaminari, :prompt \"anime style, vertical 9:16, thunder child munching the bread, glowing brighter and happier, small crackles of friendly lightning, cozy two-shot\", :subtitle \"……おいしい。ぴかぴかする。\"}]} {:seq 2, :setting \"雨上がり\", :shots [{:seq 0, :duration 8, :speaker :narration, :prompt \"anime style, vertical 9:16, rain stopping, the thunder child bowing and rising into the clearing sky as a tiny cloud, sunbeams through wet trees, sparkling droplets\", :subtitle \"お礼は、明日の晴れで。\"} {:seq 1, :duration 7, :speaker :boy, :prompt \"anime style, vertical 9:16, boy waving at the sky under a double rainbow above the shrine gate, puddles mirroring the light, hopeful ending\", :subtitle \"また夕立の日に、ここで。\"}]}]"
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
            "amayadori-jinja"
          ],
          [
            {
              "$edn": "kw",
              "ns": "clip",
              "name": "title"
            },
            "雨宿りの神社"
          ],
          [
            {
              "$edn": "kw",
              "ns": "clip",
              "name": "logline"
            },
            "夕立の神社で雨宿りした少年は、同じ軒下に小さな雷の子どもを見つける。"
          ],
          [
            {
              "$edn": "kw",
              "ns": "clip",
              "name": "genre"
            },
            "和風ファンタジー"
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
            60
          ],
          [
            {
              "$edn": "kw",
              "ns": "clip",
              "name": "scenes"
            },
            "[{:seq 0, :setting \"夕立の参道\", :shots [{:seq 0, :duration 8, :speaker :boy, :prompt \"anime style, vertical 9:16, sudden summer downpour on an old shrine path, a boy running with his school bag over his head, stone lanterns, saturated greens, dynamic rain animation\", :subtitle \"うわ、降ってきた！\"} {:seq 1, :duration 7, :speaker :narration, :prompt \"anime style, vertical 9:16, boy ducking under the shrine eaves, water dripping from the roof in strings, quiet framing, ambient grey-blue light\", :subtitle \"軒下は、世界でいちばん狭い避難所。\"} {:seq 2, :duration 8, :speaker :boy, :prompt \"anime style, vertical 9:16, boy noticing a tiny glowing creature made of clouds and sparks sitting on the offering box, wide surprised eyes, magical soft glow\", :subtitle \"……なにか、いる。\"}]} {:seq 1, :setting \"軒下のふたり\", :shots [{:seq 0, :duration 7, :speaker :kaminari, :prompt \"anime style, vertical 9:16, the little thunder child sneezing a tiny lightning bolt that fizzles in a puddle, comedic timing, sparks reflected in the rain\", :subtitle \"へっくしゅん！\"} {:seq 1, :duration 8, :speaker :boy, :prompt \"anime style, vertical 9:16, boy offering half of a melon bread to the thunder child, shy gesture, warm colors against the cool rain, gentle close-up\", :subtitle \"半分、いる？\"} {:seq 2, :duration 7, :speaker :kaminari, :prompt \"anime style, vertical 9:16, thunder child munching the bread, glowing brighter and happier, small crackles of friendly lightning, cozy two-shot\", :subtitle \"……おいしい。ぴかぴかする。\"}]} {:seq 2, :setting \"雨上がり\", :shots [{:seq 0, :duration 8, :speaker :narration, :prompt \"anime style, vertical 9:16, rain stopping, the thunder child bowing and rising into the clearing sky as a tiny cloud, sunbeams through wet trees, sparkling droplets\", :subtitle \"お礼は、明日の晴れで。\"} {:seq 1, :duration 7, :speaker :boy, :prompt \"anime style, vertical 9:16, boy waving at the sky under a double rainbow above the shrine gate, puddles mirroring the light, hopeful ending\", :subtitle \"また夕立の日に、ここで。\"}]}]"
          ]
        ]
      }
    ]
  }
] as const;
