// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: absorbed/animeka-actor/clips/pan-mahou.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "absorbed/animeka-actor/clips/pan-mahou.edn",
  "sourceSha256": "c4ceb5befe743c61915945f1d7828d3b7ac78ebf72caf3fea1b7149845864a90",
  "artifactKind": "data-record",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ClipsPanMahouEntry"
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
    "objectApiName": "ClipsPanMahouEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::absorbed/animeka-actor/clips/pan-mahou.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::absorbed/animeka-actor/clips/pan-mahou.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::absorbed/animeka-actor/clips/pan-mahou.edn#item[0]",
      "dbId": -1,
      "clipClipId": "pan-mahou",
      "clipTitle": "魔法のパン屋の朝",
      "clipLogline": "開店前のパン屋で、見習い魔女のオーブンから焼きたてのパンが小鳥になって逃げ出す。",
      "clipGenre": "コメディ/日常",
      "clipPremise": ":anime",
      "clipDurationTarget": 35,
      "clipScenes": "[{:seq 0, :setting \"開店前の厨房\", :shots [{:seq 0, :duration 7, :speaker :majo, :prompt \"anime style, vertical 9:16, apprentice witch in a baker's apron opening a glowing oven in a cozy bakery kitchen before dawn, flour dust sparkling, warm orange light\", :subtitle \"本日の呪文入りクロワッサン、完成！\"} {:seq 1, :duration 7, :speaker :narration, :prompt \"anime style, vertical 9:16, the croissants sprouting tiny wings and fluttering out of the oven like a flock of birds, comedic chaos, pastry feathers everywhere\", :subtitle \"呪文の分量、まちがえた。\"}]} {:seq 1, :setting \"店内おおさわぎ\", :shots [{:seq 0, :duration 7, :speaker :majo, :prompt \"anime style, vertical 9:16, witch chasing flying bread with a butterfly net between shelves, jam jars wobbling, slapstick action, bright comedy timing\", :subtitle \"待って！ 商品！\"} {:seq 1, :duration 7, :speaker :majo, :prompt \"anime style, vertical 9:16, one croissant bird landing on her head and nesting in her hat, she freezes cross-eyed, cute deadpan close-up\", :subtitle \"……巣、作らないで。\"}]} {:seq 2, :setting \"開店\", :shots [{:seq 0, :duration 7, :speaker :narration, :prompt \"anime style, vertical 9:16, shop door opening to morning customers as croissant birds settle neatly onto the display baskets as if nothing happened, one winks, cheerful ending\", :subtitle \"本日のおすすめは、とれたての焼きたてです。\"}]}]"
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
            "pan-mahou"
          ],
          [
            {
              "$edn": "kw",
              "ns": "clip",
              "name": "title"
            },
            "魔法のパン屋の朝"
          ],
          [
            {
              "$edn": "kw",
              "ns": "clip",
              "name": "logline"
            },
            "開店前のパン屋で、見習い魔女のオーブンから焼きたてのパンが小鳥になって逃げ出す。"
          ],
          [
            {
              "$edn": "kw",
              "ns": "clip",
              "name": "genre"
            },
            "コメディ/日常"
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
            35
          ],
          [
            {
              "$edn": "kw",
              "ns": "clip",
              "name": "scenes"
            },
            "[{:seq 0, :setting \"開店前の厨房\", :shots [{:seq 0, :duration 7, :speaker :majo, :prompt \"anime style, vertical 9:16, apprentice witch in a baker's apron opening a glowing oven in a cozy bakery kitchen before dawn, flour dust sparkling, warm orange light\", :subtitle \"本日の呪文入りクロワッサン、完成！\"} {:seq 1, :duration 7, :speaker :narration, :prompt \"anime style, vertical 9:16, the croissants sprouting tiny wings and fluttering out of the oven like a flock of birds, comedic chaos, pastry feathers everywhere\", :subtitle \"呪文の分量、まちがえた。\"}]} {:seq 1, :setting \"店内おおさわぎ\", :shots [{:seq 0, :duration 7, :speaker :majo, :prompt \"anime style, vertical 9:16, witch chasing flying bread with a butterfly net between shelves, jam jars wobbling, slapstick action, bright comedy timing\", :subtitle \"待って！ 商品！\"} {:seq 1, :duration 7, :speaker :majo, :prompt \"anime style, vertical 9:16, one croissant bird landing on her head and nesting in her hat, she freezes cross-eyed, cute deadpan close-up\", :subtitle \"……巣、作らないで。\"}]} {:seq 2, :setting \"開店\", :shots [{:seq 0, :duration 7, :speaker :narration, :prompt \"anime style, vertical 9:16, shop door opening to morning customers as croissant birds settle neatly onto the display baskets as if nothing happened, one winks, cheerful ending\", :subtitle \"本日のおすすめは、とれたての焼きたてです。\"}]}]"
          ]
        ]
      }
    ]
  }
] as const;
