// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: compat/com-accela/migration-record.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "compat/com-accela/migration-record.edn",
  "sourceSha256": "8940ff39b61936d86783bf83304b44a7d6c5dec7f1592eb03de2be73dc80f88e",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ComAccelaMigrationRecordRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": "0",
    "keyKind": "other",
    "localName": "0",
    "osdkProperty": "prop0",
    "occurrences": 4
  },
  {
    "ednKey": "1",
    "keyKind": "other",
    "localName": "1",
    "osdkProperty": "prop1",
    "occurrences": 3
  },
  {
    "ednKey": "2",
    "keyKind": "other",
    "localName": "2",
    "osdkProperty": "prop2",
    "occurrences": 3
  },
  {
    "ednKey": "3",
    "keyKind": "other",
    "localName": "3",
    "osdkProperty": "prop3",
    "occurrences": 3
  },
  {
    "ednKey": "4",
    "keyKind": "other",
    "localName": "4",
    "osdkProperty": "prop4",
    "occurrences": 4
  },
  {
    "ednKey": "5",
    "keyKind": "other",
    "localName": "5",
    "osdkProperty": "prop5",
    "occurrences": 3
  },
  {
    "ednKey": ":after",
    "keyKind": "keyword",
    "localName": "after",
    "osdkProperty": "after",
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
    "ednKey": ":also",
    "keyKind": "keyword",
    "localName": "also",
    "osdkProperty": "also",
    "occurrences": 1
  },
  {
    "ednKey": ":amu-check",
    "keyKind": "keyword",
    "localName": "amu-check",
    "osdkProperty": "amuCheck",
    "occurrences": 2
  },
  {
    "ednKey": ":amu-compile",
    "keyKind": "keyword",
    "localName": "amu-compile",
    "osdkProperty": "amuCompile",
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
    "ednKey": ":before",
    "keyKind": "keyword",
    "localName": "before",
    "osdkProperty": "before",
    "occurrences": 1
  },
  {
    "ednKey": ":builds",
    "keyKind": "keyword",
    "localName": "builds",
    "osdkProperty": "builds",
    "occurrences": 2
  },
  {
    "ednKey": ":bytes",
    "keyKind": "keyword",
    "localName": "bytes",
    "osdkProperty": "bytes",
    "occurrences": 1
  },
  {
    "ednKey": ":carried-selectors-that-cannot-discriminate",
    "keyKind": "keyword",
    "localName": "carried-selectors-that-cannot-discriminate",
    "osdkProperty": "carriedSelectorsThatCannotDiscriminate",
    "occurrences": 1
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
    "occurrences": 1
  },
  {
    "ednKey": ":cred-row",
    "keyKind": "keyword",
    "localName": "cred-row",
    "osdkProperty": "credRow",
    "occurrences": 2
  },
  {
    "ednKey": ":detail",
    "keyKind": "keyword",
    "localName": "detail",
    "osdkProperty": "detail",
    "occurrences": 1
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
    "ednKey": ":entities",
    "keyKind": "keyword",
    "localName": "entities",
    "osdkProperty": "entities",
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
    "ednKey": ":finding",
    "keyKind": "keyword",
    "localName": "finding",
    "osdkProperty": "finding",
    "occurrences": 1
  },
  {
    "ednKey": ":float-coercion",
    "keyKind": "keyword",
    "localName": "float-coercion",
    "osdkProperty": "floatCoercion",
    "occurrences": 1
  },
  {
    "ednKey": ":found",
    "keyKind": "keyword",
    "localName": "found",
    "osdkProperty": "found",
    "occurrences": 1
  },
  {
    "ednKey": ":generated-not-hand-ported",
    "keyKind": "keyword",
    "localName": "generated-not-hand-ported",
    "osdkProperty": "generatedNotHandPorted",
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
    "ednKey": ":measured",
    "keyKind": "keyword",
    "localName": "measured",
    "osdkProperty": "measured",
    "occurrences": 2
  },
  {
    "ednKey": ":measured-against",
    "keyKind": "keyword",
    "localName": "measured-against",
    "osdkProperty": "measuredAgainst",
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
    "ednKey": ":not-fixed-here",
    "keyKind": "keyword",
    "localName": "not-fixed-here",
    "osdkProperty": "notFixedHere",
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
    "occurrences": 1
  },
  {
    "ednKey": ":parity-unchanged",
    "keyKind": "keyword",
    "localName": "parity-unchanged",
    "osdkProperty": "parityUnchanged",
    "occurrences": 1
  },
  {
    "ednKey": ":reading",
    "keyKind": "keyword",
    "localName": "reading",
    "osdkProperty": "reading",
    "occurrences": 4
  },
  {
    "ednKey": ":record-author",
    "keyKind": "keyword",
    "localName": "record-author",
    "osdkProperty": "recordAuthor",
    "occurrences": 1
  },
  {
    "ednKey": ":ref-entity",
    "keyKind": "keyword",
    "localName": "ref-entity",
    "osdkProperty": "refEntity",
    "occurrences": 1
  },
  {
    "ednKey": ":refs",
    "keyKind": "keyword",
    "localName": "refs",
    "osdkProperty": "refs",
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
    "ednKey": ":root",
    "keyKind": "keyword",
    "localName": "root",
    "osdkProperty": "root",
    "occurrences": 1
  },
  {
    "ednKey": ":route-count",
    "keyKind": "keyword",
    "localName": "route-count",
    "osdkProperty": "routeCount",
    "occurrences": 1
  },
  {
    "ednKey": ":shape",
    "keyKind": "keyword",
    "localName": "shape",
    "osdkProperty": "shape",
    "occurrences": 1
  },
  {
    "ednKey": ":status",
    "keyKind": "keyword",
    "localName": "status",
    "osdkProperty": "status",
    "occurrences": 4
  },
  {
    "ednKey": ":target",
    "keyKind": "keyword",
    "localName": "target",
    "osdkProperty": "target",
    "occurrences": 2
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
    "occurrences": 1
  },
  {
    "ednKey": ":wave",
    "keyKind": "keyword",
    "localName": "wave",
    "osdkProperty": "wave",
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
    "ednKey": "src/accela/main.cljk",
    "keyKind": "string",
    "localName": "src/accela/main.cljk",
    "osdkProperty": "srcAccelaMainCljk",
    "occurrences": 1
  },
  {
    "ednKey": "src/accela/page_limit.kotoba",
    "keyKind": "string",
    "localName": "src/accela/page_limit.kotoba",
    "osdkProperty": "srcAccelaPageLimitKotoba",
    "occurrences": 1
  },
  {
    "ednKey": "src/accela/whole_component.kotoba",
    "keyKind": "string",
    "localName": "src/accela/whole_component.kotoba",
    "osdkProperty": "srcAccelaWholeComponentKotoba",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ComAccelaMigrationRecordRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-accela/migration-record.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-accela/migration-record.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-accela/migration-record.edn#root",
      "kotobaLangQ9MigrationRecordVersion": 1,
      "repository": "orgs/kotoba-lang/com-accela",
      "asOf": "2026-09-10",
      "wave": ":wave-1",
      "disposition": ":partial-and-running",
      "recordAuthor": "whole-component port, GENERATED from the oracle's entity-specs table",
      "generatedNotHandPorted": "The first two ports in this cohort were written by hand and the third\n  (com-abb-robotics) walked into the failure that made a generator worth\n  writing: com-aadhaar's expand-oracle selectors were carried over asking for a\n  field the new entity does not have, which would have folded over nothing and\n  gone green. Here every entity name, plural, id prefix, field list, required\n  list, coercion pair and ref pair is DERIVED from src/accela/main.cljk's own\n  entity-specs table, so that class cannot be carried.\n\n  The generator is validated against the port that was executed: its tables for\n  com-abb-robotics are byte-identical to the hand-written ones that were run\n  and measured.",
      "baselinePaths": "[\"src/accela/main.cljk\",\"src/accela/page_limit.kotoba\",\"src/accela/whole_component.kotoba\",\"policy.edn\"]",
      "classifications": "{\"src/accela/main.cljk\":\":retained-oracle\",\"src/accela/page_limit.kotoba\":\":kotoba-only\",\"src/accela/whole_component.kotoba\":\":whole-component-entry\",\"policy.edn\":\":declared-capability-grants\"}",
      "reservedNameCollision": "{\":collides\":true,\":name\":\"query\",\":cleared-by\":\":rename-in-the-migrated-component\",\":detail\":\"main.cljc declares a public `query`, reserved as a head 2026-09-06. The migrated component names it store-query; the .cljc is unchanged. Fourth pilot, same resolution as the first three.\"}",
      "shape": "{\":entities\":6,\":root\":\"Project\",\":ref-entity\":\"Permit\",\":refs\":\"projectId:Project -- ONE ref, so the expand fold runs once\",\":float-coercion\":\":not-reached\",\":note\":\"Unlike com-abb-robotics, no spec here declares a :float coercion, so this\\n   component does not reach the blocked float arm at all -- the same position\\n   com-aave is in. And Permit carries a single ref, so the two-ref fold\\n   com-abb-robotics exercises is NOT exercised here. Both are recorded because\\n   a reader comparing green runs across the cohort would otherwise assume every\\n   pilot covers the same ground.\"}",
      "builds": "{\":amu-check\":{\":status\":\":ok\",\":exit\":0,\":effects\":[[\":cap/call\",\":clock/now\"],[\":cap/call\",\":entropy/draw\"]]},\":amu-compile-native\":{\":status\":\":ok\",\":exit\":0,\":target\":\":aarch64-macos\"}}",
      "executed": "{\":harness\":\"cc -O2 amu/tools/kexe_loader.c, then KEXE_FUEL=100000000 ./kexe-loader <sym>.bin <offset> <arity> aarch64 7,23 [args]\",\":main\":{\":value\":30,\":meaning\":\"route-count: five routes over six entities, computed from the table\"},\":oracle-expand\":{\":values\":{\"0\":303754089,\"1\":499508843,\"2\":701086944,\"3\":499508843,\"4\":303754089,\"5\":499508843},\":reading\":\"Selectors 1, 3 and 5 collapse to 499508843 -- not-a-ref, empty-refs, and no\\n    expansion at all -- which is the floor that makes the others mean anything.\\n    Selector 0 expands the one ref and differs. Selector 2 points at a Project\\n    the store does not hold and lands on the null arm, distinct again.\\n\\n    Selector 4 asks for ALL refs and equals selector 0. That is CORRECT here\\n    and it is the difference from com-abb-robotics: Permit has exactly one ref,\\n    so `all` and `the one` are the same request. In com-abb-robotics, where BOM\\n    carries two, those two selectors are different values.\"}}",
      "notClaimed": "[\"No consumer cutover. main.cljc remains the oracle.\",\"No value-by-value parity against the CLJC oracle.\",\"wasm32 was not built; only aarch64-macos was compiled and executed.\",\"The float layer is not exercised here, so this pilot says nothing about it.\"]",
      "parity": "{\":harness\":\"q9-oracle.cljk\",\":command\":\"kbb --backend sci --classpath src:<kotoba-lang/text>/src q9-oracle.cljk\",\":measured-against\":\"the SHIPPED component, compiled to aarch64-macos and executed through tools/kexe_loader.c\",\":agrees\":{\":as-bool\":\"9 of 9\",\":as-int\":\"5 of 6\",\":route-count\":\"30 on both sides\"},\":disagrees\":{\":as-int-trailing-garbage\":{\":input\":\"12abc\",\":artifact\":0,\":oracle-under-nbb\":12,\":oracle-under-jvm\":0,\":reading\":\"The cohort-wide reader-conditional divergence recorded in kotoba-lang/lang/q9-wave1-tranche-1.edn. Not a defect in this port; accela is the fourth independent reproduction.\"}}}",
      "carriedSelectorsThatCannotDiscriminate": "{\":found\":\"2026-09-10, by running the component's own oracle-expand over every selector\",\":measured\":{\"0\":303754089,\"1\":499508843,\"2\":701086944,\"3\":499508843,\"4\":303754089,\"5\":499508843},\":finding\":\"Selector 4 is the `expand BOTH refs` case, carried from the abb_robotics\\n   sibling whose BOM spec genuinely declares two. No accela spec has two refs,\\n   so selector 4 asks for \\\"projectId,projectId\\\" and returns EXACTLY selector\\n   0's value. It cannot tell a fold that ran twice from one that ran once, and\\n   in the sibling that same selector IS distinct (728485347 against 253212778).\\n\\n   This is the class :generated-not-hand-ported says cannot be carried. The\\n   generator does derive the TABLES from entity-specs, and those are right --\\n   what it still templates is the oracle SELECTORS, and one of them names a\\n   shape this entity table does not have.\",\":also\":{\":cred-row\":\"Emits \\\"projectId\\\" twice -- a duplicate JSON key -- and a \\\"quantity\\\"\\n    field that no accela spec declares. Both survived `amu check :ok true`,\\n    because the object is built with `jkv` calls and the compiler has no schema\\n    for it. A green check is not evidence that a fixture is well formed.\"},\":not-fixed-here\":\"The file is generated. Hand-patching its output would make the next\\n   regeneration silently undo the fix, so the repair belongs in\\n   scripts/gen-whole-component.cljs -- derive the expand selectors from the ref\\n   arity of the entity being generated, and build cred-row from the spec's own\\n   field list.\"}",
      "regenerated20260910": "{\":generator\":\"kotoba-lang scripts/gen-whole-component.cljs, after the ref-arity fix\",\":closes\":\"the two defects recorded above under :carried-selectors-that-cannot-discriminate\",\":cred-row\":\"now id + the one ref field + two of the spec's own required fields. No duplicate key, and no `quantity` -- a field no accela spec declares.\",\":oracle-expand\":\"selector 4 is not generated, and the file says why: one ref means a BOTH case would duplicate selector 0.\",\":measured\":{\":before\":{\"0\":303754089,\"4\":303754089,\":reading\":\"selector 4 duplicated selector 0 and measured nothing\"},\":after\":{\"0\":827109938,\"1\":991960698,\"2\":475448106,\"3\":991960698,\"4\":991960698,\"5\":991960698,\":reading\":\"selector 4 now falls through to the unexpanded floor it shares with 1, 3 and 5, while 0 and 2 stay distinct -- so the oracle still discriminates. Selector 0 moved because cred-row's fields changed; it is a hash of the rendered record.\"}},\":builds\":{\":amu-check\":{\":status\":\":ok\"},\":amu-compile\":{\":status\":\":ok\",\":bytes\":235837,\":target\":\"aarch64-macos\"}},\":parity-unchanged\":\"as-bool 9 of 9, as-int 5 of 6 with the cohort-wide \\\"12abc\\\" divergence. The\\n   regeneration removed a meaningless selector and a malformed fixture; it did\\n   not change what the component does.\"}"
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
        "orgs/kotoba-lang/com-accela"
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
        "whole-component port, GENERATED from the oracle's entity-specs table"
      ],
      [
        {
          "$edn": "kw",
          "name": "generated-not-hand-ported"
        },
        "The first two ports in this cohort were written by hand and the third\n  (com-abb-robotics) walked into the failure that made a generator worth\n  writing: com-aadhaar's expand-oracle selectors were carried over asking for a\n  field the new entity does not have, which would have folded over nothing and\n  gone green. Here every entity name, plural, id prefix, field list, required\n  list, coercion pair and ref pair is DERIVED from src/accela/main.cljk's own\n  entity-specs table, so that class cannot be carried.\n\n  The generator is validated against the port that was executed: its tables for\n  com-abb-robotics are byte-identical to the hand-written ones that were run\n  and measured."
      ],
      [
        {
          "$edn": "kw",
          "name": "baseline-paths"
        },
        {
          "$edn": "vec",
          "items": [
            "src/accela/main.cljk",
            "src/accela/page_limit.kotoba",
            "src/accela/whole_component.kotoba",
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
              "src/accela/main.cljk",
              {
                "$edn": "kw",
                "name": "retained-oracle"
              }
            ],
            [
              "src/accela/page_limit.kotoba",
              {
                "$edn": "kw",
                "name": "kotoba-only"
              }
            ],
            [
              "src/accela/whole_component.kotoba",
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
              "main.cljc declares a public `query`, reserved as a head 2026-09-06. The migrated component names it store-query; the .cljc is unchanged. Fourth pilot, same resolution as the first three."
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "shape"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "entities"
              },
              6
            ],
            [
              {
                "$edn": "kw",
                "name": "root"
              },
              "Project"
            ],
            [
              {
                "$edn": "kw",
                "name": "ref-entity"
              },
              "Permit"
            ],
            [
              {
                "$edn": "kw",
                "name": "refs"
              },
              "projectId:Project -- ONE ref, so the expand fold runs once"
            ],
            [
              {
                "$edn": "kw",
                "name": "float-coercion"
              },
              {
                "$edn": "kw",
                "name": "not-reached"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "note"
              },
              "Unlike com-abb-robotics, no spec here declares a :float coercion, so this\n   component does not reach the blocked float arm at all -- the same position\n   com-aave is in. And Permit carries a single ref, so the two-ref fold\n   com-abb-robotics exercises is NOT exercised here. Both are recorded because\n   a reader comparing green runs across the cohort would otherwise assume every\n   pilot covers the same ground."
            ]
          ]
        }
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
                      "name": "target"
                    },
                    {
                      "$edn": "kw",
                      "name": "aarch64-macos"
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
              "cc -O2 amu/tools/kexe_loader.c, then KEXE_FUEL=100000000 ./kexe-loader <sym>.bin <offset> <arity> aarch64 7,23 [args]"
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
                    "route-count: five routes over six entities, computed from the table"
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
                          303754089
                        ],
                        [
                          1,
                          499508843
                        ],
                        [
                          2,
                          701086944
                        ],
                        [
                          3,
                          499508843
                        ],
                        [
                          4,
                          303754089
                        ],
                        [
                          5,
                          499508843
                        ]
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "reading"
                    },
                    "Selectors 1, 3 and 5 collapse to 499508843 -- not-a-ref, empty-refs, and no\n    expansion at all -- which is the floor that makes the others mean anything.\n    Selector 0 expands the one ref and differs. Selector 2 points at a Project\n    the store does not hold and lands on the null arm, distinct again.\n\n    Selector 4 asks for ALL refs and equals selector 0. That is CORRECT here\n    and it is the difference from com-abb-robotics: Permit has exactly one ref,\n    so `all` and `the one` are the same request. In com-abb-robotics, where BOM\n    carries two, those two selectors are different values."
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
          "name": "not-claimed"
        },
        {
          "$edn": "vec",
          "items": [
            "No consumer cutover. main.cljc remains the oracle.",
            "No value-by-value parity against the CLJC oracle.",
            "wasm32 was not built; only aarch64-macos was compiled and executed.",
            "The float layer is not exercised here, so this pilot says nothing about it."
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
                "name": "measured-against"
              },
              "the SHIPPED component, compiled to aarch64-macos and executed through tools/kexe_loader.c"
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
                      "name": "as-bool"
                    },
                    "9 of 9"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "as-int"
                    },
                    "5 of 6"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "route-count"
                    },
                    "30 on both sides"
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
                          "The cohort-wide reader-conditional divergence recorded in kotoba-lang/lang/q9-wave1-tranche-1.edn. Not a defect in this port; accela is the fourth independent reproduction."
                        ]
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
          "name": "carried-selectors-that-cannot-discriminate"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "found"
              },
              "2026-09-10, by running the component's own oracle-expand over every selector"
            ],
            [
              {
                "$edn": "kw",
                "name": "measured"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    0,
                    303754089
                  ],
                  [
                    1,
                    499508843
                  ],
                  [
                    2,
                    701086944
                  ],
                  [
                    3,
                    499508843
                  ],
                  [
                    4,
                    303754089
                  ],
                  [
                    5,
                    499508843
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "finding"
              },
              "Selector 4 is the `expand BOTH refs` case, carried from the abb_robotics\n   sibling whose BOM spec genuinely declares two. No accela spec has two refs,\n   so selector 4 asks for \"projectId,projectId\" and returns EXACTLY selector\n   0's value. It cannot tell a fold that ran twice from one that ran once, and\n   in the sibling that same selector IS distinct (728485347 against 253212778).\n\n   This is the class :generated-not-hand-ported says cannot be carried. The\n   generator does derive the TABLES from entity-specs, and those are right --\n   what it still templates is the oracle SELECTORS, and one of them names a\n   shape this entity table does not have."
            ],
            [
              {
                "$edn": "kw",
                "name": "also"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "cred-row"
                    },
                    "Emits \"projectId\" twice -- a duplicate JSON key -- and a \"quantity\"\n    field that no accela spec declares. Both survived `amu check :ok true`,\n    because the object is built with `jkv` calls and the compiler has no schema\n    for it. A green check is not evidence that a fixture is well formed."
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "not-fixed-here"
              },
              "The file is generated. Hand-patching its output would make the next\n   regeneration silently undo the fix, so the repair belongs in\n   scripts/gen-whole-component.cljs -- derive the expand selectors from the ref\n   arity of the entity being generated, and build cred-row from the spec's own\n   field list."
            ]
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
              "kotoba-lang scripts/gen-whole-component.cljs, after the ref-arity fix"
            ],
            [
              {
                "$edn": "kw",
                "name": "closes"
              },
              "the two defects recorded above under :carried-selectors-that-cannot-discriminate"
            ],
            [
              {
                "$edn": "kw",
                "name": "cred-row"
              },
              "now id + the one ref field + two of the spec's own required fields. No duplicate key, and no `quantity` -- a field no accela spec declares."
            ],
            [
              {
                "$edn": "kw",
                "name": "oracle-expand"
              },
              "selector 4 is not generated, and the file says why: one ref means a BOTH case would duplicate selector 0."
            ],
            [
              {
                "$edn": "kw",
                "name": "measured"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "before"
                    },
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          0,
                          303754089
                        ],
                        [
                          4,
                          303754089
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "reading"
                          },
                          "selector 4 duplicated selector 0 and measured nothing"
                        ]
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "after"
                    },
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          0,
                          827109938
                        ],
                        [
                          1,
                          991960698
                        ],
                        [
                          2,
                          475448106
                        ],
                        [
                          3,
                          991960698
                        ],
                        [
                          4,
                          991960698
                        ],
                        [
                          5,
                          991960698
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "reading"
                          },
                          "selector 4 now falls through to the unexpanded floor it shares with 1, 3 and 5, while 0 and 2 stay distinct -- so the oracle still discriminates. Selector 0 moved because cred-row's fields changed; it is a hash of the rendered record."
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
                            "name": "status"
                          },
                          {
                            "$edn": "kw",
                            "name": "ok"
                          }
                        ]
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "amu-compile"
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
                            "name": "ok"
                          }
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "bytes"
                          },
                          235837
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "target"
                          },
                          "aarch64-macos"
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
                "name": "parity-unchanged"
              },
              "as-bool 9 of 9, as-int 5 of 6 with the cohort-wide \"12abc\" divergence. The\n   regeneration removed a meaningless selector and a malformed fixture; it did\n   not change what the component does."
            ]
          ]
        }
      ]
    ]
  }
] as const;
