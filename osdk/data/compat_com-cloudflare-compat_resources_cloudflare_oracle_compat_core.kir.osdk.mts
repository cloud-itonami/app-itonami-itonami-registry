// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn",
  "sourceSha256": "e48884ea1b60ff642ca8c72e1b9e255b156b4afbebdfcbd63978ffb528899dd5",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "OracleCompatCoreKirRecord",
  "OracleCompatCoreKirFunctionsItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":blocks",
    "keyKind": "keyword",
    "localName": "blocks",
    "osdkProperty": "blocks",
    "occurrences": 1
  },
  {
    "ednKey": ":body",
    "keyKind": "keyword",
    "localName": "body",
    "osdkProperty": "body",
    "occurrences": 24
  },
  {
    "ednKey": ":compat/digits-go",
    "keyKind": "keyword",
    "namespace": "compat",
    "localName": "digits-go",
    "osdkProperty": "compatDigitsGo",
    "occurrences": 2
  },
  {
    "ednKey": ":compat/entity-field",
    "keyKind": "keyword",
    "namespace": "compat",
    "localName": "entity-field",
    "osdkProperty": "compatEntityField",
    "occurrences": 2
  },
  {
    "ednKey": ":compat/id-prefix",
    "keyKind": "keyword",
    "namespace": "compat",
    "localName": "id-prefix",
    "osdkProperty": "compatIdPrefix",
    "occurrences": 2
  },
  {
    "ednKey": ":effects",
    "keyKind": "keyword",
    "localName": "effects",
    "osdkProperty": "effects",
    "occurrences": 25
  },
  {
    "ednKey": ":entry",
    "keyKind": "keyword",
    "localName": "entry",
    "osdkProperty": "entry",
    "occurrences": 1
  },
  {
    "ednKey": ":exports",
    "keyKind": "keyword",
    "localName": "exports",
    "osdkProperty": "exports",
    "occurrences": 1
  },
  {
    "ednKey": ":format",
    "keyKind": "keyword",
    "localName": "format",
    "osdkProperty": "format",
    "occurrences": 1
  },
  {
    "ednKey": ":functions",
    "keyKind": "keyword",
    "localName": "functions",
    "osdkProperty": "functions",
    "occurrences": 1
  },
  {
    "ednKey": ":name",
    "keyKind": "keyword",
    "localName": "name",
    "osdkProperty": "name",
    "occurrences": 24
  },
  {
    "ednKey": ":oracle-value",
    "keyKind": "keyword",
    "localName": "oracle-value",
    "osdkProperty": "oracleValue",
    "occurrences": 1
  },
  {
    "ednKey": ":param-types",
    "keyKind": "keyword",
    "localName": "param-types",
    "osdkProperty": "paramTypes",
    "occurrences": 24
  },
  {
    "ednKey": ":params",
    "keyKind": "keyword",
    "localName": "params",
    "osdkProperty": "params",
    "occurrences": 24
  },
  {
    "ednKey": ":result",
    "keyKind": "keyword",
    "localName": "result",
    "osdkProperty": "result",
    "occurrences": 24
  },
  {
    "ednKey": ":schema-identities",
    "keyKind": "keyword",
    "localName": "schema-identities",
    "osdkProperty": "schemaIdentities",
    "occurrences": 1
  },
  {
    "ednKey": ":schemas",
    "keyKind": "keyword",
    "localName": "schemas",
    "osdkProperty": "schemas",
    "occurrences": 1
  },
  {
    "ednKey": ":signature",
    "keyKind": "keyword",
    "localName": "signature",
    "osdkProperty": "signature",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "OracleCompatCoreKirRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn#root",
      "format": ":kotoba.kir/v4",
      "signature": "",
      "functions": "[{\":name\":\"ns-prefix\",\":params\":[],\":result\":\":string\",\":effects\":[],\":body\":\"cloudflare\",\":param-types\":[]},{\":name\":\"tier\",\":params\":[],\":result\":\":string\",\":effects\":[],\":body\":\"L5\",\":param-types\":[]},{\":name\":\"default-limit\",\":params\":[],\":result\":\":i64\",\":effects\":[],\":body\":20,\":param-types\":[]},{\":name\":\"max-limit\",\":params\":[],\":result\":\":i64\",\":effects\":[],\":body\":100,\":param-types\":[]},{\":name\":\"health-actor\",\":params\":[],\":result\":\":string\",\":effects\":[],\":body\":\"cloudflare-compat\",\":param-types\":[]},{\":name\":\"create-status\",\":params\":[],\":result\":\":i64\",\":effects\":[],\":body\":201,\":param-types\":[]},{\":name\":\"ok-status\",\":params\":[],\":result\":\":i64\",\":effects\":[],\":body\":200,\":param-types\":[]},{\":name\":\"bad-request-status\",\":params\":[],\":result\":\":i64\",\":effects\":[],\":body\":400,\":param-types\":[]},{\":name\":\"not-found-status\",\":params\":[],\":result\":\":i64\",\":effects\":[],\":body\":404,\":param-types\":[]},{\":name\":\"ws?\",\":params\":[\"c\"],\":result\":\":i64\",\":effects\":[],\":body\":[\"if\",[\"string=?\",\"c\",\" \"],1,[\"if\",[\"string=?\",\"c\",\"\\n\"],1,[\"if\",[\"string=?\",\"c\",\"\\t\"],1,[\"if\",[\"string=?\",\"c\",\"\\r\"],1,0]]]],\":param-types\":[\":string\"]},{\":name\":\"blank?\",\":params\":[\"s\"],\":result\":\":i64\",\":effects\":[],\":body\":[\"let\",[\"n\",[\"string-byte-length\",\"s\"]],[\"if\",[\"=\",\"n\",0],1,[\"if\",[\"=\",[\"ws?\",[\"string-substring\",\"s\",0,1]],1],[\"blank?\",[\"string-substring\",\"s\",1,\"n\"]],0]]],\":param-types\":[\":string\"]},{\":name\":\"trim\",\":params\":[\"s\"],\":result\":\":string\",\":effects\":[],\":body\":[\"let\",[\"n\",[\"string-byte-length\",\"s\"]],[\"if\",[\"=\",\"n\",0],\"s\",[\"if\",[\"=\",[\"ws?\",[\"string-substring\",\"s\",0,1]],1],[\"trim\",[\"string-substring\",\"s\",1,\"n\"]],[\"if\",[\"=\",[\"ws?\",[\"string-substring\",\"s\",[\"-\",\"n\",1],\"n\"]],1],[\"trim\",[\"string-substring\",\"s\",0,[\"-\",\"n\",1]]],\"s\"]]]],\":param-types\":[\":string\"]},{\":name\":\"digit?\",\":params\":[\"c\"],\":result\":\":i64\",\":effects\":[],\":body\":[\"if\",[\"string-contains?\",\"0123456789\",\"c\"],1,0],\":param-types\":[\":string\"]},{\":name\":\"digit-val\",\":params\":[\"c\"],\":result\":\":i64\",\":effects\":[],\":body\":[\"if\",[\"string=?\",\"c\",\"0\"],0,[\"if\",[\"string=?\",\"c\",\"1\"],1,[\"if\",[\"string=?\",\"c\",\"2\"],2,[\"if\",[\"string=?\",\"c\",\"3\"],3,[\"if\",[\"string=?\",\"c\",\"4\"],4,[\"if\",[\"string=?\",\"c\",\"5\"],5,[\"if\",[\"string=?\",\"c\",\"6\"],6,[\"if\",[\"string=?\",\"c\",\"7\"],7,[\"if\",[\"string=?\",\"c\",\"8\"],8,9]]]]]]]]],\":param-types\":[\":string\"]},{\":name\":\"parse-nat\",\":params\":[\"x\"],\":result\":\":i64\",\":effects\":[],\":body\":[\"let\",[\"s\",[\"record-get\",[\":record\",\":compat/digits-go\",[[\":s\",\":string\"],[\":acc\",\":i64\"]]],\"x\",\":s\"],\"acc\",[\"record-get\",[\":record\",\":compat/digits-go\",[[\":s\",\":string\"],[\":acc\",\":i64\"]]],\"x\",\":acc\"],\"n\",[\"string-byte-length\",\"s\"]],[\"if\",[\"=\",\"n\",0],\"acc\",[\"let\",[\"c\",[\"string-substring\",\"s\",0,1]],[\"if\",[\"=\",[\"digit?\",\"c\"],1],[\"parse-nat\",[\"record-new\",[\":record\",\":compat/digits-go\",[[\":s\",\":string\"],[\":acc\",\":i64\"]]],[\"string-substring\",\"s\",1,\"n\"],[\"+\",[\"*\",\"acc\",10],[\"digit-val\",\"c\"]]]],-1]]]],\":param-types\":[[\":ref\",\":compat/digits-go\"]]},{\":name\":\"as-int-string\",\":params\":[\"s\"],\":result\":\":i64\",\":effects\":[],\":body\":[\"let\",[\"t\",[\"trim\",\"s\"],\"n\",[\"string-byte-length\",\"t\"]],[\"if\",[\"=\",\"n\",0],0,[\"if\",[\"string=?\",[\"string-substring\",\"t\",0,1],\"-\"],[\"if\",[\"<\",\"n\",2],0,[\"let\",[\"v\",[\"parse-nat\",[\"record-new\",[\":record\",\":compat/digits-go\",[[\":s\",\":string\"],[\":acc\",\":i64\"]]],[\"string-substring\",\"t\",1,\"n\"],0]]],[\"if\",[\"<\",\"v\",0],0,[\"-\",0,\"v\"]]]],[\"let\",[\"v\",[\"parse-nat\",[\"record-new\",[\":record\",\":compat/digits-go\",[[\":s\",\":string\"],[\":acc\",\":i64\"]]],\"t\",0]]],[\"if\",[\"<\",\"v\",0],0,\"v\"]]]]],\":param-types\":[\":string\"]},{\":name\":\"as-bool-string\",\":params\":[\"s\"],\":result\":\":i64\",\":effects\":[],\":body\":[\"let\",[\"t\",[\"string-fold-case\",\"s\"]],[\"if\",[\"string=?\",\"t\",\"1\"],1,[\"if\",[\"string=?\",\"t\",\"true\"],1,[\"if\",[\"string=?\",\"t\",\"yes\"],1,[\"if\",[\"string=?\",\"t\",\"on\"],1,0]]]]],\":param-types\":[\":string\"]},{\":name\":\"clamp-limit\",\":params\":[\"raw\"],\":result\":\":i64\",\":effects\":[],\":body\":[\"let\",[\"base\",[\"if\",[\"<\",\"raw\",1],[\"default-limit\"],\"raw\"],\"lo\",[\"if\",[\"<\",\"base\",1],1,\"base\"]],[\"if\",[\"<\",[\"max-limit\"],\"lo\"],[\"max-limit\"],\"lo\"]],\":param-types\":[\":i64\"]},{\":name\":\"collection-path\",\":params\":[\"plural\"],\":result\":\":string\",\":effects\":[],\":body\":[\"string-concat\",\"/v1/\",\"plural\"],\":param-types\":[\":string\"]},{\":name\":\"item-path\",\":params\":[\"plural\"],\":result\":\":string\",\":effects\":[],\":body\":[\"string-concat\",[\"collection-path\",\"plural\"],\"/{id}\"],\":param-types\":[\":string\"]},{\":name\":\"fact-attr\",\":params\":[\"x\"],\":result\":\":string\",\":effects\":[],\":body\":[\"string-concat\",[\"ns-prefix\"],[\"string-concat\",\".\",[\"string-concat\",[\"record-get\",[\":record\",\":compat/entity-field\",[[\":entity\",\":string\"],[\":field\",\":string\"]]],\"x\",\":entity\"],[\"string-concat\",\"/\",[\"record-get\",[\":record\",\":compat/entity-field\",[[\":entity\",\":string\"],[\":field\",\":string\"]]],\"x\",\":field\"]]]]],\":param-types\":[[\":ref\",\":compat/entity-field\"]]},{\":name\":\"id-with-prefix\",\":params\":[\"x\"],\":result\":\":string\",\":effects\":[],\":body\":[\"string-concat\",[\"record-get\",[\":record\",\":compat/id-prefix\",[[\":prefix\",\":string\"],[\":hex16\",\":string\"]]],\"x\",\":prefix\"],[\"string-concat\",\"_\",[\"record-get\",[\":record\",\":compat/id-prefix\",[[\":prefix\",\":string\"],[\":hex16\",\":string\"]]],\"x\",\":hex16\"]]],\":param-types\":[[\":ref\",\":compat/id-prefix\"]]},{\":name\":\"missing-required-prefix\",\":params\":[],\":result\":\":string\",\":effects\":[],\":body\":\"Missing required fields: \",\":param-types\":[]},{\":name\":\"unknown-fields-prefix\",\":params\":[],\":result\":\":string\",\":effects\":[],\":body\":\"Unknown fields: \",\":param-types\":[]}]",
      "oracleValue": "",
      "schemaIdentities": "{\":compat/digits-go\":\"ba95fd91cc0dc6b470c02de91416fb5232e983dd118f3f3f21f0dc4dde7a5c98\",\":compat/entity-field\":\"5531c4501b74bf055b326bc9ae4b65b87d47cf354e2a709dc298ffb1ef733518\",\":compat/id-prefix\":\"71db8b4c5d1e8078f581fc1c4f982a8c18434ba1d0fcf80b42fe8130595123ab\"}",
      "exports": "[\"ns-prefix\",\"tier\",\"default-limit\",\"max-limit\",\"health-actor\",\"blank?\",\"ws?\",\"digit?\",\"digit-val\",\"trim\",\"parse-nat\",\"as-int-string\",\"as-bool-string\",\"clamp-limit\",\"collection-path\",\"item-path\",\"fact-attr\",\"id-with-prefix\",\"create-status\",\"ok-status\",\"bad-request-status\",\"not-found-status\",\"missing-required-prefix\",\"unknown-fields-prefix\"]",
      "schemas": "{\":compat/digits-go\":[\":record\",\":compat/digits-go\",[[\":s\",\":string\"],[\":acc\",\":i64\"]]],\":compat/entity-field\":[\":record\",\":compat/entity-field\",[[\":entity\",\":string\"],[\":field\",\":string\"]]],\":compat/id-prefix\":[\":record\",\":compat/id-prefix\",[[\":prefix\",\":string\"],[\":hex16\",\":string\"]]]}",
      "effects": "[]",
      "blocks": "[]",
      "entry": ""
    }
  },
  {
    "objectApiName": "OracleCompatCoreKirFunctionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn#:functions[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn",
      "title": "\"ns-prefix\"",
      "name": "\"ns-prefix\"",
      "params": "[]",
      "result": ":string",
      "effects": "[]",
      "body": "cloudflare",
      "paramTypes": "[]"
    }
  },
  {
    "objectApiName": "OracleCompatCoreKirFunctionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn#:functions[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn",
      "title": "\"tier\"",
      "name": "\"tier\"",
      "params": "[]",
      "result": ":string",
      "effects": "[]",
      "body": "L5",
      "paramTypes": "[]"
    }
  },
  {
    "objectApiName": "OracleCompatCoreKirFunctionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn#:functions[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn",
      "title": "\"default-limit\"",
      "name": "\"default-limit\"",
      "params": "[]",
      "result": ":i64",
      "effects": "[]",
      "body": "20",
      "paramTypes": "[]"
    }
  },
  {
    "objectApiName": "OracleCompatCoreKirFunctionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn#:functions[3]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn",
      "title": "\"max-limit\"",
      "name": "\"max-limit\"",
      "params": "[]",
      "result": ":i64",
      "effects": "[]",
      "body": "100",
      "paramTypes": "[]"
    }
  },
  {
    "objectApiName": "OracleCompatCoreKirFunctionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn#:functions[4]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn",
      "title": "\"health-actor\"",
      "name": "\"health-actor\"",
      "params": "[]",
      "result": ":string",
      "effects": "[]",
      "body": "cloudflare-compat",
      "paramTypes": "[]"
    }
  },
  {
    "objectApiName": "OracleCompatCoreKirFunctionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn#:functions[5]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn",
      "title": "\"create-status\"",
      "name": "\"create-status\"",
      "params": "[]",
      "result": ":i64",
      "effects": "[]",
      "body": "201",
      "paramTypes": "[]"
    }
  },
  {
    "objectApiName": "OracleCompatCoreKirFunctionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn#:functions[6]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn",
      "title": "\"ok-status\"",
      "name": "\"ok-status\"",
      "params": "[]",
      "result": ":i64",
      "effects": "[]",
      "body": "200",
      "paramTypes": "[]"
    }
  },
  {
    "objectApiName": "OracleCompatCoreKirFunctionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn#:functions[7]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn",
      "title": "\"bad-request-status\"",
      "name": "\"bad-request-status\"",
      "params": "[]",
      "result": ":i64",
      "effects": "[]",
      "body": "400",
      "paramTypes": "[]"
    }
  },
  {
    "objectApiName": "OracleCompatCoreKirFunctionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn#:functions[8]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn",
      "title": "\"not-found-status\"",
      "name": "\"not-found-status\"",
      "params": "[]",
      "result": ":i64",
      "effects": "[]",
      "body": "404",
      "paramTypes": "[]"
    }
  },
  {
    "objectApiName": "OracleCompatCoreKirFunctionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn#:functions[9]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn",
      "title": "\"ws?\"",
      "name": "\"ws?\"",
      "params": "[\"c\"]",
      "result": ":i64",
      "effects": "[]",
      "body": "[\"if\",[\"string=?\",\"c\",\" \"],1,[\"if\",[\"string=?\",\"c\",\"\\n\"],1,[\"if\",[\"string=?\",\"c\",\"\\t\"],1,[\"if\",[\"string=?\",\"c\",\"\\r\"],1,0]]]]",
      "paramTypes": "[\":string\"]"
    }
  },
  {
    "objectApiName": "OracleCompatCoreKirFunctionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn#:functions[10]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn",
      "title": "\"blank?\"",
      "name": "\"blank?\"",
      "params": "[\"s\"]",
      "result": ":i64",
      "effects": "[]",
      "body": "[\"let\",[\"n\",[\"string-byte-length\",\"s\"]],[\"if\",[\"=\",\"n\",0],1,[\"if\",[\"=\",[\"ws?\",[\"string-substring\",\"s\",0,1]],1],[\"blank?\",[\"string-substring\",\"s\",1,\"n\"]],0]]]",
      "paramTypes": "[\":string\"]"
    }
  },
  {
    "objectApiName": "OracleCompatCoreKirFunctionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn#:functions[11]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn",
      "title": "\"trim\"",
      "name": "\"trim\"",
      "params": "[\"s\"]",
      "result": ":string",
      "effects": "[]",
      "body": "[\"let\",[\"n\",[\"string-byte-length\",\"s\"]],[\"if\",[\"=\",\"n\",0],\"s\",[\"if\",[\"=\",[\"ws?\",[\"string-substring\",\"s\",0,1]],1],[\"trim\",[\"string-substring\",\"s\",1,\"n\"]],[\"if\",[\"=\",[\"ws?\",[\"string-substring\",\"s\",[\"-\",\"n\",1],\"n\"]],1],[\"trim\",[\"string-substring\",\"s\",0,[\"-\",\"n\",1]]],\"s\"]]]]",
      "paramTypes": "[\":string\"]"
    }
  },
  {
    "objectApiName": "OracleCompatCoreKirFunctionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn#:functions[12]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn",
      "title": "\"digit?\"",
      "name": "\"digit?\"",
      "params": "[\"c\"]",
      "result": ":i64",
      "effects": "[]",
      "body": "[\"if\",[\"string-contains?\",\"0123456789\",\"c\"],1,0]",
      "paramTypes": "[\":string\"]"
    }
  },
  {
    "objectApiName": "OracleCompatCoreKirFunctionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn#:functions[13]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn",
      "title": "\"digit-val\"",
      "name": "\"digit-val\"",
      "params": "[\"c\"]",
      "result": ":i64",
      "effects": "[]",
      "body": "[\"if\",[\"string=?\",\"c\",\"0\"],0,[\"if\",[\"string=?\",\"c\",\"1\"],1,[\"if\",[\"string=?\",\"c\",\"2\"],2,[\"if\",[\"string=?\",\"c\",\"3\"],3,[\"if\",[\"string=?\",\"c\",\"4\"],4,[\"if\",[\"string=?\",\"c\",\"5\"],5,[\"if\",[\"string=?\",\"c\",\"6\"],6,[\"if\",[\"string=?\",\"c\",\"7\"],7,[\"if\",[\"string=?\",\"c\",\"8\"],8,9]]]]]]]]]",
      "paramTypes": "[\":string\"]"
    }
  },
  {
    "objectApiName": "OracleCompatCoreKirFunctionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn#:functions[14]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn",
      "title": "\"parse-nat\"",
      "name": "\"parse-nat\"",
      "params": "[\"x\"]",
      "result": ":i64",
      "effects": "[]",
      "body": "[\"let\",[\"s\",[\"record-get\",[\":record\",\":compat/digits-go\",[[\":s\",\":string\"],[\":acc\",\":i64\"]]],\"x\",\":s\"],\"acc\",[\"record-get\",[\":record\",\":compat/digits-go\",[[\":s\",\":string\"],[\":acc\",\":i64\"]]],\"x\",\":acc\"],\"n\",[\"string-byte-length\",\"s\"]],[\"if\",[\"=\",\"n\",0],\"acc\",[\"let\",[\"c\",[\"string-substring\",\"s\",0,1]],[\"if\",[\"=\",[\"digit?\",\"c\"],1],[\"parse-nat\",[\"record-new\",[\":record\",\":compat/digits-go\",[[\":s\",\":string\"],[\":acc\",\":i64\"]]],[\"string-substring\",\"s\",1,\"n\"],[\"+\",[\"*\",\"acc\",10],[\"digit-val\",\"c\"]]]],-1]]]]",
      "paramTypes": "[[\":ref\",\":compat/digits-go\"]]"
    }
  },
  {
    "objectApiName": "OracleCompatCoreKirFunctionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn#:functions[15]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn",
      "title": "\"as-int-string\"",
      "name": "\"as-int-string\"",
      "params": "[\"s\"]",
      "result": ":i64",
      "effects": "[]",
      "body": "[\"let\",[\"t\",[\"trim\",\"s\"],\"n\",[\"string-byte-length\",\"t\"]],[\"if\",[\"=\",\"n\",0],0,[\"if\",[\"string=?\",[\"string-substring\",\"t\",0,1],\"-\"],[\"if\",[\"<\",\"n\",2],0,[\"let\",[\"v\",[\"parse-nat\",[\"record-new\",[\":record\",\":compat/digits-go\",[[\":s\",\":string\"],[\":acc\",\":i64\"]]],[\"string-substring\",\"t\",1,\"n\"],0]]],[\"if\",[\"<\",\"v\",0],0,[\"-\",0,\"v\"]]]],[\"let\",[\"v\",[\"parse-nat\",[\"record-new\",[\":record\",\":compat/digits-go\",[[\":s\",\":string\"],[\":acc\",\":i64\"]]],\"t\",0]]],[\"if\",[\"<\",\"v\",0],0,\"v\"]]]]]",
      "paramTypes": "[\":string\"]"
    }
  },
  {
    "objectApiName": "OracleCompatCoreKirFunctionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn#:functions[16]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn",
      "title": "\"as-bool-string\"",
      "name": "\"as-bool-string\"",
      "params": "[\"s\"]",
      "result": ":i64",
      "effects": "[]",
      "body": "[\"let\",[\"t\",[\"string-fold-case\",\"s\"]],[\"if\",[\"string=?\",\"t\",\"1\"],1,[\"if\",[\"string=?\",\"t\",\"true\"],1,[\"if\",[\"string=?\",\"t\",\"yes\"],1,[\"if\",[\"string=?\",\"t\",\"on\"],1,0]]]]]",
      "paramTypes": "[\":string\"]"
    }
  },
  {
    "objectApiName": "OracleCompatCoreKirFunctionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn#:functions[17]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn",
      "title": "\"clamp-limit\"",
      "name": "\"clamp-limit\"",
      "params": "[\"raw\"]",
      "result": ":i64",
      "effects": "[]",
      "body": "[\"let\",[\"base\",[\"if\",[\"<\",\"raw\",1],[\"default-limit\"],\"raw\"],\"lo\",[\"if\",[\"<\",\"base\",1],1,\"base\"]],[\"if\",[\"<\",[\"max-limit\"],\"lo\"],[\"max-limit\"],\"lo\"]]",
      "paramTypes": "[\":i64\"]"
    }
  },
  {
    "objectApiName": "OracleCompatCoreKirFunctionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn#:functions[18]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn",
      "title": "\"collection-path\"",
      "name": "\"collection-path\"",
      "params": "[\"plural\"]",
      "result": ":string",
      "effects": "[]",
      "body": "[\"string-concat\",\"/v1/\",\"plural\"]",
      "paramTypes": "[\":string\"]"
    }
  },
  {
    "objectApiName": "OracleCompatCoreKirFunctionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn#:functions[19]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn",
      "title": "\"item-path\"",
      "name": "\"item-path\"",
      "params": "[\"plural\"]",
      "result": ":string",
      "effects": "[]",
      "body": "[\"string-concat\",[\"collection-path\",\"plural\"],\"/{id}\"]",
      "paramTypes": "[\":string\"]"
    }
  },
  {
    "objectApiName": "OracleCompatCoreKirFunctionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn#:functions[20]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn",
      "title": "\"fact-attr\"",
      "name": "\"fact-attr\"",
      "params": "[\"x\"]",
      "result": ":string",
      "effects": "[]",
      "body": "[\"string-concat\",[\"ns-prefix\"],[\"string-concat\",\".\",[\"string-concat\",[\"record-get\",[\":record\",\":compat/entity-field\",[[\":entity\",\":string\"],[\":field\",\":string\"]]],\"x\",\":entity\"],[\"string-concat\",\"/\",[\"record-get\",[\":record\",\":compat/entity-field\",[[\":entity\",\":string\"],[\":field\",\":string\"]]],\"x\",\":field\"]]]]]",
      "paramTypes": "[[\":ref\",\":compat/entity-field\"]]"
    }
  },
  {
    "objectApiName": "OracleCompatCoreKirFunctionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn#:functions[21]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn",
      "title": "\"id-with-prefix\"",
      "name": "\"id-with-prefix\"",
      "params": "[\"x\"]",
      "result": ":string",
      "effects": "[]",
      "body": "[\"string-concat\",[\"record-get\",[\":record\",\":compat/id-prefix\",[[\":prefix\",\":string\"],[\":hex16\",\":string\"]]],\"x\",\":prefix\"],[\"string-concat\",\"_\",[\"record-get\",[\":record\",\":compat/id-prefix\",[[\":prefix\",\":string\"],[\":hex16\",\":string\"]]],\"x\",\":hex16\"]]]",
      "paramTypes": "[[\":ref\",\":compat/id-prefix\"]]"
    }
  },
  {
    "objectApiName": "OracleCompatCoreKirFunctionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn#:functions[22]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn",
      "title": "\"missing-required-prefix\"",
      "name": "\"missing-required-prefix\"",
      "params": "[]",
      "result": ":string",
      "effects": "[]",
      "body": "Missing required fields: ",
      "paramTypes": "[]"
    }
  },
  {
    "objectApiName": "OracleCompatCoreKirFunctionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn#:functions[23]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::compat/com-cloudflare-compat/resources/cloudflare/oracle/compat_core.kir.edn",
      "title": "\"unknown-fields-prefix\"",
      "name": "\"unknown-fields-prefix\"",
      "params": "[]",
      "result": ":string",
      "effects": "[]",
      "body": "Unknown fields: ",
      "paramTypes": "[]"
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
          "name": "format"
        },
        {
          "$edn": "kw",
          "ns": "kotoba.kir",
          "name": "v4"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "signature"
        },
        null
      ],
      [
        {
          "$edn": "kw",
          "name": "functions"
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
                    "name": "name"
                  },
                  {
                    "$edn": "sym",
                    "name": "ns-prefix"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "params"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  {
                    "$edn": "kw",
                    "name": "string"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "effects"
                  },
                  {
                    "$edn": "set",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "body"
                  },
                  "cloudflare"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "param-types"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  {
                    "$edn": "sym",
                    "name": "tier"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "params"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  {
                    "$edn": "kw",
                    "name": "string"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "effects"
                  },
                  {
                    "$edn": "set",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "body"
                  },
                  "L5"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "param-types"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  {
                    "$edn": "sym",
                    "name": "default-limit"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "params"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  {
                    "$edn": "kw",
                    "name": "i64"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "effects"
                  },
                  {
                    "$edn": "set",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "body"
                  },
                  20
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "param-types"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  {
                    "$edn": "sym",
                    "name": "max-limit"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "params"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  {
                    "$edn": "kw",
                    "name": "i64"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "effects"
                  },
                  {
                    "$edn": "set",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "body"
                  },
                  100
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "param-types"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  {
                    "$edn": "sym",
                    "name": "health-actor"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "params"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  {
                    "$edn": "kw",
                    "name": "string"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "effects"
                  },
                  {
                    "$edn": "set",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "body"
                  },
                  "cloudflare-compat"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "param-types"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  {
                    "$edn": "sym",
                    "name": "create-status"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "params"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  {
                    "$edn": "kw",
                    "name": "i64"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "effects"
                  },
                  {
                    "$edn": "set",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "body"
                  },
                  201
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "param-types"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  {
                    "$edn": "sym",
                    "name": "ok-status"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "params"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  {
                    "$edn": "kw",
                    "name": "i64"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "effects"
                  },
                  {
                    "$edn": "set",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "body"
                  },
                  200
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "param-types"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  {
                    "$edn": "sym",
                    "name": "bad-request-status"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "params"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  {
                    "$edn": "kw",
                    "name": "i64"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "effects"
                  },
                  {
                    "$edn": "set",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "body"
                  },
                  400
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "param-types"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  {
                    "$edn": "sym",
                    "name": "not-found-status"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "params"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  {
                    "$edn": "kw",
                    "name": "i64"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "effects"
                  },
                  {
                    "$edn": "set",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "body"
                  },
                  404
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "param-types"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  {
                    "$edn": "sym",
                    "name": "ws?"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "params"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "sym",
                        "name": "c"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  {
                    "$edn": "kw",
                    "name": "i64"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "effects"
                  },
                  {
                    "$edn": "set",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "body"
                  },
                  {
                    "$edn": "list",
                    "items": [
                      {
                        "$edn": "sym",
                        "name": "if"
                      },
                      {
                        "$edn": "list",
                        "items": [
                          {
                            "$edn": "sym",
                            "name": "string=?"
                          },
                          {
                            "$edn": "sym",
                            "name": "c"
                          },
                          " "
                        ]
                      },
                      1,
                      {
                        "$edn": "list",
                        "items": [
                          {
                            "$edn": "sym",
                            "name": "if"
                          },
                          {
                            "$edn": "list",
                            "items": [
                              {
                                "$edn": "sym",
                                "name": "string=?"
                              },
                              {
                                "$edn": "sym",
                                "name": "c"
                              },
                              "\n"
                            ]
                          },
                          1,
                          {
                            "$edn": "list",
                            "items": [
                              {
                                "$edn": "sym",
                                "name": "if"
                              },
                              {
                                "$edn": "list",
                                "items": [
                                  {
                                    "$edn": "sym",
                                    "name": "string=?"
                                  },
                                  {
                                    "$edn": "sym",
                                    "name": "c"
                                  },
                                  "\t"
                                ]
                              },
                              1,
                              {
                                "$edn": "list",
                                "items": [
                                  {
                                    "$edn": "sym",
                                    "name": "if"
                                  },
                                  {
                                    "$edn": "list",
                                    "items": [
                                      {
                                        "$edn": "sym",
                                        "name": "string=?"
                                      },
                                      {
                                        "$edn": "sym",
                                        "name": "c"
                                      },
                                      "\r"
                                    ]
                                  },
                                  1,
                                  0
                                ]
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "param-types"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "name": "string"
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  {
                    "$edn": "sym",
                    "name": "blank?"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "params"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "sym",
                        "name": "s"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  {
                    "$edn": "kw",
                    "name": "i64"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "effects"
                  },
                  {
                    "$edn": "set",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "body"
                  },
                  {
                    "$edn": "list",
                    "items": [
                      {
                        "$edn": "sym",
                        "name": "let"
                      },
                      {
                        "$edn": "vec",
                        "items": [
                          {
                            "$edn": "sym",
                            "name": "n"
                          },
                          {
                            "$edn": "list",
                            "items": [
                              {
                                "$edn": "sym",
                                "name": "string-byte-length"
                              },
                              {
                                "$edn": "sym",
                                "name": "s"
                              }
                            ]
                          }
                        ]
                      },
                      {
                        "$edn": "list",
                        "items": [
                          {
                            "$edn": "sym",
                            "name": "if"
                          },
                          {
                            "$edn": "list",
                            "items": [
                              {
                                "$edn": "sym",
                                "name": "="
                              },
                              {
                                "$edn": "sym",
                                "name": "n"
                              },
                              0
                            ]
                          },
                          1,
                          {
                            "$edn": "list",
                            "items": [
                              {
                                "$edn": "sym",
                                "name": "if"
                              },
                              {
                                "$edn": "list",
                                "items": [
                                  {
                                    "$edn": "sym",
                                    "name": "="
                                  },
                                  {
                                    "$edn": "list",
                                    "items": [
                                      {
                                        "$edn": "sym",
                                        "name": "ws?"
                                      },
                                      {
                                        "$edn": "list",
                                        "items": [
                                          {
                                            "$edn": "sym",
                                            "name": "string-substring"
                                          },
                                          {
                                            "$edn": "sym",
                                            "name": "s"
                                          },
                                          0,
                                          1
                                        ]
                                      }
                                    ]
                                  },
                                  1
                                ]
                              },
                              {
                                "$edn": "list",
                                "items": [
                                  {
                                    "$edn": "sym",
                                    "name": "blank?"
                                  },
                                  {
                                    "$edn": "list",
                                    "items": [
                                      {
                                        "$edn": "sym",
                                        "name": "string-substring"
                                      },
                                      {
                                        "$edn": "sym",
                                        "name": "s"
                                      },
                                      1,
                                      {
                                        "$edn": "sym",
                                        "name": "n"
                                      }
                                    ]
                                  }
                                ]
                              },
                              0
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "param-types"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "name": "string"
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  {
                    "$edn": "sym",
                    "name": "trim"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "params"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "sym",
                        "name": "s"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  {
                    "$edn": "kw",
                    "name": "string"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "effects"
                  },
                  {
                    "$edn": "set",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "body"
                  },
                  {
                    "$edn": "list",
                    "items": [
                      {
                        "$edn": "sym",
                        "name": "let"
                      },
                      {
                        "$edn": "vec",
                        "items": [
                          {
                            "$edn": "sym",
                            "name": "n"
                          },
                          {
                            "$edn": "list",
                            "items": [
                              {
                                "$edn": "sym",
                                "name": "string-byte-length"
                              },
                              {
                                "$edn": "sym",
                                "name": "s"
                              }
                            ]
                          }
                        ]
                      },
                      {
                        "$edn": "list",
                        "items": [
                          {
                            "$edn": "sym",
                            "name": "if"
                          },
                          {
                            "$edn": "list",
                            "items": [
                              {
                                "$edn": "sym",
                                "name": "="
                              },
                              {
                                "$edn": "sym",
                                "name": "n"
                              },
                              0
                            ]
                          },
                          {
                            "$edn": "sym",
                            "name": "s"
                          },
                          {
                            "$edn": "list",
                            "items": [
                              {
                                "$edn": "sym",
                                "name": "if"
                              },
                              {
                                "$edn": "list",
                                "items": [
                                  {
                                    "$edn": "sym",
                                    "name": "="
                                  },
                                  {
                                    "$edn": "list",
                                    "items": [
                                      {
                                        "$edn": "sym",
                                        "name": "ws?"
                                      },
                                      {
                                        "$edn": "list",
                                        "items": [
                                          {
                                            "$edn": "sym",
                                            "name": "string-substring"
                                          },
                                          {
                                            "$edn": "sym",
                                            "name": "s"
                                          },
                                          0,
                                          1
                                        ]
                                      }
                                    ]
                                  },
                                  1
                                ]
                              },
                              {
                                "$edn": "list",
                                "items": [
                                  {
                                    "$edn": "sym",
                                    "name": "trim"
                                  },
                                  {
                                    "$edn": "list",
                                    "items": [
                                      {
                                        "$edn": "sym",
                                        "name": "string-substring"
                                      },
                                      {
                                        "$edn": "sym",
                                        "name": "s"
                                      },
                                      1,
                                      {
                                        "$edn": "sym",
                                        "name": "n"
                                      }
                                    ]
                                  }
                                ]
                              },
                              {
                                "$edn": "list",
                                "items": [
                                  {
                                    "$edn": "sym",
                                    "name": "if"
                                  },
                                  {
                                    "$edn": "list",
                                    "items": [
                                      {
                                        "$edn": "sym",
                                        "name": "="
                                      },
                                      {
                                        "$edn": "list",
                                        "items": [
                                          {
                                            "$edn": "sym",
                                            "name": "ws?"
                                          },
                                          {
                                            "$edn": "list",
                                            "items": [
                                              {
                                                "$edn": "sym",
                                                "name": "string-substring"
                                              },
                                              {
                                                "$edn": "sym",
                                                "name": "s"
                                              },
                                              {
                                                "$edn": "list",
                                                "items": [
                                                  {
                                                    "$edn": "sym",
                                                    "name": "-"
                                                  },
                                                  {
                                                    "$edn": "sym",
                                                    "name": "n"
                                                  },
                                                  1
                                                ]
                                              },
                                              {
                                                "$edn": "sym",
                                                "name": "n"
                                              }
                                            ]
                                          }
                                        ]
                                      },
                                      1
                                    ]
                                  },
                                  {
                                    "$edn": "list",
                                    "items": [
                                      {
                                        "$edn": "sym",
                                        "name": "trim"
                                      },
                                      {
                                        "$edn": "list",
                                        "items": [
                                          {
                                            "$edn": "sym",
                                            "name": "string-substring"
                                          },
                                          {
                                            "$edn": "sym",
                                            "name": "s"
                                          },
                                          0,
                                          {
                                            "$edn": "list",
                                            "items": [
                                              {
                                                "$edn": "sym",
                                                "name": "-"
                                              },
                                              {
                                                "$edn": "sym",
                                                "name": "n"
                                              },
                                              1
                                            ]
                                          }
                                        ]
                                      }
                                    ]
                                  },
                                  {
                                    "$edn": "sym",
                                    "name": "s"
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "param-types"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "name": "string"
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  {
                    "$edn": "sym",
                    "name": "digit?"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "params"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "sym",
                        "name": "c"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  {
                    "$edn": "kw",
                    "name": "i64"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "effects"
                  },
                  {
                    "$edn": "set",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "body"
                  },
                  {
                    "$edn": "list",
                    "items": [
                      {
                        "$edn": "sym",
                        "name": "if"
                      },
                      {
                        "$edn": "list",
                        "items": [
                          {
                            "$edn": "sym",
                            "name": "string-contains?"
                          },
                          "0123456789",
                          {
                            "$edn": "sym",
                            "name": "c"
                          }
                        ]
                      },
                      1,
                      0
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "param-types"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "name": "string"
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  {
                    "$edn": "sym",
                    "name": "digit-val"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "params"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "sym",
                        "name": "c"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  {
                    "$edn": "kw",
                    "name": "i64"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "effects"
                  },
                  {
                    "$edn": "set",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "body"
                  },
                  {
                    "$edn": "list",
                    "items": [
                      {
                        "$edn": "sym",
                        "name": "if"
                      },
                      {
                        "$edn": "list",
                        "items": [
                          {
                            "$edn": "sym",
                            "name": "string=?"
                          },
                          {
                            "$edn": "sym",
                            "name": "c"
                          },
                          "0"
                        ]
                      },
                      0,
                      {
                        "$edn": "list",
                        "items": [
                          {
                            "$edn": "sym",
                            "name": "if"
                          },
                          {
                            "$edn": "list",
                            "items": [
                              {
                                "$edn": "sym",
                                "name": "string=?"
                              },
                              {
                                "$edn": "sym",
                                "name": "c"
                              },
                              "1"
                            ]
                          },
                          1,
                          {
                            "$edn": "list",
                            "items": [
                              {
                                "$edn": "sym",
                                "name": "if"
                              },
                              {
                                "$edn": "list",
                                "items": [
                                  {
                                    "$edn": "sym",
                                    "name": "string=?"
                                  },
                                  {
                                    "$edn": "sym",
                                    "name": "c"
                                  },
                                  "2"
                                ]
                              },
                              2,
                              {
                                "$edn": "list",
                                "items": [
                                  {
                                    "$edn": "sym",
                                    "name": "if"
                                  },
                                  {
                                    "$edn": "list",
                                    "items": [
                                      {
                                        "$edn": "sym",
                                        "name": "string=?"
                                      },
                                      {
                                        "$edn": "sym",
                                        "name": "c"
                                      },
                                      "3"
                                    ]
                                  },
                                  3,
                                  {
                                    "$edn": "list",
                                    "items": [
                                      {
                                        "$edn": "sym",
                                        "name": "if"
                                      },
                                      {
                                        "$edn": "list",
                                        "items": [
                                          {
                                            "$edn": "sym",
                                            "name": "string=?"
                                          },
                                          {
                                            "$edn": "sym",
                                            "name": "c"
                                          },
                                          "4"
                                        ]
                                      },
                                      4,
                                      {
                                        "$edn": "list",
                                        "items": [
                                          {
                                            "$edn": "sym",
                                            "name": "if"
                                          },
                                          {
                                            "$edn": "list",
                                            "items": [
                                              {
                                                "$edn": "sym",
                                                "name": "string=?"
                                              },
                                              {
                                                "$edn": "sym",
                                                "name": "c"
                                              },
                                              "5"
                                            ]
                                          },
                                          5,
                                          {
                                            "$edn": "list",
                                            "items": [
                                              {
                                                "$edn": "sym",
                                                "name": "if"
                                              },
                                              {
                                                "$edn": "list",
                                                "items": [
                                                  {
                                                    "$edn": "sym",
                                                    "name": "string=?"
                                                  },
                                                  {
                                                    "$edn": "sym",
                                                    "name": "c"
                                                  },
                                                  "6"
                                                ]
                                              },
                                              6,
                                              {
                                                "$edn": "list",
                                                "items": [
                                                  {
                                                    "$edn": "sym",
                                                    "name": "if"
                                                  },
                                                  {
                                                    "$edn": "list",
                                                    "items": [
                                                      {
                                                        "$edn": "sym",
                                                        "name": "string=?"
                                                      },
                                                      {
                                                        "$edn": "sym",
                                                        "name": "c"
                                                      },
                                                      "7"
                                                    ]
                                                  },
                                                  7,
                                                  {
                                                    "$edn": "list",
                                                    "items": [
                                                      {
                                                        "$edn": "sym",
                                                        "name": "if"
                                                      },
                                                      {
                                                        "$edn": "list",
                                                        "items": [
                                                          {
                                                            "$edn": "sym",
                                                            "name": "string=?"
                                                          },
                                                          {
                                                            "$edn": "sym",
                                                            "name": "c"
                                                          },
                                                          "8"
                                                        ]
                                                      },
                                                      8,
                                                      9
                                                    ]
                                                  }
                                                ]
                                              }
                                            ]
                                          }
                                        ]
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "param-types"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "name": "string"
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  {
                    "$edn": "sym",
                    "name": "parse-nat"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "params"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "sym",
                        "name": "x"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  {
                    "$edn": "kw",
                    "name": "i64"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "effects"
                  },
                  {
                    "$edn": "set",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "body"
                  },
                  {
                    "$edn": "list",
                    "items": [
                      {
                        "$edn": "sym",
                        "name": "let"
                      },
                      {
                        "$edn": "vec",
                        "items": [
                          {
                            "$edn": "sym",
                            "name": "s"
                          },
                          {
                            "$edn": "list",
                            "items": [
                              {
                                "$edn": "sym",
                                "name": "record-get"
                              },
                              {
                                "$edn": "vec",
                                "items": [
                                  {
                                    "$edn": "kw",
                                    "name": "record"
                                  },
                                  {
                                    "$edn": "kw",
                                    "ns": "compat",
                                    "name": "digits-go"
                                  },
                                  {
                                    "$edn": "vec",
                                    "items": [
                                      {
                                        "$edn": "vec",
                                        "items": [
                                          {
                                            "$edn": "kw",
                                            "name": "s"
                                          },
                                          {
                                            "$edn": "kw",
                                            "name": "string"
                                          }
                                        ]
                                      },
                                      {
                                        "$edn": "vec",
                                        "items": [
                                          {
                                            "$edn": "kw",
                                            "name": "acc"
                                          },
                                          {
                                            "$edn": "kw",
                                            "name": "i64"
                                          }
                                        ]
                                      }
                                    ]
                                  }
                                ]
                              },
                              {
                                "$edn": "sym",
                                "name": "x"
                              },
                              {
                                "$edn": "kw",
                                "name": "s"
                              }
                            ]
                          },
                          {
                            "$edn": "sym",
                            "name": "acc"
                          },
                          {
                            "$edn": "list",
                            "items": [
                              {
                                "$edn": "sym",
                                "name": "record-get"
                              },
                              {
                                "$edn": "vec",
                                "items": [
                                  {
                                    "$edn": "kw",
                                    "name": "record"
                                  },
                                  {
                                    "$edn": "kw",
                                    "ns": "compat",
                                    "name": "digits-go"
                                  },
                                  {
                                    "$edn": "vec",
                                    "items": [
                                      {
                                        "$edn": "vec",
                                        "items": [
                                          {
                                            "$edn": "kw",
                                            "name": "s"
                                          },
                                          {
                                            "$edn": "kw",
                                            "name": "string"
                                          }
                                        ]
                                      },
                                      {
                                        "$edn": "vec",
                                        "items": [
                                          {
                                            "$edn": "kw",
                                            "name": "acc"
                                          },
                                          {
                                            "$edn": "kw",
                                            "name": "i64"
                                          }
                                        ]
                                      }
                                    ]
                                  }
                                ]
                              },
                              {
                                "$edn": "sym",
                                "name": "x"
                              },
                              {
                                "$edn": "kw",
                                "name": "acc"
                              }
                            ]
                          },
                          {
                            "$edn": "sym",
                            "name": "n"
                          },
                          {
                            "$edn": "list",
                            "items": [
                              {
                                "$edn": "sym",
                                "name": "string-byte-length"
                              },
                              {
                                "$edn": "sym",
                                "name": "s"
                              }
                            ]
                          }
                        ]
                      },
                      {
                        "$edn": "list",
                        "items": [
                          {
                            "$edn": "sym",
                            "name": "if"
                          },
                          {
                            "$edn": "list",
                            "items": [
                              {
                                "$edn": "sym",
                                "name": "="
                              },
                              {
                                "$edn": "sym",
                                "name": "n"
                              },
                              0
                            ]
                          },
                          {
                            "$edn": "sym",
                            "name": "acc"
                          },
                          {
                            "$edn": "list",
                            "items": [
                              {
                                "$edn": "sym",
                                "name": "let"
                              },
                              {
                                "$edn": "vec",
                                "items": [
                                  {
                                    "$edn": "sym",
                                    "name": "c"
                                  },
                                  {
                                    "$edn": "list",
                                    "items": [
                                      {
                                        "$edn": "sym",
                                        "name": "string-substring"
                                      },
                                      {
                                        "$edn": "sym",
                                        "name": "s"
                                      },
                                      0,
                                      1
                                    ]
                                  }
                                ]
                              },
                              {
                                "$edn": "list",
                                "items": [
                                  {
                                    "$edn": "sym",
                                    "name": "if"
                                  },
                                  {
                                    "$edn": "list",
                                    "items": [
                                      {
                                        "$edn": "sym",
                                        "name": "="
                                      },
                                      {
                                        "$edn": "list",
                                        "items": [
                                          {
                                            "$edn": "sym",
                                            "name": "digit?"
                                          },
                                          {
                                            "$edn": "sym",
                                            "name": "c"
                                          }
                                        ]
                                      },
                                      1
                                    ]
                                  },
                                  {
                                    "$edn": "list",
                                    "items": [
                                      {
                                        "$edn": "sym",
                                        "name": "parse-nat"
                                      },
                                      {
                                        "$edn": "list",
                                        "items": [
                                          {
                                            "$edn": "sym",
                                            "name": "record-new"
                                          },
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "record"
                                              },
                                              {
                                                "$edn": "kw",
                                                "ns": "compat",
                                                "name": "digits-go"
                                              },
                                              {
                                                "$edn": "vec",
                                                "items": [
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "kw",
                                                        "name": "s"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "name": "string"
                                                      }
                                                    ]
                                                  },
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "kw",
                                                        "name": "acc"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "name": "i64"
                                                      }
                                                    ]
                                                  }
                                                ]
                                              }
                                            ]
                                          },
                                          {
                                            "$edn": "list",
                                            "items": [
                                              {
                                                "$edn": "sym",
                                                "name": "string-substring"
                                              },
                                              {
                                                "$edn": "sym",
                                                "name": "s"
                                              },
                                              1,
                                              {
                                                "$edn": "sym",
                                                "name": "n"
                                              }
                                            ]
                                          },
                                          {
                                            "$edn": "list",
                                            "items": [
                                              {
                                                "$edn": "sym",
                                                "name": "+"
                                              },
                                              {
                                                "$edn": "list",
                                                "items": [
                                                  {
                                                    "$edn": "sym",
                                                    "name": "*"
                                                  },
                                                  {
                                                    "$edn": "sym",
                                                    "name": "acc"
                                                  },
                                                  10
                                                ]
                                              },
                                              {
                                                "$edn": "list",
                                                "items": [
                                                  {
                                                    "$edn": "sym",
                                                    "name": "digit-val"
                                                  },
                                                  {
                                                    "$edn": "sym",
                                                    "name": "c"
                                                  }
                                                ]
                                              }
                                            ]
                                          }
                                        ]
                                      }
                                    ]
                                  },
                                  -1
                                ]
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "param-types"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "vec",
                        "items": [
                          {
                            "$edn": "kw",
                            "name": "ref"
                          },
                          {
                            "$edn": "kw",
                            "ns": "compat",
                            "name": "digits-go"
                          }
                        ]
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  {
                    "$edn": "sym",
                    "name": "as-int-string"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "params"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "sym",
                        "name": "s"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  {
                    "$edn": "kw",
                    "name": "i64"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "effects"
                  },
                  {
                    "$edn": "set",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "body"
                  },
                  {
                    "$edn": "list",
                    "items": [
                      {
                        "$edn": "sym",
                        "name": "let"
                      },
                      {
                        "$edn": "vec",
                        "items": [
                          {
                            "$edn": "sym",
                            "name": "t"
                          },
                          {
                            "$edn": "list",
                            "items": [
                              {
                                "$edn": "sym",
                                "name": "trim"
                              },
                              {
                                "$edn": "sym",
                                "name": "s"
                              }
                            ]
                          },
                          {
                            "$edn": "sym",
                            "name": "n"
                          },
                          {
                            "$edn": "list",
                            "items": [
                              {
                                "$edn": "sym",
                                "name": "string-byte-length"
                              },
                              {
                                "$edn": "sym",
                                "name": "t"
                              }
                            ]
                          }
                        ]
                      },
                      {
                        "$edn": "list",
                        "items": [
                          {
                            "$edn": "sym",
                            "name": "if"
                          },
                          {
                            "$edn": "list",
                            "items": [
                              {
                                "$edn": "sym",
                                "name": "="
                              },
                              {
                                "$edn": "sym",
                                "name": "n"
                              },
                              0
                            ]
                          },
                          0,
                          {
                            "$edn": "list",
                            "items": [
                              {
                                "$edn": "sym",
                                "name": "if"
                              },
                              {
                                "$edn": "list",
                                "items": [
                                  {
                                    "$edn": "sym",
                                    "name": "string=?"
                                  },
                                  {
                                    "$edn": "list",
                                    "items": [
                                      {
                                        "$edn": "sym",
                                        "name": "string-substring"
                                      },
                                      {
                                        "$edn": "sym",
                                        "name": "t"
                                      },
                                      0,
                                      1
                                    ]
                                  },
                                  "-"
                                ]
                              },
                              {
                                "$edn": "list",
                                "items": [
                                  {
                                    "$edn": "sym",
                                    "name": "if"
                                  },
                                  {
                                    "$edn": "list",
                                    "items": [
                                      {
                                        "$edn": "sym",
                                        "name": "<"
                                      },
                                      {
                                        "$edn": "sym",
                                        "name": "n"
                                      },
                                      2
                                    ]
                                  },
                                  0,
                                  {
                                    "$edn": "list",
                                    "items": [
                                      {
                                        "$edn": "sym",
                                        "name": "let"
                                      },
                                      {
                                        "$edn": "vec",
                                        "items": [
                                          {
                                            "$edn": "sym",
                                            "name": "v"
                                          },
                                          {
                                            "$edn": "list",
                                            "items": [
                                              {
                                                "$edn": "sym",
                                                "name": "parse-nat"
                                              },
                                              {
                                                "$edn": "list",
                                                "items": [
                                                  {
                                                    "$edn": "sym",
                                                    "name": "record-new"
                                                  },
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "kw",
                                                        "name": "record"
                                                      },
                                                      {
                                                        "$edn": "kw",
                                                        "ns": "compat",
                                                        "name": "digits-go"
                                                      },
                                                      {
                                                        "$edn": "vec",
                                                        "items": [
                                                          {
                                                            "$edn": "vec",
                                                            "items": [
                                                              {
                                                                "$edn": "kw",
                                                                "name": "s"
                                                              },
                                                              {
                                                                "$edn": "kw",
                                                                "name": "string"
                                                              }
                                                            ]
                                                          },
                                                          {
                                                            "$edn": "vec",
                                                            "items": [
                                                              {
                                                                "$edn": "kw",
                                                                "name": "acc"
                                                              },
                                                              {
                                                                "$edn": "kw",
                                                                "name": "i64"
                                                              }
                                                            ]
                                                          }
                                                        ]
                                                      }
                                                    ]
                                                  },
                                                  {
                                                    "$edn": "list",
                                                    "items": [
                                                      {
                                                        "$edn": "sym",
                                                        "name": "string-substring"
                                                      },
                                                      {
                                                        "$edn": "sym",
                                                        "name": "t"
                                                      },
                                                      1,
                                                      {
                                                        "$edn": "sym",
                                                        "name": "n"
                                                      }
                                                    ]
                                                  },
                                                  0
                                                ]
                                              }
                                            ]
                                          }
                                        ]
                                      },
                                      {
                                        "$edn": "list",
                                        "items": [
                                          {
                                            "$edn": "sym",
                                            "name": "if"
                                          },
                                          {
                                            "$edn": "list",
                                            "items": [
                                              {
                                                "$edn": "sym",
                                                "name": "<"
                                              },
                                              {
                                                "$edn": "sym",
                                                "name": "v"
                                              },
                                              0
                                            ]
                                          },
                                          0,
                                          {
                                            "$edn": "list",
                                            "items": [
                                              {
                                                "$edn": "sym",
                                                "name": "-"
                                              },
                                              0,
                                              {
                                                "$edn": "sym",
                                                "name": "v"
                                              }
                                            ]
                                          }
                                        ]
                                      }
                                    ]
                                  }
                                ]
                              },
                              {
                                "$edn": "list",
                                "items": [
                                  {
                                    "$edn": "sym",
                                    "name": "let"
                                  },
                                  {
                                    "$edn": "vec",
                                    "items": [
                                      {
                                        "$edn": "sym",
                                        "name": "v"
                                      },
                                      {
                                        "$edn": "list",
                                        "items": [
                                          {
                                            "$edn": "sym",
                                            "name": "parse-nat"
                                          },
                                          {
                                            "$edn": "list",
                                            "items": [
                                              {
                                                "$edn": "sym",
                                                "name": "record-new"
                                              },
                                              {
                                                "$edn": "vec",
                                                "items": [
                                                  {
                                                    "$edn": "kw",
                                                    "name": "record"
                                                  },
                                                  {
                                                    "$edn": "kw",
                                                    "ns": "compat",
                                                    "name": "digits-go"
                                                  },
                                                  {
                                                    "$edn": "vec",
                                                    "items": [
                                                      {
                                                        "$edn": "vec",
                                                        "items": [
                                                          {
                                                            "$edn": "kw",
                                                            "name": "s"
                                                          },
                                                          {
                                                            "$edn": "kw",
                                                            "name": "string"
                                                          }
                                                        ]
                                                      },
                                                      {
                                                        "$edn": "vec",
                                                        "items": [
                                                          {
                                                            "$edn": "kw",
                                                            "name": "acc"
                                                          },
                                                          {
                                                            "$edn": "kw",
                                                            "name": "i64"
                                                          }
                                                        ]
                                                      }
                                                    ]
                                                  }
                                                ]
                                              },
                                              {
                                                "$edn": "sym",
                                                "name": "t"
                                              },
                                              0
                                            ]
                                          }
                                        ]
                                      }
                                    ]
                                  },
                                  {
                                    "$edn": "list",
                                    "items": [
                                      {
                                        "$edn": "sym",
                                        "name": "if"
                                      },
                                      {
                                        "$edn": "list",
                                        "items": [
                                          {
                                            "$edn": "sym",
                                            "name": "<"
                                          },
                                          {
                                            "$edn": "sym",
                                            "name": "v"
                                          },
                                          0
                                        ]
                                      },
                                      0,
                                      {
                                        "$edn": "sym",
                                        "name": "v"
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "param-types"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "name": "string"
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  {
                    "$edn": "sym",
                    "name": "as-bool-string"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "params"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "sym",
                        "name": "s"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  {
                    "$edn": "kw",
                    "name": "i64"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "effects"
                  },
                  {
                    "$edn": "set",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "body"
                  },
                  {
                    "$edn": "list",
                    "items": [
                      {
                        "$edn": "sym",
                        "name": "let"
                      },
                      {
                        "$edn": "vec",
                        "items": [
                          {
                            "$edn": "sym",
                            "name": "t"
                          },
                          {
                            "$edn": "list",
                            "items": [
                              {
                                "$edn": "sym",
                                "name": "string-fold-case"
                              },
                              {
                                "$edn": "sym",
                                "name": "s"
                              }
                            ]
                          }
                        ]
                      },
                      {
                        "$edn": "list",
                        "items": [
                          {
                            "$edn": "sym",
                            "name": "if"
                          },
                          {
                            "$edn": "list",
                            "items": [
                              {
                                "$edn": "sym",
                                "name": "string=?"
                              },
                              {
                                "$edn": "sym",
                                "name": "t"
                              },
                              "1"
                            ]
                          },
                          1,
                          {
                            "$edn": "list",
                            "items": [
                              {
                                "$edn": "sym",
                                "name": "if"
                              },
                              {
                                "$edn": "list",
                                "items": [
                                  {
                                    "$edn": "sym",
                                    "name": "string=?"
                                  },
                                  {
                                    "$edn": "sym",
                                    "name": "t"
                                  },
                                  "true"
                                ]
                              },
                              1,
                              {
                                "$edn": "list",
                                "items": [
                                  {
                                    "$edn": "sym",
                                    "name": "if"
                                  },
                                  {
                                    "$edn": "list",
                                    "items": [
                                      {
                                        "$edn": "sym",
                                        "name": "string=?"
                                      },
                                      {
                                        "$edn": "sym",
                                        "name": "t"
                                      },
                                      "yes"
                                    ]
                                  },
                                  1,
                                  {
                                    "$edn": "list",
                                    "items": [
                                      {
                                        "$edn": "sym",
                                        "name": "if"
                                      },
                                      {
                                        "$edn": "list",
                                        "items": [
                                          {
                                            "$edn": "sym",
                                            "name": "string=?"
                                          },
                                          {
                                            "$edn": "sym",
                                            "name": "t"
                                          },
                                          "on"
                                        ]
                                      },
                                      1,
                                      0
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "param-types"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "name": "string"
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  {
                    "$edn": "sym",
                    "name": "clamp-limit"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "params"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "sym",
                        "name": "raw"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  {
                    "$edn": "kw",
                    "name": "i64"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "effects"
                  },
                  {
                    "$edn": "set",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "body"
                  },
                  {
                    "$edn": "list",
                    "items": [
                      {
                        "$edn": "sym",
                        "name": "let"
                      },
                      {
                        "$edn": "vec",
                        "items": [
                          {
                            "$edn": "sym",
                            "name": "base"
                          },
                          {
                            "$edn": "list",
                            "items": [
                              {
                                "$edn": "sym",
                                "name": "if"
                              },
                              {
                                "$edn": "list",
                                "items": [
                                  {
                                    "$edn": "sym",
                                    "name": "<"
                                  },
                                  {
                                    "$edn": "sym",
                                    "name": "raw"
                                  },
                                  1
                                ]
                              },
                              {
                                "$edn": "list",
                                "items": [
                                  {
                                    "$edn": "sym",
                                    "name": "default-limit"
                                  }
                                ]
                              },
                              {
                                "$edn": "sym",
                                "name": "raw"
                              }
                            ]
                          },
                          {
                            "$edn": "sym",
                            "name": "lo"
                          },
                          {
                            "$edn": "list",
                            "items": [
                              {
                                "$edn": "sym",
                                "name": "if"
                              },
                              {
                                "$edn": "list",
                                "items": [
                                  {
                                    "$edn": "sym",
                                    "name": "<"
                                  },
                                  {
                                    "$edn": "sym",
                                    "name": "base"
                                  },
                                  1
                                ]
                              },
                              1,
                              {
                                "$edn": "sym",
                                "name": "base"
                              }
                            ]
                          }
                        ]
                      },
                      {
                        "$edn": "list",
                        "items": [
                          {
                            "$edn": "sym",
                            "name": "if"
                          },
                          {
                            "$edn": "list",
                            "items": [
                              {
                                "$edn": "sym",
                                "name": "<"
                              },
                              {
                                "$edn": "list",
                                "items": [
                                  {
                                    "$edn": "sym",
                                    "name": "max-limit"
                                  }
                                ]
                              },
                              {
                                "$edn": "sym",
                                "name": "lo"
                              }
                            ]
                          },
                          {
                            "$edn": "list",
                            "items": [
                              {
                                "$edn": "sym",
                                "name": "max-limit"
                              }
                            ]
                          },
                          {
                            "$edn": "sym",
                            "name": "lo"
                          }
                        ]
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "param-types"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "name": "i64"
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  {
                    "$edn": "sym",
                    "name": "collection-path"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "params"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "sym",
                        "name": "plural"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  {
                    "$edn": "kw",
                    "name": "string"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "effects"
                  },
                  {
                    "$edn": "set",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "body"
                  },
                  {
                    "$edn": "list",
                    "items": [
                      {
                        "$edn": "sym",
                        "name": "string-concat"
                      },
                      "/v1/",
                      {
                        "$edn": "sym",
                        "name": "plural"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "param-types"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "name": "string"
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  {
                    "$edn": "sym",
                    "name": "item-path"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "params"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "sym",
                        "name": "plural"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  {
                    "$edn": "kw",
                    "name": "string"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "effects"
                  },
                  {
                    "$edn": "set",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "body"
                  },
                  {
                    "$edn": "list",
                    "items": [
                      {
                        "$edn": "sym",
                        "name": "string-concat"
                      },
                      {
                        "$edn": "list",
                        "items": [
                          {
                            "$edn": "sym",
                            "name": "collection-path"
                          },
                          {
                            "$edn": "sym",
                            "name": "plural"
                          }
                        ]
                      },
                      "/{id}"
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "param-types"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "name": "string"
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  {
                    "$edn": "sym",
                    "name": "fact-attr"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "params"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "sym",
                        "name": "x"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  {
                    "$edn": "kw",
                    "name": "string"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "effects"
                  },
                  {
                    "$edn": "set",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "body"
                  },
                  {
                    "$edn": "list",
                    "items": [
                      {
                        "$edn": "sym",
                        "name": "string-concat"
                      },
                      {
                        "$edn": "list",
                        "items": [
                          {
                            "$edn": "sym",
                            "name": "ns-prefix"
                          }
                        ]
                      },
                      {
                        "$edn": "list",
                        "items": [
                          {
                            "$edn": "sym",
                            "name": "string-concat"
                          },
                          ".",
                          {
                            "$edn": "list",
                            "items": [
                              {
                                "$edn": "sym",
                                "name": "string-concat"
                              },
                              {
                                "$edn": "list",
                                "items": [
                                  {
                                    "$edn": "sym",
                                    "name": "record-get"
                                  },
                                  {
                                    "$edn": "vec",
                                    "items": [
                                      {
                                        "$edn": "kw",
                                        "name": "record"
                                      },
                                      {
                                        "$edn": "kw",
                                        "ns": "compat",
                                        "name": "entity-field"
                                      },
                                      {
                                        "$edn": "vec",
                                        "items": [
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "entity"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "string"
                                              }
                                            ]
                                          },
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "kw",
                                                "name": "field"
                                              },
                                              {
                                                "$edn": "kw",
                                                "name": "string"
                                              }
                                            ]
                                          }
                                        ]
                                      }
                                    ]
                                  },
                                  {
                                    "$edn": "sym",
                                    "name": "x"
                                  },
                                  {
                                    "$edn": "kw",
                                    "name": "entity"
                                  }
                                ]
                              },
                              {
                                "$edn": "list",
                                "items": [
                                  {
                                    "$edn": "sym",
                                    "name": "string-concat"
                                  },
                                  "/",
                                  {
                                    "$edn": "list",
                                    "items": [
                                      {
                                        "$edn": "sym",
                                        "name": "record-get"
                                      },
                                      {
                                        "$edn": "vec",
                                        "items": [
                                          {
                                            "$edn": "kw",
                                            "name": "record"
                                          },
                                          {
                                            "$edn": "kw",
                                            "ns": "compat",
                                            "name": "entity-field"
                                          },
                                          {
                                            "$edn": "vec",
                                            "items": [
                                              {
                                                "$edn": "vec",
                                                "items": [
                                                  {
                                                    "$edn": "kw",
                                                    "name": "entity"
                                                  },
                                                  {
                                                    "$edn": "kw",
                                                    "name": "string"
                                                  }
                                                ]
                                              },
                                              {
                                                "$edn": "vec",
                                                "items": [
                                                  {
                                                    "$edn": "kw",
                                                    "name": "field"
                                                  },
                                                  {
                                                    "$edn": "kw",
                                                    "name": "string"
                                                  }
                                                ]
                                              }
                                            ]
                                          }
                                        ]
                                      },
                                      {
                                        "$edn": "sym",
                                        "name": "x"
                                      },
                                      {
                                        "$edn": "kw",
                                        "name": "field"
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "param-types"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "vec",
                        "items": [
                          {
                            "$edn": "kw",
                            "name": "ref"
                          },
                          {
                            "$edn": "kw",
                            "ns": "compat",
                            "name": "entity-field"
                          }
                        ]
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  {
                    "$edn": "sym",
                    "name": "id-with-prefix"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "params"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "sym",
                        "name": "x"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  {
                    "$edn": "kw",
                    "name": "string"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "effects"
                  },
                  {
                    "$edn": "set",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "body"
                  },
                  {
                    "$edn": "list",
                    "items": [
                      {
                        "$edn": "sym",
                        "name": "string-concat"
                      },
                      {
                        "$edn": "list",
                        "items": [
                          {
                            "$edn": "sym",
                            "name": "record-get"
                          },
                          {
                            "$edn": "vec",
                            "items": [
                              {
                                "$edn": "kw",
                                "name": "record"
                              },
                              {
                                "$edn": "kw",
                                "ns": "compat",
                                "name": "id-prefix"
                              },
                              {
                                "$edn": "vec",
                                "items": [
                                  {
                                    "$edn": "vec",
                                    "items": [
                                      {
                                        "$edn": "kw",
                                        "name": "prefix"
                                      },
                                      {
                                        "$edn": "kw",
                                        "name": "string"
                                      }
                                    ]
                                  },
                                  {
                                    "$edn": "vec",
                                    "items": [
                                      {
                                        "$edn": "kw",
                                        "name": "hex16"
                                      },
                                      {
                                        "$edn": "kw",
                                        "name": "string"
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          },
                          {
                            "$edn": "sym",
                            "name": "x"
                          },
                          {
                            "$edn": "kw",
                            "name": "prefix"
                          }
                        ]
                      },
                      {
                        "$edn": "list",
                        "items": [
                          {
                            "$edn": "sym",
                            "name": "string-concat"
                          },
                          "_",
                          {
                            "$edn": "list",
                            "items": [
                              {
                                "$edn": "sym",
                                "name": "record-get"
                              },
                              {
                                "$edn": "vec",
                                "items": [
                                  {
                                    "$edn": "kw",
                                    "name": "record"
                                  },
                                  {
                                    "$edn": "kw",
                                    "ns": "compat",
                                    "name": "id-prefix"
                                  },
                                  {
                                    "$edn": "vec",
                                    "items": [
                                      {
                                        "$edn": "vec",
                                        "items": [
                                          {
                                            "$edn": "kw",
                                            "name": "prefix"
                                          },
                                          {
                                            "$edn": "kw",
                                            "name": "string"
                                          }
                                        ]
                                      },
                                      {
                                        "$edn": "vec",
                                        "items": [
                                          {
                                            "$edn": "kw",
                                            "name": "hex16"
                                          },
                                          {
                                            "$edn": "kw",
                                            "name": "string"
                                          }
                                        ]
                                      }
                                    ]
                                  }
                                ]
                              },
                              {
                                "$edn": "sym",
                                "name": "x"
                              },
                              {
                                "$edn": "kw",
                                "name": "hex16"
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "param-types"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "vec",
                        "items": [
                          {
                            "$edn": "kw",
                            "name": "ref"
                          },
                          {
                            "$edn": "kw",
                            "ns": "compat",
                            "name": "id-prefix"
                          }
                        ]
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  {
                    "$edn": "sym",
                    "name": "missing-required-prefix"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "params"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  {
                    "$edn": "kw",
                    "name": "string"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "effects"
                  },
                  {
                    "$edn": "set",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "body"
                  },
                  "Missing required fields: "
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "param-types"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  {
                    "$edn": "sym",
                    "name": "unknown-fields-prefix"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "params"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "result"
                  },
                  {
                    "$edn": "kw",
                    "name": "string"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "effects"
                  },
                  {
                    "$edn": "set",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "body"
                  },
                  "Unknown fields: "
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "param-types"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "oracle-value"
        },
        null
      ],
      [
        {
          "$edn": "kw",
          "name": "schema-identities"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "digits-go",
                "ns": "compat"
              },
              "ba95fd91cc0dc6b470c02de91416fb5232e983dd118f3f3f21f0dc4dde7a5c98"
            ],
            [
              {
                "$edn": "kw",
                "name": "entity-field",
                "ns": "compat"
              },
              "5531c4501b74bf055b326bc9ae4b65b87d47cf354e2a709dc298ffb1ef733518"
            ],
            [
              {
                "$edn": "kw",
                "name": "id-prefix",
                "ns": "compat"
              },
              "71db8b4c5d1e8078f581fc1c4f982a8c18434ba1d0fcf80b42fe8130595123ab"
            ]
          ],
          "defaultNs": "compat"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "exports"
        },
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "sym",
              "name": "ns-prefix"
            },
            {
              "$edn": "sym",
              "name": "tier"
            },
            {
              "$edn": "sym",
              "name": "default-limit"
            },
            {
              "$edn": "sym",
              "name": "max-limit"
            },
            {
              "$edn": "sym",
              "name": "health-actor"
            },
            {
              "$edn": "sym",
              "name": "blank?"
            },
            {
              "$edn": "sym",
              "name": "ws?"
            },
            {
              "$edn": "sym",
              "name": "digit?"
            },
            {
              "$edn": "sym",
              "name": "digit-val"
            },
            {
              "$edn": "sym",
              "name": "trim"
            },
            {
              "$edn": "sym",
              "name": "parse-nat"
            },
            {
              "$edn": "sym",
              "name": "as-int-string"
            },
            {
              "$edn": "sym",
              "name": "as-bool-string"
            },
            {
              "$edn": "sym",
              "name": "clamp-limit"
            },
            {
              "$edn": "sym",
              "name": "collection-path"
            },
            {
              "$edn": "sym",
              "name": "item-path"
            },
            {
              "$edn": "sym",
              "name": "fact-attr"
            },
            {
              "$edn": "sym",
              "name": "id-with-prefix"
            },
            {
              "$edn": "sym",
              "name": "create-status"
            },
            {
              "$edn": "sym",
              "name": "ok-status"
            },
            {
              "$edn": "sym",
              "name": "bad-request-status"
            },
            {
              "$edn": "sym",
              "name": "not-found-status"
            },
            {
              "$edn": "sym",
              "name": "missing-required-prefix"
            },
            {
              "$edn": "sym",
              "name": "unknown-fields-prefix"
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "schemas"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "digits-go",
                "ns": "compat"
              },
              {
                "$edn": "vec",
                "items": [
                  {
                    "$edn": "kw",
                    "name": "record"
                  },
                  {
                    "$edn": "kw",
                    "ns": "compat",
                    "name": "digits-go"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "vec",
                        "items": [
                          {
                            "$edn": "kw",
                            "name": "s"
                          },
                          {
                            "$edn": "kw",
                            "name": "string"
                          }
                        ]
                      },
                      {
                        "$edn": "vec",
                        "items": [
                          {
                            "$edn": "kw",
                            "name": "acc"
                          },
                          {
                            "$edn": "kw",
                            "name": "i64"
                          }
                        ]
                      }
                    ]
                  }
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "entity-field",
                "ns": "compat"
              },
              {
                "$edn": "vec",
                "items": [
                  {
                    "$edn": "kw",
                    "name": "record"
                  },
                  {
                    "$edn": "kw",
                    "ns": "compat",
                    "name": "entity-field"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "vec",
                        "items": [
                          {
                            "$edn": "kw",
                            "name": "entity"
                          },
                          {
                            "$edn": "kw",
                            "name": "string"
                          }
                        ]
                      },
                      {
                        "$edn": "vec",
                        "items": [
                          {
                            "$edn": "kw",
                            "name": "field"
                          },
                          {
                            "$edn": "kw",
                            "name": "string"
                          }
                        ]
                      }
                    ]
                  }
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "id-prefix",
                "ns": "compat"
              },
              {
                "$edn": "vec",
                "items": [
                  {
                    "$edn": "kw",
                    "name": "record"
                  },
                  {
                    "$edn": "kw",
                    "ns": "compat",
                    "name": "id-prefix"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "vec",
                        "items": [
                          {
                            "$edn": "kw",
                            "name": "prefix"
                          },
                          {
                            "$edn": "kw",
                            "name": "string"
                          }
                        ]
                      },
                      {
                        "$edn": "vec",
                        "items": [
                          {
                            "$edn": "kw",
                            "name": "hex16"
                          },
                          {
                            "$edn": "kw",
                            "name": "string"
                          }
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          ],
          "defaultNs": "compat"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "effects"
        },
        {
          "$edn": "set",
          "items": []
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "blocks"
        },
        {
          "$edn": "vec",
          "items": []
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "entry"
        },
        null
      ]
    ]
  }
] as const;
