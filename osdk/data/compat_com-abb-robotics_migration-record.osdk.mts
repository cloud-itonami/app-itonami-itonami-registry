// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: compat/com-abb-robotics/migration-record.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "compat/com-abb-robotics/migration-record.edn",
  "sourceSha256": "34eda3c2ca1bc7834cf22bf99e8c50e4288cc649968e37381e2fe11b95af43f7",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ComAbbRoboticsMigrationRecordRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": "0",
    "keyKind": "other",
    "localName": "0",
    "osdkProperty": "prop0",
    "occurrences": 2
  },
  {
    "ednKey": "1",
    "keyKind": "other",
    "localName": "1",
    "osdkProperty": "prop1",
    "occurrences": 2
  },
  {
    "ednKey": "2",
    "keyKind": "other",
    "localName": "2",
    "osdkProperty": "prop2",
    "occurrences": 2
  },
  {
    "ednKey": "3",
    "keyKind": "other",
    "localName": "3",
    "osdkProperty": "prop3",
    "occurrences": 1
  },
  {
    "ednKey": "4",
    "keyKind": "other",
    "localName": "4",
    "osdkProperty": "prop4",
    "occurrences": 1
  },
  {
    "ednKey": "5",
    "keyKind": "other",
    "localName": "5",
    "osdkProperty": "prop5",
    "occurrences": 1
  },
  {
    "ednKey": ":added",
    "keyKind": "keyword",
    "localName": "added",
    "osdkProperty": "added",
    "occurrences": 1
  },
  {
    "ednKey": ":agrees",
    "keyKind": "keyword",
    "localName": "agrees",
    "osdkProperty": "agrees",
    "occurrences": 1
  },
  {
    "ednKey": ":amu-check",
    "keyKind": "keyword",
    "localName": "amu-check",
    "osdkProperty": "amuCheck",
    "occurrences": 1
  },
  {
    "ednKey": ":amu-compile-native",
    "keyKind": "keyword",
    "localName": "amu-compile-native",
    "osdkProperty": "amuCompileNative",
    "occurrences": 1
  },
  {
    "ednKey": ":artifact",
    "keyKind": "keyword",
    "localName": "artifact",
    "osdkProperty": "artifact",
    "occurrences": 1
  },
  {
    "ednKey": ":as-bool",
    "keyKind": "keyword",
    "localName": "as-bool",
    "osdkProperty": "asBool",
    "occurrences": 1
  },
  {
    "ednKey": ":as-int",
    "keyKind": "keyword",
    "localName": "as-int",
    "osdkProperty": "asInt",
    "occurrences": 1
  },
  {
    "ednKey": ":as-int-trailing-garbage",
    "keyKind": "keyword",
    "localName": "as-int-trailing-garbage",
    "osdkProperty": "asIntTrailingGarbage",
    "occurrences": 1
  },
  {
    "ednKey": ":as-of",
    "keyKind": "keyword",
    "localName": "as-of",
    "osdkProperty": "asOf",
    "occurrences": 1
  },
  {
    "ednKey": ":baseline-paths",
    "keyKind": "keyword",
    "localName": "baseline-paths",
    "osdkProperty": "baselinePaths",
    "occurrences": 1
  },
  {
    "ednKey": ":blocked-layers",
    "keyKind": "keyword",
    "localName": "blocked-layers",
    "osdkProperty": "blockedLayers",
    "occurrences": 1
  },
  {
    "ednKey": ":builds",
    "keyKind": "keyword",
    "localName": "builds",
    "osdkProperty": "builds",
    "occurrences": 1
  },
  {
    "ednKey": ":bytes",
    "keyKind": "keyword",
    "localName": "bytes",
    "osdkProperty": "bytes",
    "occurrences": 2
  },
  {
    "ednKey": ":classifications",
    "keyKind": "keyword",
    "localName": "classifications",
    "osdkProperty": "classifications",
    "occurrences": 1
  },
  {
    "ednKey": ":cleared-by",
    "keyKind": "keyword",
    "localName": "cleared-by",
    "osdkProperty": "clearedBy",
    "occurrences": 1
  },
  {
    "ednKey": ":closes",
    "keyKind": "keyword",
    "localName": "closes",
    "osdkProperty": "closes",
    "occurrences": 1
  },
  {
    "ednKey": ":collides",
    "keyKind": "keyword",
    "localName": "collides",
    "osdkProperty": "collides",
    "occurrences": 1
  },
  {
    "ednKey": ":command",
    "keyKind": "keyword",
    "localName": "command",
    "osdkProperty": "command",
    "occurrences": 3
  },
  {
    "ednKey": ":detail",
    "keyKind": "keyword",
    "localName": "detail",
    "osdkProperty": "detail",
    "occurrences": 2
  },
  {
    "ednKey": ":disagrees",
    "keyKind": "keyword",
    "localName": "disagrees",
    "osdkProperty": "disagrees",
    "occurrences": 1
  },
  {
    "ednKey": ":disposition",
    "keyKind": "keyword",
    "localName": "disposition",
    "osdkProperty": "disposition",
    "occurrences": 1
  },
  {
    "ednKey": ":effects",
    "keyKind": "keyword",
    "localName": "effects",
    "osdkProperty": "effects",
    "occurrences": 1
  },
  {
    "ednKey": ":executed",
    "keyKind": "keyword",
    "localName": "executed",
    "osdkProperty": "executed",
    "occurrences": 1
  },
  {
    "ednKey": ":exit",
    "keyKind": "keyword",
    "localName": "exit",
    "osdkProperty": "exit",
    "occurrences": 2
  },
  {
    "ednKey": ":float-coercion",
    "keyKind": "keyword",
    "localName": "float-coercion",
    "osdkProperty": "floatCoercion",
    "occurrences": 1
  },
  {
    "ednKey": ":gained",
    "keyKind": "keyword",
    "localName": "gained",
    "osdkProperty": "gained",
    "occurrences": 1
  },
  {
    "ednKey": ":generator",
    "keyKind": "keyword",
    "localName": "generator",
    "osdkProperty": "generator",
    "occurrences": 1
  },
  {
    "ednKey": ":harness",
    "keyKind": "keyword",
    "localName": "harness",
    "osdkProperty": "harness",
    "occurrences": 2
  },
  {
    "ednKey": ":input",
    "keyKind": "keyword",
    "localName": "input",
    "osdkProperty": "input",
    "occurrences": 1
  },
  {
    "ednKey": ":kotoba.lang.q9.migration-record/version",
    "keyKind": "keyword",
    "namespace": "kotoba.lang.q9.migration-record",
    "localName": "version",
    "osdkProperty": "kotobaLangQ9MigrationRecordVersion",
    "occurrences": 1
  },
  {
    "ednKey": ":main",
    "keyKind": "keyword",
    "localName": "main",
    "osdkProperty": "main",
    "occurrences": 1
  },
  {
    "ednKey": ":meaning",
    "keyKind": "keyword",
    "localName": "meaning",
    "osdkProperty": "meaning",
    "occurrences": 1
  },
  {
    "ednKey": ":method-note",
    "keyKind": "keyword",
    "localName": "method-note",
    "osdkProperty": "methodNote",
    "occurrences": 1
  },
  {
    "ednKey": ":name",
    "keyKind": "keyword",
    "localName": "name",
    "osdkProperty": "name",
    "occurrences": 1
  },
  {
    "ednKey": ":not-claimed",
    "keyKind": "keyword",
    "localName": "not-claimed",
    "osdkProperty": "notClaimed",
    "occurrences": 1
  },
  {
    "ednKey": ":note",
    "keyKind": "keyword",
    "localName": "note",
    "osdkProperty": "note",
    "occurrences": 1
  },
  {
    "ednKey": ":oracle-expand",
    "keyKind": "keyword",
    "localName": "oracle-expand",
    "osdkProperty": "oracleExpand",
    "occurrences": 2
  },
  {
    "ednKey": ":oracle-float-divergence",
    "keyKind": "keyword",
    "localName": "oracle-float-divergence",
    "osdkProperty": "oracleFloatDivergence",
    "occurrences": 2
  },
  {
    "ednKey": ":oracle-under-jvm",
    "keyKind": "keyword",
    "localName": "oracle-under-jvm",
    "osdkProperty": "oracleUnderJvm",
    "occurrences": 1
  },
  {
    "ednKey": ":oracle-under-nbb",
    "keyKind": "keyword",
    "localName": "oracle-under-nbb",
    "osdkProperty": "oracleUnderNbb",
    "occurrences": 1
  },
  {
    "ednKey": ":parity",
    "keyKind": "keyword",
    "localName": "parity",
    "osdkProperty": "parity",
    "occurrences": 2
  },
  {
    "ednKey": ":paths",
    "keyKind": "keyword",
    "localName": "paths",
    "osdkProperty": "paths",
    "occurrences": 1
  },
  {
    "ednKey": ":reached",
    "keyKind": "keyword",
    "localName": "reached",
    "osdkProperty": "reached",
    "occurrences": 1
  },
  {
    "ednKey": ":reading",
    "keyKind": "keyword",
    "localName": "reading",
    "osdkProperty": "reading",
    "occurrences": 3
  },
  {
    "ednKey": ":record-author",
    "keyKind": "keyword",
    "localName": "record-author",
    "osdkProperty": "recordAuthor",
    "occurrences": 1
  },
  {
    "ednKey": ":regenerated-2026-09-10",
    "keyKind": "keyword",
    "localName": "regenerated-2026-09-10",
    "osdkProperty": "regenerated20260910",
    "occurrences": 1
  },
  {
    "ednKey": ":repository",
    "keyKind": "keyword",
    "localName": "repository",
    "osdkProperty": "repository",
    "occurrences": 1
  },
  {
    "ednKey": ":reserved-name-collision",
    "keyKind": "keyword",
    "localName": "reserved-name-collision",
    "osdkProperty": "reservedNameCollision",
    "occurrences": 1
  },
  {
    "ednKey": ":route-count",
    "keyKind": "keyword",
    "localName": "route-count",
    "osdkProperty": "routeCount",
    "occurrences": 2
  },
  {
    "ednKey": ":status",
    "keyKind": "keyword",
    "localName": "status",
    "osdkProperty": "status",
    "occurrences": 3
  },
  {
    "ednKey": ":the-trap-this-port-walked-into",
    "keyKind": "keyword",
    "localName": "the-trap-this-port-walked-into",
    "osdkProperty": "theTrapThisPortWalkedInto",
    "occurrences": 1
  },
  {
    "ednKey": ":value",
    "keyKind": "keyword",
    "localName": "value",
    "osdkProperty": "value",
    "occurrences": 1
  },
  {
    "ednKey": ":values",
    "keyKind": "keyword",
    "localName": "values",
    "osdkProperty": "values",
    "occurrences": 2
  },
  {
    "ednKey": ":wave",
    "keyKind": "keyword",
    "localName": "wave",
    "osdkProperty": "wave",
    "occurrences": 1
  },
  {
    "ednKey": ":what-did-not-move",
    "keyKind": "keyword",
    "localName": "what-did-not-move",
    "osdkProperty": "whatDidNotMove",
    "occurrences": 1
  },
  {
    "ednKey": ":what-moved",
    "keyKind": "keyword",
    "localName": "what-moved",
    "osdkProperty": "whatMoved",
    "occurrences": 1
  },
  {
    "ednKey": ":what-this-pilot-exercises-that-the-earlier-two-did-not",
    "keyKind": "keyword",
    "localName": "what-this-pilot-exercises-that-the-earlier-two-did-not",
    "osdkProperty": "whatThisPilotExercisesThatTheEarlierTwoDidNot",
    "occurrences": 1
  },
  {
    "ednKey": ":why",
    "keyKind": "keyword",
    "localName": "why",
    "osdkProperty": "why",
    "occurrences": 1
  },
  {
    "ednKey": ":why-this-repository",
    "keyKind": "keyword",
    "localName": "why-this-repository",
    "osdkProperty": "whyThisRepository",
    "occurrences": 1
  },
  {
    "ednKey": "policy.edn",
    "keyKind": "string",
    "localName": "policy.edn",
    "osdkProperty": "policyEdn",
    "occurrences": 1
  },
  {
    "ednKey": "src/abb_robotics/main.cljk",
    "keyKind": "string",
    "localName": "src/abb_robotics/main.cljk",
    "osdkProperty": "srcAbbRoboticsMainCljk",
    "occurrences": 1
  },
  {
    "ednKey": "src/abb_robotics/page_limit.kotoba",
    "keyKind": "string",
    "localName": "src/abb_robotics/page_limit.kotoba",
    "osdkProperty": "srcAbbRoboticsPageLimitKotoba",
    "occurrences": 1
  },
  {
    "ednKey": "src/abb_robotics/paginate.kotoba",
    "keyKind": "string",
    "localName": "src/abb_robotics/paginate.kotoba",
    "osdkProperty": "srcAbbRoboticsPaginateKotoba",
    "occurrences": 1
  },
  {
    "ednKey": "src/abb_robotics/whole_component.kotoba",
    "keyKind": "string",
    "localName": "src/abb_robotics/whole_component.kotoba",
    "osdkProperty": "srcAbbRoboticsWholeComponentKotoba",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ComAbbRoboticsMigrationRecordRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-abb-robotics/migration-record.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-abb-robotics/migration-record.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-abb-robotics/migration-record.edn#root",
      "kotobaLangQ9MigrationRecordVersion": 1,
      "repository": "orgs/kotoba-lang/com-abb-robotics",
      "asOf": "2026-09-10",
      "wave": ":wave-1",
      "disposition": ":partial-and-running",
      "recordAuthor": "whole-component port, third pilot in the cohort",
      "whyThisRepository": "kotoba-lang lang/q9-migration.edn :current-decision names\n  :requalify-wave-1-pilots-as-whole-component-builds as the next action, and as\n  of 2026-09-10 exactly two of the twenty pilots had a whole-component build:\n  com-aadhaar and com-aave. Two is a pattern only if the third one reproduces\n  it, so this is the third.\n\n  The oracles are the same generated actor template. Measured by diffing\n  src/aave/main.cljc against src/abb_robotics/main.cljk with the repository\n  name normalised away: they differ in the docstring and the entity-specs\n  table, and in nothing else.",
      "baselinePaths": "[\"src/abb_robotics/main.cljk\",\"src/abb_robotics/page_limit.kotoba\",\"src/abb_robotics/paginate.kotoba\",\"src/abb_robotics/whole_component.kotoba\",\"policy.edn\"]",
      "classifications": "{\"src/abb_robotics/main.cljk\":\":retained-oracle\",\"src/abb_robotics/page_limit.kotoba\":\":kotoba-only\",\"src/abb_robotics/paginate.kotoba\":\":kotoba-only\",\"src/abb_robotics/whole_component.kotoba\":\":whole-component-entry\",\"policy.edn\":\":declared-capability-grants\"}",
      "reservedNameCollision": "{\":collides\":true,\":name\":\"query\",\":cleared-by\":\":rename-in-the-migrated-component\",\":detail\":\"src/abb_robotics/main.cljk declares a public `query`, which the pure\\n   S-expression core reserved as a head on 2026-09-06. The migrated component\\n   names the same operation store-query. The oracle is unchanged -- nothing was\\n   renamed in the .cljc -- which is the second of the two options\\n   lang/q9-wave1-tranche-1.edn :reserved-name-collision names, and the same one\\n   com-aadhaar and com-aave took. Third pilot, same resolution.\"}",
      "whatThisPilotExercisesThatTheEarlierTwoDidNot": "TWO refs on one spec. `:refs {:parentPartId \"Part\" :childPartId \"Part\"}`\n  on BOM. In com-aave every spec was `:refs {}` and expand folded over nothing;\n  in com-aadhaar five specs carried exactly one ref, and a fold over one is not\n  a fold. Here `refs-of` returns a comma-separated list of two pairs and expand\n  parses it as a LIST on the production path for the first time.\n\n  It is asserted by execution, not by inspection -- see :executed below.",
      "theTrapThisPortWalkedInto": "The oracle-expand selectors were carried over from com-aadhaar asking for\n  `{\"expand\":\"identityId\"}`. BOM has no identityId. Left unchanged, every\n  selector would have named a field that does not exist, expand would have\n  folded over nothing, and all four arms would have returned the unexpanded\n  record -- four green assertions measuring an empty fold, in the very port\n  whose novelty is that the fold now runs twice. The field names were corrected\n  to parentPartId / childPartId and a fifth selector asking for BOTH was added.\n\n  This is the same shape as the reserved-name collision one layer up: the port\n  is mechanical enough that the parts which must NOT be mechanical are the ones\n  to check.",
      "builds": "{\":amu-check\":{\":command\":\"amu check <abs>/src/abb_robotics/whole_component.kotoba --jvm-free --policy <abs>/policy.edn\",\":status\":\":ok\",\":exit\":0,\":effects\":[[\":cap/call\",\":clock/now\"],[\":cap/call\",\":entropy/draw\"]]},\":amu-compile-native\":{\":command\":\"amu compile <abs>/src/abb_robotics/whole_component.kotoba --target aarch64-macos --policy <abs>/policy.edn --output <abs>/abb_robotics.kexe\",\":status\":\":ok\",\":exit\":0,\":bytes\":237456,\":note\":\"com-aadhaar's is 236678 bytes from the same template with a different entity table.\"},\":paths\":\"Absolute. A relative path is refused with :decode / `input could not be read`,\\n   which reads like a malformed source rather than a path problem.\"}",
      "executed": "{\":harness\":\"cc -O2 tools/kexe_loader.c, then KEXE_FUEL=100000000 ./kexe-loader <sym>.bin <offset> <arity> aarch64 7,23 [args]\",\":main\":{\":value\":30,\":meaning\":\"route-count: five routes per entity over six entities, computed from the entity table rather than written down.\"},\":oracle-expand\":{\":values\":{\"0\":775932512,\"1\":59185124,\"2\":712015981,\"3\":59185124,\"4\":950504319,\"5\":59185124},\":reading\":\"Three selectors collapse to one value, 23955074, and that is the point:\\n    selector 1 asks for a field that is not a ref, 3 asks against an entity\\n    whose refs are empty, and 5 is the record with no expansion at all. All\\n    three must be the unexpanded record and all three are.\\n\\n    Against that floor, selector 0 (one ref) and selector 4 (BOTH refs) are\\n    different values, and different from each other. The two-ref fold folds\\n    twice. Selector 2 points at a Part the store does not hold and lands on the\\n    null arm, distinct again.\\n\\n    A run that only reported selector 4 would not be able to tell a working\\n    fold from a fold over nothing.\"},\":oracle-float-divergence\":{\":values\":{\"0\":172520021,\"1\":638098242,\"2\":289182519},\":reading\":\"Distinct, so the float layer's divergence is measurable here as it is in com-aadhaar.\"}}",
      "blockedLayers": "{\":float-coercion\":{\":status\":\":blocked\",\":reached\":true,\":detail\":\"Robot declares `:coerce {:payloadKg :float}`, so this component REACHES the\\n    arm com-aadhaar also reaches. `coerce-field`'s float branch preserves the\\n    raw token instead of coercing, exactly as in the sibling. Not reduced to a\\n    smaller predicate to make anything green: ADR-q9 says an unavailable\\n    backend is an implementation gap, and the gap is recorded rather than\\n    designed around.\"}}",
      "parity": "{\":harness\":\"q9-oracle.cljk\",\":command\":\"kbb --backend sci --classpath src:<kotoba-lang/text>/src q9-oracle.cljk\",\":added\":\"2026-09-10\",\":closes\":\"the :not-claimed item that said the oracle-* functions were RUN but never compared value-by-value\",\":agrees\":{\":route-count\":\"30 on both sides, derived from the entity table rather than written down\",\":as-int\":\"5 of 6 selectors agree\",\":as-bool\":\"9 of 9 selectors agree\"},\":disagrees\":{\":as-int-trailing-garbage\":{\":input\":\"12abc\",\":artifact\":0,\":oracle-under-nbb\":12,\":oracle-under-jvm\":0,\":reading\":\"This is NOT a port defect, and the harness is what made that visible. The\\n     oracle's own as-int is a reader conditional whose two branches disagree\\n     with each other on this input: the :cljs branch is js/parseInt, which takes\\n     the leading digits and yields 12, and the :clj branch is Long/parseLong,\\n     which throws and is caught, yielding 0. Both were RUN rather than read --\\n     nbb gave 12, `kbb -M -e` gave 0.\\n\\n     The component matches the :clj branch. So `parity with the oracle` is not\\n     well defined for this input until someone says which branch is normative,\\n     and a harness run under nbb will report a mismatch while the same harness\\n     on the JVM reports a match. Recorded rather than resolved: choosing a\\n     branch is a semantic decision about the product, not a migration step.\"}},\":method-note\":\"The expand layer is compared as a COUNT of the keys the fold added, not as a\\n   hash. The .kotoba hashes a rendered record, and the rendering is this port's\\n   own convention, so a hash comparison there would confound a behaviour\\n   difference with a layout difference.\"}",
      "notClaimed": "[\"No consumer cutover. main.cljc remains the oracle and nothing imports the component.\",\"The parity harness covers the i64 layers and the expand fold's arity. It does NOT compare the rendered-JSON hash layers value-by-value, for the reason in :parity :method-note.\",\"wasm32 was not built. Only aarch64-macos was compiled and executed.\",\"The tranche status is unchanged. One more whole-component build does not earn the soak.\"]",
      "regenerated20260910": "{\":generator\":\"kotoba-lang scripts/gen-whole-component.cljs\",\":why\":\"This component was hand written. Regenerating it puts it under the same derivation as its siblings, so a future table change cannot leave a fixture behind.\",\":what-moved\":{\":oracle-expand\":\"Every value moved, because the fixtures moved: seeded-row and cred-row now\\n    carry generated placeholders rather than the hand-chosen \\\"Bracket\\\" and\\n    \\\"Flange\\\". The STRUCTURE is unchanged and that is what the oracle is for --\\n    selectors 1, 3 and 5 still collapse to one floor, and 0, 2 and 4 are each\\n    distinct from it and from each other. Selector 4 remains distinct from\\n    selector 0, which is the property that matters for a two-ref entity and the\\n    one com-accela cannot have.\",\":bytes\":\"237083 -> 237456\"},\":what-did-not-move\":{\":route-count\":\"30, derived from the entity table rather than the fixtures\",\":oracle-float-divergence\":\"172520021 638098242 289182519, byte-identical. That oracle calls\\n    coerce-field with literal strings, so it does not depend on any fixture. It\\n    is the control for this whole regeneration: if these had moved too, the\\n    right conclusion would have been that the measurement changed rather than\\n    the fixtures.\"},\":gained\":\"fixture-data selector 3 now carries \\\"payloadKg\\\":\\\"1.5\\\". Robot coerces\\n   payloadKg to :float and does not require it, so the generator's earlier\\n   :required-only fixture omitted the one field the float arm exists to\\n   exercise. The hand-written fixture had it; the generator now derives it.\",\":parity\":\"as-bool 9 of 9, page-limit 8 of 8, as-int 5 of 6 with the cohort-wide \\\"12abc\\\" divergence. Unchanged by the regeneration.\"}"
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
          "ns": "kotoba.lang.q9.migration-record",
          "name": "version"
        },
        1
      ],
      [
        {
          "$edn": "kw",
          "name": "repository"
        },
        "orgs/kotoba-lang/com-abb-robotics"
      ],
      [
        {
          "$edn": "kw",
          "name": "as-of"
        },
        "2026-09-10"
      ],
      [
        {
          "$edn": "kw",
          "name": "wave"
        },
        {
          "$edn": "kw",
          "name": "wave-1"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "disposition"
        },
        {
          "$edn": "kw",
          "name": "partial-and-running"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "record-author"
        },
        "whole-component port, third pilot in the cohort"
      ],
      [
        {
          "$edn": "kw",
          "name": "why-this-repository"
        },
        "kotoba-lang lang/q9-migration.edn :current-decision names\n  :requalify-wave-1-pilots-as-whole-component-builds as the next action, and as\n  of 2026-09-10 exactly two of the twenty pilots had a whole-component build:\n  com-aadhaar and com-aave. Two is a pattern only if the third one reproduces\n  it, so this is the third.\n\n  The oracles are the same generated actor template. Measured by diffing\n  src/aave/main.cljc against src/abb_robotics/main.cljk with the repository\n  name normalised away: they differ in the docstring and the entity-specs\n  table, and in nothing else."
      ],
      [
        {
          "$edn": "kw",
          "name": "baseline-paths"
        },
        {
          "$edn": "vec",
          "items": [
            "src/abb_robotics/main.cljk",
            "src/abb_robotics/page_limit.kotoba",
            "src/abb_robotics/paginate.kotoba",
            "src/abb_robotics/whole_component.kotoba",
            "policy.edn"
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "classifications"
        },
        {
          "$edn": "map",
          "entries": [
            [
              "src/abb_robotics/main.cljk",
              {
                "$edn": "kw",
                "name": "retained-oracle"
              }
            ],
            [
              "src/abb_robotics/page_limit.kotoba",
              {
                "$edn": "kw",
                "name": "kotoba-only"
              }
            ],
            [
              "src/abb_robotics/paginate.kotoba",
              {
                "$edn": "kw",
                "name": "kotoba-only"
              }
            ],
            [
              "src/abb_robotics/whole_component.kotoba",
              {
                "$edn": "kw",
                "name": "whole-component-entry"
              }
            ],
            [
              "policy.edn",
              {
                "$edn": "kw",
                "name": "declared-capability-grants"
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "reserved-name-collision"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "collides"
              },
              true
            ],
            [
              {
                "$edn": "kw",
                "name": "name"
              },
              "query"
            ],
            [
              {
                "$edn": "kw",
                "name": "cleared-by"
              },
              {
                "$edn": "kw",
                "name": "rename-in-the-migrated-component"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "detail"
              },
              "src/abb_robotics/main.cljk declares a public `query`, which the pure\n   S-expression core reserved as a head on 2026-09-06. The migrated component\n   names the same operation store-query. The oracle is unchanged -- nothing was\n   renamed in the .cljc -- which is the second of the two options\n   lang/q9-wave1-tranche-1.edn :reserved-name-collision names, and the same one\n   com-aadhaar and com-aave took. Third pilot, same resolution."
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "what-this-pilot-exercises-that-the-earlier-two-did-not"
        },
        "TWO refs on one spec. `:refs {:parentPartId \"Part\" :childPartId \"Part\"}`\n  on BOM. In com-aave every spec was `:refs {}` and expand folded over nothing;\n  in com-aadhaar five specs carried exactly one ref, and a fold over one is not\n  a fold. Here `refs-of` returns a comma-separated list of two pairs and expand\n  parses it as a LIST on the production path for the first time.\n\n  It is asserted by execution, not by inspection -- see :executed below."
      ],
      [
        {
          "$edn": "kw",
          "name": "the-trap-this-port-walked-into"
        },
        "The oracle-expand selectors were carried over from com-aadhaar asking for\n  `{\"expand\":\"identityId\"}`. BOM has no identityId. Left unchanged, every\n  selector would have named a field that does not exist, expand would have\n  folded over nothing, and all four arms would have returned the unexpanded\n  record -- four green assertions measuring an empty fold, in the very port\n  whose novelty is that the fold now runs twice. The field names were corrected\n  to parentPartId / childPartId and a fifth selector asking for BOTH was added.\n\n  This is the same shape as the reserved-name collision one layer up: the port\n  is mechanical enough that the parts which must NOT be mechanical are the ones\n  to check."
      ],
      [
        {
          "$edn": "kw",
          "name": "builds"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "amu-check"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "command"
                    },
                    "amu check <abs>/src/abb_robotics/whole_component.kotoba --jvm-free --policy <abs>/policy.edn"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "status"
                    },
                    {
                      "$edn": "kw",
                      "name": "ok"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "exit"
                    },
                    0
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "effects"
                    },
                    {
                      "$edn": "set",
                      "items": [
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "kw",
                              "ns": "cap",
                              "name": "call"
                            },
                            {
                              "$edn": "kw",
                              "ns": "clock",
                              "name": "now"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "kw",
                              "ns": "cap",
                              "name": "call"
                            },
                            {
                              "$edn": "kw",
                              "ns": "entropy",
                              "name": "draw"
                            }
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
                "$edn": "kw",
                "name": "amu-compile-native"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "command"
                    },
                    "amu compile <abs>/src/abb_robotics/whole_component.kotoba --target aarch64-macos --policy <abs>/policy.edn --output <abs>/abb_robotics.kexe"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "status"
                    },
                    {
                      "$edn": "kw",
                      "name": "ok"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "exit"
                    },
                    0
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "bytes"
                    },
                    237456
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "note"
                    },
                    "com-aadhaar's is 236678 bytes from the same template with a different entity table."
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "paths"
              },
              "Absolute. A relative path is refused with :decode / `input could not be read`,\n   which reads like a malformed source rather than a path problem."
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "executed"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "harness"
              },
              "cc -O2 tools/kexe_loader.c, then KEXE_FUEL=100000000 ./kexe-loader <sym>.bin <offset> <arity> aarch64 7,23 [args]"
            ],
            [
              {
                "$edn": "kw",
                "name": "main"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "value"
                    },
                    30
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "meaning"
                    },
                    "route-count: five routes per entity over six entities, computed from the entity table rather than written down."
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "oracle-expand"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "values"
                    },
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          0,
                          775932512
                        ],
                        [
                          1,
                          59185124
                        ],
                        [
                          2,
                          712015981
                        ],
                        [
                          3,
                          59185124
                        ],
                        [
                          4,
                          950504319
                        ],
                        [
                          5,
                          59185124
                        ]
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "reading"
                    },
                    "Three selectors collapse to one value, 23955074, and that is the point:\n    selector 1 asks for a field that is not a ref, 3 asks against an entity\n    whose refs are empty, and 5 is the record with no expansion at all. All\n    three must be the unexpanded record and all three are.\n\n    Against that floor, selector 0 (one ref) and selector 4 (BOTH refs) are\n    different values, and different from each other. The two-ref fold folds\n    twice. Selector 2 points at a Part the store does not hold and lands on the\n    null arm, distinct again.\n\n    A run that only reported selector 4 would not be able to tell a working\n    fold from a fold over nothing."
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "oracle-float-divergence"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "values"
                    },
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          0,
                          172520021
                        ],
                        [
                          1,
                          638098242
                        ],
                        [
                          2,
                          289182519
                        ]
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "reading"
                    },
                    "Distinct, so the float layer's divergence is measurable here as it is in com-aadhaar."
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
          "name": "blocked-layers"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "float-coercion"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "status"
                    },
                    {
                      "$edn": "kw",
                      "name": "blocked"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "reached"
                    },
                    true
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "detail"
                    },
                    "Robot declares `:coerce {:payloadKg :float}`, so this component REACHES the\n    arm com-aadhaar also reaches. `coerce-field`'s float branch preserves the\n    raw token instead of coercing, exactly as in the sibling. Not reduced to a\n    smaller predicate to make anything green: ADR-q9 says an unavailable\n    backend is an implementation gap, and the gap is recorded rather than\n    designed around."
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
          "name": "parity"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "harness"
              },
              "q9-oracle.cljk"
            ],
            [
              {
                "$edn": "kw",
                "name": "command"
              },
              "kbb --backend sci --classpath src:<kotoba-lang/text>/src q9-oracle.cljk"
            ],
            [
              {
                "$edn": "kw",
                "name": "added"
              },
              "2026-09-10"
            ],
            [
              {
                "$edn": "kw",
                "name": "closes"
              },
              "the :not-claimed item that said the oracle-* functions were RUN but never compared value-by-value"
            ],
            [
              {
                "$edn": "kw",
                "name": "agrees"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "route-count"
                    },
                    "30 on both sides, derived from the entity table rather than written down"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "as-int"
                    },
                    "5 of 6 selectors agree"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "as-bool"
                    },
                    "9 of 9 selectors agree"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "disagrees"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "as-int-trailing-garbage"
                    },
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "input"
                          },
                          "12abc"
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "artifact"
                          },
                          0
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "oracle-under-nbb"
                          },
                          12
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "oracle-under-jvm"
                          },
                          0
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "reading"
                          },
                          "This is NOT a port defect, and the harness is what made that visible. The\n     oracle's own as-int is a reader conditional whose two branches disagree\n     with each other on this input: the :cljs branch is js/parseInt, which takes\n     the leading digits and yields 12, and the :clj branch is Long/parseLong,\n     which throws and is caught, yielding 0. Both were RUN rather than read --\n     nbb gave 12, `kbb -M -e` gave 0.\n\n     The component matches the :clj branch. So `parity with the oracle` is not\n     well defined for this input until someone says which branch is normative,\n     and a harness run under nbb will report a mismatch while the same harness\n     on the JVM reports a match. Recorded rather than resolved: choosing a\n     branch is a semantic decision about the product, not a migration step."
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
                "name": "method-note"
              },
              "The expand layer is compared as a COUNT of the keys the fold added, not as a\n   hash. The .kotoba hashes a rendered record, and the rendering is this port's\n   own convention, so a hash comparison there would confound a behaviour\n   difference with a layout difference."
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "not-claimed"
        },
        {
          "$edn": "vec",
          "items": [
            "No consumer cutover. main.cljc remains the oracle and nothing imports the component.",
            "The parity harness covers the i64 layers and the expand fold's arity. It does NOT compare the rendered-JSON hash layers value-by-value, for the reason in :parity :method-note.",
            "wasm32 was not built. Only aarch64-macos was compiled and executed.",
            "The tranche status is unchanged. One more whole-component build does not earn the soak."
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "regenerated-2026-09-10"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "generator"
              },
              "kotoba-lang scripts/gen-whole-component.cljs"
            ],
            [
              {
                "$edn": "kw",
                "name": "why"
              },
              "This component was hand written. Regenerating it puts it under the same derivation as its siblings, so a future table change cannot leave a fixture behind."
            ],
            [
              {
                "$edn": "kw",
                "name": "what-moved"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "oracle-expand"
                    },
                    "Every value moved, because the fixtures moved: seeded-row and cred-row now\n    carry generated placeholders rather than the hand-chosen \"Bracket\" and\n    \"Flange\". The STRUCTURE is unchanged and that is what the oracle is for --\n    selectors 1, 3 and 5 still collapse to one floor, and 0, 2 and 4 are each\n    distinct from it and from each other. Selector 4 remains distinct from\n    selector 0, which is the property that matters for a two-ref entity and the\n    one com-accela cannot have."
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "bytes"
                    },
                    "237083 -> 237456"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "what-did-not-move"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "route-count"
                    },
                    "30, derived from the entity table rather than the fixtures"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "oracle-float-divergence"
                    },
                    "172520021 638098242 289182519, byte-identical. That oracle calls\n    coerce-field with literal strings, so it does not depend on any fixture. It\n    is the control for this whole regeneration: if these had moved too, the\n    right conclusion would have been that the measurement changed rather than\n    the fixtures."
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "gained"
              },
              "fixture-data selector 3 now carries \"payloadKg\":\"1.5\". Robot coerces\n   payloadKg to :float and does not require it, so the generator's earlier\n   :required-only fixture omitted the one field the float arm exists to\n   exercise. The hand-written fixture had it; the generator now derives it."
            ],
            [
              {
                "$edn": "kw",
                "name": "parity"
              },
              "as-bool 9 of 9, page-limit 8 of 8, as-int 5 of 6 with the cohort-wide \"12abc\" divergence. Unchanged by the regeneration."
            ]
          ]
        }
      ]
    ]
  }
] as const;
