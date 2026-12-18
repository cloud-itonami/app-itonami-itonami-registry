// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: absorbed/animeka-actor/clips/hoshi-tsuri.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "absorbed/animeka-actor/clips/hoshi-tsuri.edn",
  "sourceSha256": "69d7df57780feac9d1a008cf2fa9f1256267204c5f2a7b103015243b375d44c2",
  "artifactKind": "data-record",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ClipsHoshiTsuriEntry"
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
    "objectApiName": "ClipsHoshiTsuriEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::absorbed/animeka-actor/clips/hoshi-tsuri.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::absorbed/animeka-actor/clips/hoshi-tsuri.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::absorbed/animeka-actor/clips/hoshi-tsuri.edn#item[0]",
      "dbId": -1,
      "clipClipId": "hoshi-tsuri",
      "clipTitle": "星を釣る少女",
      "clipLogline": "屋根の上で釣り竿を振る少女は、夜空から一番小さな星を釣り上げて弟の常夜灯にする。",
      "clipGenre": "ファンタジー",
      "clipPremise": ":anime",
      "clipDurationTarget": 50,
      "clipScenes": "[{:seq 0, :setting \"夜の屋根の上\", :shots [{:seq 0, :duration 7, :speaker :girl, :prompt \"anime style, vertical 9:16, girl sitting on a tiled rooftop at night casting a fishing rod toward the starry sky, town lights below, deep blue palette, whimsical mood\", :subtitle \"今夜こそ、釣れますように。\"} {:seq 1, :duration 7, :speaker :narration, :prompt \"anime style, vertical 9:16, the fishing line arcing up among the stars, its hook glinting between constellations, wide fantastical sky shot\", :subtitle \"星の海は、今日も大漁じゃない。\"}]} {:seq 1, :setting \"星の海\", :shots [{:seq 0, :duration 7, :speaker :girl, :prompt \"anime style, vertical 9:16, the rod bending as something tugs, girl bracing her feet on the roof ridge, determined expression, dynamic angle\", :subtitle \"きたっ……！\"} {:seq 1, :duration 8, :speaker :narration, :prompt \"anime style, vertical 9:16, a tiny star fighting on the line like a firefly comet, spiraling light trails across the night, spectacular animation\", :subtitle \"いちばん小さい星は、いちばん元気。\"} {:seq 2, :duration 7, :speaker :girl, :prompt \"anime style, vertical 9:16, girl gently catching the small star in both hands, its light illuminating her face, tender close-up\", :subtitle \"つかまえた。もう大丈夫。\"}]} {:seq 2, :setting \"弟の部屋\", :shots [{:seq 0, :duration 7, :speaker :girl, :prompt \"anime style, vertical 9:16, girl placing the little star inside a glass jar beside her sleeping brother's bed, soft warm glow filling the room\", :subtitle \"こわい夢、これで平気だよ。\"} {:seq 1, :duration 7, :speaker :narration, :prompt \"anime style, vertical 9:16, the star pulsing softly like a heartbeat as both children sleep, camera pulling back through the window to the waiting night sky, quiet ending\", :subtitle \"夜空は、ひとつ分だけ暗くなった。\"}]}]"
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
            "hoshi-tsuri"
          ],
          [
            {
              "$edn": "kw",
              "ns": "clip",
              "name": "title"
            },
            "星を釣る少女"
          ],
          [
            {
              "$edn": "kw",
              "ns": "clip",
              "name": "logline"
            },
            "屋根の上で釣り竿を振る少女は、夜空から一番小さな星を釣り上げて弟の常夜灯にする。"
          ],
          [
            {
              "$edn": "kw",
              "ns": "clip",
              "name": "genre"
            },
            "ファンタジー"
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
            50
          ],
          [
            {
              "$edn": "kw",
              "ns": "clip",
              "name": "scenes"
            },
            "[{:seq 0, :setting \"夜の屋根の上\", :shots [{:seq 0, :duration 7, :speaker :girl, :prompt \"anime style, vertical 9:16, girl sitting on a tiled rooftop at night casting a fishing rod toward the starry sky, town lights below, deep blue palette, whimsical mood\", :subtitle \"今夜こそ、釣れますように。\"} {:seq 1, :duration 7, :speaker :narration, :prompt \"anime style, vertical 9:16, the fishing line arcing up among the stars, its hook glinting between constellations, wide fantastical sky shot\", :subtitle \"星の海は、今日も大漁じゃない。\"}]} {:seq 1, :setting \"星の海\", :shots [{:seq 0, :duration 7, :speaker :girl, :prompt \"anime style, vertical 9:16, the rod bending as something tugs, girl bracing her feet on the roof ridge, determined expression, dynamic angle\", :subtitle \"きたっ……！\"} {:seq 1, :duration 8, :speaker :narration, :prompt \"anime style, vertical 9:16, a tiny star fighting on the line like a firefly comet, spiraling light trails across the night, spectacular animation\", :subtitle \"いちばん小さい星は、いちばん元気。\"} {:seq 2, :duration 7, :speaker :girl, :prompt \"anime style, vertical 9:16, girl gently catching the small star in both hands, its light illuminating her face, tender close-up\", :subtitle \"つかまえた。もう大丈夫。\"}]} {:seq 2, :setting \"弟の部屋\", :shots [{:seq 0, :duration 7, :speaker :girl, :prompt \"anime style, vertical 9:16, girl placing the little star inside a glass jar beside her sleeping brother's bed, soft warm glow filling the room\", :subtitle \"こわい夢、これで平気だよ。\"} {:seq 1, :duration 7, :speaker :narration, :prompt \"anime style, vertical 9:16, the star pulsing softly like a heartbeat as both children sleep, camera pulling back through the window to the waiting night sky, quiet ending\", :subtitle \"夜空は、ひとつ分だけ暗くなった。\"}]}]"
          ]
        ]
      }
    ]
  }
] as const;
