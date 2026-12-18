// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/jpn-osaka/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/jpn-osaka/datascript-tx.edn",
  "sourceSha256": "8d6b23205809508c5caceda55066bd001864bcacb526131960e666bcd98fe89d",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "JpnOsakaDatascriptTxEntry"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":ordinance/country",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "country",
    "osdkProperty": "ordinanceCountry",
    "occurrences": 2
  },
  {
    "ednKey": ":ordinance/enacted-date",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "enacted-date",
    "osdkProperty": "ordinanceEnactedDate",
    "occurrences": 1
  },
  {
    "ednKey": ":ordinance/id",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "id",
    "osdkProperty": "ordinanceId",
    "occurrences": 2
  },
  {
    "ednKey": ":ordinance/kind",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "kind",
    "osdkProperty": "ordinanceKind",
    "occurrences": 2
  },
  {
    "ednKey": ":ordinance/last-revised-date",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "last-revised-date",
    "osdkProperty": "ordinanceLastRevisedDate",
    "occurrences": 2
  },
  {
    "ednKey": ":ordinance/municipality",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "municipality",
    "osdkProperty": "ordinanceMunicipality",
    "occurrences": 2
  },
  {
    "ednKey": ":ordinance/number",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "number",
    "osdkProperty": "ordinanceNumber",
    "occurrences": 2
  },
  {
    "ednKey": ":ordinance/retrieved-at",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "retrieved-at",
    "osdkProperty": "ordinanceRetrievedAt",
    "occurrences": 2
  },
  {
    "ednKey": ":ordinance/title",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "title",
    "osdkProperty": "ordinanceTitle",
    "occurrences": 2
  },
  {
    "ednKey": ":ordinance/topic",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "topic",
    "osdkProperty": "ordinanceTopic",
    "occurrences": 2
  },
  {
    "ednKey": ":ordinance/url",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "url",
    "osdkProperty": "ordinanceUrl",
    "occurrences": 2
  },
  {
    "ednKey": ":ordinance/url-provenance",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "url-provenance",
    "osdkProperty": "ordinanceUrlProvenance",
    "occurrences": 2
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "JpnOsakaDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/jpn-osaka/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/jpn-osaka/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/jpn-osaka/datascript-tx.edn#item[0]",
      "ordinanceKind": ":ordinance",
      "ordinanceMunicipality": "osaka",
      "ordinanceRetrievedAt": "2026-07-17",
      "ordinanceCountry": "JPN",
      "ordinanceUrl": "https://www.city.osaka.lg.jp/kankyo/page/0000009868.html",
      "ordinanceLastRevisedDate": "2024-03-29",
      "ordinanceNumber": "平成19年大阪市条例第54号",
      "ordinanceUrlProvenance": ":official-city-osaka-lg-jp",
      "ordinanceTopic": "[\":public-health\",\":public-space\"]",
      "ordinanceTitle": "大阪市路上喫煙の防止に関する条例 (Osaka City Ordinance on the Prevention of Street Smoking)",
      "ordinanceId": "osaka.rojo-kitsuen-boshi-jorei-2007",
      "ordinanceEnactedDate": ""
    }
  },
  {
    "objectApiName": "JpnOsakaDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/jpn-osaka/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/jpn-osaka/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/jpn-osaka/datascript-tx.edn#item[1]",
      "ordinanceKind": ":ordinance",
      "ordinanceMunicipality": "osaka",
      "ordinanceRetrievedAt": "2026-07-17",
      "ordinanceCountry": "JPN",
      "ordinanceUrl": "https://www.city.osaka.lg.jp/kensetsu/cmsfiles/contents/0000074/74392/shin_160301jourei.pdf",
      "ordinanceLastRevisedDate": "2016-03-01",
      "ordinanceNumber": "平成22年条例第4号（制定 平成22年2月26日）",
      "ordinanceUrlProvenance": ":official-city-osaka-lg-jp",
      "ordinanceTopic": "[\":transport\",\":urban-planning\"]",
      "ordinanceTitle": "大阪市自転車駐車場の附置等に関する条例 (Osaka City Ordinance on the Mandatory Provision of Bicycle Parking Facilities)",
      "ordinanceId": "osaka.jitensha-chushajo-fuchi-jorei-2010",
      "ordinanceEnactedDate": "2010-02-26"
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
              "name": "kind",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "ordinance"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "municipality",
              "ns": "ordinance"
            },
            "osaka"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "ordinance"
            },
            "2026-07-17"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "ordinance"
            },
            "JPN"
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "ordinance"
            },
            "https://www.city.osaka.lg.jp/kankyo/page/0000009868.html"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "ordinance"
            },
            "2024-03-29"
          ],
          [
            {
              "$edn": "kw",
              "name": "number",
              "ns": "ordinance"
            },
            "平成19年大阪市条例第54号"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "official-city-osaka-lg-jp"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "ordinance"
            },
            {
              "$edn": "set",
              "items": [
                {
                  "$edn": "kw",
                  "name": "public-health"
                },
                {
                  "$edn": "kw",
                  "name": "public-space"
                }
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "ordinance"
            },
            "大阪市路上喫煙の防止に関する条例 (Osaka City Ordinance on the Prevention of Street Smoking)"
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "ordinance"
            },
            "osaka.rojo-kitsuen-boshi-jorei-2007"
          ]
        ],
        "defaultNs": "ordinance"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "ordinance"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "municipality",
              "ns": "ordinance"
            },
            "osaka"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "ordinance"
            },
            "2026-07-17"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "ordinance"
            },
            "JPN"
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "ordinance"
            },
            "https://www.city.osaka.lg.jp/kensetsu/cmsfiles/contents/0000074/74392/shin_160301jourei.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "ordinance"
            },
            "2016-03-01"
          ],
          [
            {
              "$edn": "kw",
              "name": "number",
              "ns": "ordinance"
            },
            "平成22年条例第4号（制定 平成22年2月26日）"
          ],
          [
            {
              "$edn": "kw",
              "name": "enacted-date",
              "ns": "ordinance"
            },
            "2010-02-26"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "official-city-osaka-lg-jp"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "ordinance"
            },
            {
              "$edn": "set",
              "items": [
                {
                  "$edn": "kw",
                  "name": "transport"
                },
                {
                  "$edn": "kw",
                  "name": "urban-planning"
                }
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "ordinance"
            },
            "大阪市自転車駐車場の附置等に関する条例 (Osaka City Ordinance on the Mandatory Provision of Bicycle Parking Facilities)"
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "ordinance"
            },
            "osaka.jitensha-chushajo-fuchi-jorei-2010"
          ]
        ],
        "defaultNs": "ordinance"
      }
    ]
  }
] as const;
