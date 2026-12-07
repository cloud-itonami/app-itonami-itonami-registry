// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn",
  "sourceSha256": "935a9a55ff1f5ec816f982b6df22a14223cd734978782ebe3d0b867acb57de80",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "DataDatascriptTxEntry67"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":association-rule/association",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "association",
    "osdkProperty": "associationRuleAssociation",
    "occurrences": 26
  },
  {
    "ednKey": ":association-rule/country",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "country",
    "osdkProperty": "associationRuleCountry",
    "occurrences": 26
  },
  {
    "ednKey": ":association-rule/established-date",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "established-date",
    "osdkProperty": "associationRuleEstablishedDate",
    "occurrences": 7
  },
  {
    "ednKey": ":association-rule/id",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "id",
    "osdkProperty": "associationRuleId",
    "occurrences": 26
  },
  {
    "ednKey": ":association-rule/isic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "isic",
    "osdkProperty": "associationRuleIsic",
    "occurrences": 26
  },
  {
    "ednKey": ":association-rule/kind",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "kind",
    "osdkProperty": "associationRuleKind",
    "occurrences": 26
  },
  {
    "ednKey": ":association-rule/last-revised-date",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "last-revised-date",
    "osdkProperty": "associationRuleLastRevisedDate",
    "occurrences": 7
  },
  {
    "ednKey": ":association-rule/retrieved-at",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "retrieved-at",
    "osdkProperty": "associationRuleRetrievedAt",
    "occurrences": 26
  },
  {
    "ednKey": ":association-rule/title",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "title",
    "osdkProperty": "associationRuleTitle",
    "occurrences": 26
  },
  {
    "ednKey": ":association-rule/topic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "topic",
    "osdkProperty": "associationRuleTopic",
    "occurrences": 26
  },
  {
    "ednKey": ":association-rule/url",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url",
    "osdkProperty": "associationRuleUrl",
    "occurrences": 26
  },
  {
    "ednKey": ":association-rule/url-provenance",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url-provenance",
    "osdkProperty": "associationRuleUrlProvenance",
    "occurrences": 26
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "DataDatascriptTxEntry67",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[0]",
      "associationRuleId": "keidanren.founding-1946-08-16",
      "associationRuleTitle": "Keidanren gives its own founding date as 16 August 1946, in the overview table of its official profile page",
      "associationRuleAssociation": "keidanren",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.keidanren.or.jp/profile/pro001.html",
      "associationRuleUrlProvenance": ":official-keidanren-or-jp",
      "associationRuleEstablishedDate": "1946-08-16",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry67",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[1]",
      "associationRuleId": "keidanren.incorporation-permit-1961-06-29",
      "associationRuleTitle": "Permission to incorporate as a shadan hojin (incorporated association) was granted 29 June 1961 — the association existed for fifteen years before it held legal personality",
      "associationRuleAssociation": "keidanren",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.keidanren.or.jp/profile/pro001.html",
      "associationRuleUrlProvenance": ":official-keidanren-or-jp",
      "associationRuleEstablishedDate": "1961-06-29",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry67",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[2]",
      "associationRuleId": "keidanren.general-incorporated-association-2012-03-30",
      "associationRuleTitle": "Keidanren converted from shadan hojin to ippan shadan hojin (general incorporated association) on 30 March 2012, following Japan's public-interest corporation reform — its chronology page gives this at day precision",
      "associationRuleAssociation": "keidanren",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.keidanren.or.jp/profile/enkaku.html",
      "associationRuleUrlProvenance": ":official-keidanren-or-jp",
      "associationRuleEstablishedDate": "2012-03-30",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry67",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[3]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[3]",
      "associationRuleId": "keidanren.nikkeiren-merger-2002-official-year-only",
      "associationRuleTitle": "Keidanren's own chronology dates the Nikkeiren merger to 2002 with NO month — this entry exists so that the month on the entry below is visibly not Keidanren's claim",
      "associationRuleAssociation": "keidanren",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.keidanren.or.jp/profile/enkaku.html",
      "associationRuleUrlProvenance": ":official-keidanren-or-jp",
      "associationRuleEstablishedDate": "2002",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry67",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[4]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[4]",
      "associationRuleId": "keidanren.nikkeiren-merger-2002-05",
      "associationRuleTitle": "Keidanren and Nikkeiren merged in May 2002 to form today's Japan Business Federation, Nikkeiren being absorbed into Keidanren — month precision comes from en.wikipedia.org, not from Keidanren",
      "associationRuleAssociation": "keidanren",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://en.wikipedia.org/wiki/Japan_Business_Federation",
      "associationRuleUrlProvenance": ":official-plus-wikipedia-corroborated",
      "associationRuleEstablishedDate": "2002-05",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry67",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[5]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[5]",
      "associationRuleId": "keidanren.membership-composition-2026-04-01",
      "associationRuleTitle": "Membership as of 1 April 2026: 1,580 corporate members, 150 group members, 33 special members, 1,763 total — the three classes are the ones the Statutes arts. 6 and 7 define",
      "associationRuleAssociation": "keidanren",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":membership-rule",
      "associationRuleUrl": "https://www.keidanren.or.jp/profile/pro001.html",
      "associationRuleUrlProvenance": ":official-keidanren-or-jp",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":membership\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry67",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[6]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[6]",
      "associationRuleId": "keidanren.teikan-2024-05-31",
      "associationRuleTitle": "Teikan (Articles of Association) as revised 31 May 2024 — 14-page PDF, 12 chapters, 61 articles, published by Keidanren itself",
      "associationRuleAssociation": "keidanren",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":constitutive-instrument",
      "associationRuleUrl": "https://www.keidanren.or.jp/profile/teikan.pdf",
      "associationRuleUrlProvenance": ":official-keidanren-or-jp",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleLastRevisedDate": "2024-05-31"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry67",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[7]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[7]",
      "associationRuleId": "keidanren.teikan-art-3-purpose",
      "associationRuleTitle": "Statutes art. 3 states the purpose: as a comprehensive economic organisation, to draw out the vitality of firms and of the individuals and localities that support them, and to contribute to autonomous development of the economy and improvement of national life",
      "associationRuleAssociation": "keidanren",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":constitutive-instrument",
      "associationRuleUrl": "https://www.keidanren.or.jp/profile/teikan.pdf",
      "associationRuleUrlProvenance": ":official-keidanren-or-jp",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry67",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[8]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[8]",
      "associationRuleId": "keidanren.teikan-art-4-4-norms-for-members",
      "associationRuleTitle": "Statutes art. 4(4) lists, among the activities the association carries out, the drawing up of plans and norms that serve as guidelines for members — the standing power under which member-facing codes are issued",
      "associationRuleAssociation": "keidanren",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":constitutive-instrument",
      "associationRuleUrl": "https://www.keidanren.or.jp/profile/teikan.pdf",
      "associationRuleUrlProvenance": ":official-keidanren-or-jp",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\",\":ethics\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry67",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[9]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[9]",
      "associationRuleId": "keidanren.teikan-art-8-admission",
      "associationRuleTitle": "Statutes art. 8: admission is by application under a procedure the Board sets, approved by the Chairman under Board rules; each member must register one representative with the Director-General on joining",
      "associationRuleAssociation": "keidanren",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":membership-rule",
      "associationRuleUrl": "https://www.keidanren.or.jp/profile/teikan.pdf",
      "associationRuleUrlProvenance": ":official-keidanren-or-jp",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":membership\",\":governance\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry67",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[10]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[10]",
      "associationRuleId": "keidanren.teikan-art-11-expulsion",
      "associationRuleTitle": "Statutes art. 11: a member may be expelled for breaching the Statutes or other rules, for damaging the association's honour or acting against its purpose, or for other just cause — by at least half of all members holding at least two thirds of the votes, after one week's notice and an opportunity to be heard at the General Meeting",
      "associationRuleAssociation": "keidanren",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":sanction",
      "associationRuleUrl": "https://www.keidanren.or.jp/profile/teikan.pdf",
      "associationRuleUrlProvenance": ":official-keidanren-or-jp",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":enforcement\",\":membership\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry67",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[11]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[11]",
      "associationRuleId": "keidanren.teikan-art-12-loss-of-membership",
      "associationRuleTitle": "Statutes art. 12: membership is lost, apart from expulsion and withdrawal, by failing the dues obligation for two years, by consent of all members, or on the member's bankruptcy or dissolution — dues already paid are not refunded",
      "associationRuleAssociation": "keidanren",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":membership-rule",
      "associationRuleUrl": "https://www.keidanren.or.jp/profile/teikan.pdf",
      "associationRuleUrlProvenance": ":official-keidanren-or-jp",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":membership\",\":enforcement\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry67",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[12]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[12]",
      "associationRuleId": "keidanren.teikan-art-58-electronic-public-notice",
      "associationRuleTitle": "Statutes art. 58: public notices are given by electronic notice, falling back to the Official Gazette only where accident or unavoidable cause prevents it",
      "associationRuleAssociation": "keidanren",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":disclosure-rule",
      "associationRuleUrl": "https://www.keidanren.or.jp/profile/teikan.pdf",
      "associationRuleUrlProvenance": ":official-keidanren-or-jp",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":disclosure\",\":governance\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry67",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[13]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[13]",
      "associationRuleId": "keidanren.profile-urges-charter-compliance",
      "associationRuleTitle": "Keidanren's profile page describes pressing member firms to observe the Charter of Corporate Behavior as part of establishing trust in business — the association's own account of the Charter as an obligation it puts on members",
      "associationRuleAssociation": "keidanren",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.keidanren.or.jp/profile/pro001.html",
      "associationRuleUrlProvenance": ":official-keidanren-or-jp",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":ethics\",\":membership\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry67",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[14]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[14]",
      "associationRuleId": "keidanren.charter-established-1991-09-14",
      "associationRuleTitle": "The Charter of Corporate Behavior was established 14 September 1991 — the date carried on the instrument itself",
      "associationRuleAssociation": "keidanren",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":code-of-conduct",
      "associationRuleUrl": "https://www.keidanren.or.jp/policy/cgcb/charter.html",
      "associationRuleUrlProvenance": ":official-keidanren-or-jp",
      "associationRuleEstablishedDate": "1991-09-14",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":ethics\",\":governance\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry67",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[15]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[15]",
      "associationRuleId": "keidanren.charter-6th-revision-2024-05-31",
      "associationRuleTitle": "Charter of Corporate Behavior, 6th revision of 31 May 2024 — ten principles binding member firms to comply with law, international rules and their spirit; same date as the Statutes revision",
      "associationRuleAssociation": "keidanren",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":code-of-conduct",
      "associationRuleUrl": "https://www.keidanren.or.jp/policy/cgcb/charter.html",
      "associationRuleUrlProvenance": ":official-keidanren-or-jp",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":ethics\",\":governance\"]",
      "associationRuleLastRevisedDate": "2024-05-31"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry67",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[16]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[16]",
      "associationRuleId": "keidanren.charter-principle-2-fair-business-practices",
      "associationRuleTitle": "Charter principle 2 (fair business practices): fair and free competition, appropriate transactions and responsible procurement; co-existence and co-prosperity across the whole supply chain under the Partnership Building Declaration; and sound relations with politics and government",
      "associationRuleAssociation": "keidanren",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":code-of-conduct",
      "associationRuleUrl": "https://www.keidanren.or.jp/policy/cgcb/charter.html",
      "associationRuleUrlProvenance": ":official-keidanren-or-jp",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":ethics\",\":competition\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry67",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[17]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[17]",
      "associationRuleId": "keidanren.charter-principle-10-top-management",
      "associationRuleTitle": "Charter principle 10 puts implementation on top management personally: build effective governance, carry the Charter through the company and its group, press supply-chain behaviour in line with it, and on a breach that loses public trust take the lead in resolution, cause investigation and prevention",
      "associationRuleAssociation": "keidanren",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":code-of-conduct",
      "associationRuleUrl": "https://www.keidanren.or.jp/policy/cgcb/charter.html",
      "associationRuleUrlProvenance": ":official-keidanren-or-jp",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":ethics\",\":governance\",\":enforcement\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry67",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[18]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[18]",
      "associationRuleId": "keidanren.charter-preamble-2022-12",
      "associationRuleTitle": "The preamble carried above the Charter is dated December 2022 and argues for sustainable capitalism — it is one revision behind the articles it introduces, which carry May 2024",
      "associationRuleAssociation": "keidanren",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":code-of-conduct",
      "associationRuleUrl": "https://www.keidanren.or.jp/policy/cgcb/charter.html",
      "associationRuleUrlProvenance": ":official-keidanren-or-jp",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":ethics\"]",
      "associationRuleLastRevisedDate": "2022-12"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry67",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[19]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[19]",
      "associationRuleId": "keidanren.charter-pdf-2022",
      "associationRuleTitle": "The Charter as a published document — 4-page PDF served by Keidanren. It carries NO extractable text layer, so every wording recorded here was read from the HTML page, not from this file",
      "associationRuleAssociation": "keidanren",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":code-of-conduct",
      "associationRuleUrl": "https://www.keidanren.or.jp/policy/cgcb/charter2022.pdf",
      "associationRuleUrlProvenance": ":official-keidanren-or-jp",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":ethics\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry67",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[20]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[20]",
      "associationRuleId": "keidanren.charter-en-5th-revision-superseded",
      "associationRuleTitle": "Keidanren's own ENGLISH Charter page still states 5th Revision: Nov. 8, 2017, and its principle 2 reads only fair and free competition, appropriate transactions, and responsible procurement, also maintain a sound relationship with political bodies and government agencies — the supply-chain sentence added by the 6th revision is absent. Reading only the English page yields the superseded obligation",
      "associationRuleAssociation": "keidanren",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":code-of-conduct",
      "associationRuleUrl": "https://www.keidanren.or.jp/en/policy/csr/charter2022.html",
      "associationRuleUrlProvenance": ":official-keidanren-or-jp-en-superseded",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":ethics\",\":competition\"]",
      "associationRuleLastRevisedDate": "2017-11-08"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry67",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[21]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[21]",
      "associationRuleId": "keidanren.tebiki-9th-2022-12-13",
      "associationRuleTitle": "Implementation Guidance on the Charter of Corporate Behavior, 9th edition, 13 December 2022 — chapter-by-chapter guidance running to the tenth chapter on top management",
      "associationRuleAssociation": "keidanren",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":implementation-guidance",
      "associationRuleUrl": "https://www.keidanren.or.jp/policy/cgcb/tebiki9.html",
      "associationRuleUrlProvenance": ":official-keidanren-or-jp",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":ethics\",\":governance\"]",
      "associationRuleLastRevisedDate": "2022-12-13"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry67",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[22]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[22]",
      "associationRuleId": "keidanren.tebiki-10th-ch2-2024-05-31",
      "associationRuleTitle": "Implementation Guidance 10th edition, chapter 2 extract, revised 31 May 2024 — 20-page PDF. Only chapter 2 was reissued at the 6th revision; the other chapters stand at the 9th edition",
      "associationRuleAssociation": "keidanren",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":implementation-guidance",
      "associationRuleUrl": "https://www.keidanren.or.jp/policy/cgcb/tebiki10bassui.pdf",
      "associationRuleUrlProvenance": ":official-keidanren-or-jp",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":ethics\",\":competition\"]",
      "associationRuleLastRevisedDate": "2024-05-31"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry67",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[23]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[23]",
      "associationRuleId": "keidanren.tebiki-2-1-competition-law",
      "associationRuleTitle": "Implementation Guidance 2-1 requires competition-law compliance to be driven through the whole corporate group at home and abroad, and turns the duty on trade associations themselves — they must maintain compliance in their own association activity and support their constituent firms in it",
      "associationRuleAssociation": "keidanren",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":implementation-guidance",
      "associationRuleUrl": "https://www.keidanren.or.jp/policy/cgcb/tebiki10bassui.pdf",
      "associationRuleUrlProvenance": ":official-keidanren-or-jp",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":competition\",\":ethics\"]",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry67",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[24]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[24]",
      "associationRuleId": "keidanren.charter-art2-revision-paper-2024-05-07",
      "associationRuleTitle": "The policy paper announcing the principle-2 revision and the chapter-2 guidance revision is dated 7 May 2024, while both instruments carry 31 May 2024 — recorded as the two dates the documents give, with no claim about which is the adoption",
      "associationRuleAssociation": "keidanren",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":implementation-guidance",
      "associationRuleUrl": "https://www.keidanren.or.jp/policy/2024/038.pdf",
      "associationRuleUrlProvenance": ":official-keidanren-or-jp",
      "associationRuleEstablishedDate": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":ethics\",\":competition\"]",
      "associationRuleLastRevisedDate": "2024-05-07"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry67",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[25]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-jpn-keidanren/data/datascript-tx.edn#item[25]",
      "associationRuleId": "keidanren.human-rights-handbook-2021",
      "associationRuleTitle": "Handbook for Business Management that Respects Human Rights, issued December 2021 alongside the revision of Implementation Guidance chapter 4 — 75-page PDF, which reproduces the Charter at its 5th revision",
      "associationRuleAssociation": "keidanren",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":implementation-guidance",
      "associationRuleUrl": "https://www.keidanren.or.jp/policy/cgcb/2021handbook.pdf",
      "associationRuleUrlProvenance": ":official-keidanren-or-jp",
      "associationRuleEstablishedDate": "2021-12",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":human-rights\",\":ethics\"]",
      "associationRuleLastRevisedDate": ""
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
              "name": "id",
              "ns": "association-rule"
            },
            "keidanren.founding-1946-08-16"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Keidanren gives its own founding date as 16 August 1946, in the overview table of its official profile page"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "keidanren"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "9411"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "JPN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "governance-program"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.keidanren.or.jp/profile/pro001.html"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-keidanren-or-jp"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1946-08-16"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "association-rule"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "name": "governance"
                }
              ]
            }
          ]
        ],
        "defaultNs": "association-rule"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "association-rule"
            },
            "keidanren.incorporation-permit-1961-06-29"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Permission to incorporate as a shadan hojin (incorporated association) was granted 29 June 1961 — the association existed for fifteen years before it held legal personality"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "keidanren"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "9411"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "JPN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "governance-program"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.keidanren.or.jp/profile/pro001.html"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-keidanren-or-jp"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1961-06-29"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "association-rule"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "name": "governance"
                }
              ]
            }
          ]
        ],
        "defaultNs": "association-rule"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "association-rule"
            },
            "keidanren.general-incorporated-association-2012-03-30"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Keidanren converted from shadan hojin to ippan shadan hojin (general incorporated association) on 30 March 2012, following Japan's public-interest corporation reform — its chronology page gives this at day precision"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "keidanren"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "9411"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "JPN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "governance-program"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.keidanren.or.jp/profile/enkaku.html"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-keidanren-or-jp"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2012-03-30"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "association-rule"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "name": "governance"
                }
              ]
            }
          ]
        ],
        "defaultNs": "association-rule"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "association-rule"
            },
            "keidanren.nikkeiren-merger-2002-official-year-only"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Keidanren's own chronology dates the Nikkeiren merger to 2002 with NO month — this entry exists so that the month on the entry below is visibly not Keidanren's claim"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "keidanren"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "9411"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "JPN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "governance-program"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.keidanren.or.jp/profile/enkaku.html"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-keidanren-or-jp"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2002"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "association-rule"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "name": "governance"
                }
              ]
            }
          ]
        ],
        "defaultNs": "association-rule"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "association-rule"
            },
            "keidanren.nikkeiren-merger-2002-05"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Keidanren and Nikkeiren merged in May 2002 to form today's Japan Business Federation, Nikkeiren being absorbed into Keidanren — month precision comes from en.wikipedia.org, not from Keidanren"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "keidanren"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "9411"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "JPN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "governance-program"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://en.wikipedia.org/wiki/Japan_Business_Federation"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-plus-wikipedia-corroborated"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2002-05"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "association-rule"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "name": "governance"
                }
              ]
            }
          ]
        ],
        "defaultNs": "association-rule"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "association-rule"
            },
            "keidanren.membership-composition-2026-04-01"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Membership as of 1 April 2026: 1,580 corporate members, 150 group members, 33 special members, 1,763 total — the three classes are the ones the Statutes arts. 6 and 7 define"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "keidanren"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "9411"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "JPN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "membership-rule"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.keidanren.or.jp/profile/pro001.html"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-keidanren-or-jp"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "association-rule"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "name": "membership"
                }
              ]
            }
          ]
        ],
        "defaultNs": "association-rule"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "association-rule"
            },
            "keidanren.teikan-2024-05-31"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Teikan (Articles of Association) as revised 31 May 2024 — 14-page PDF, 12 chapters, 61 articles, published by Keidanren itself"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "keidanren"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "9411"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "JPN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "constitutive-instrument"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.keidanren.or.jp/profile/teikan.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-keidanren-or-jp"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "association-rule"
            },
            "2024-05-31"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "association-rule"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "name": "governance"
                }
              ]
            }
          ]
        ],
        "defaultNs": "association-rule"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "association-rule"
            },
            "keidanren.teikan-art-3-purpose"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statutes art. 3 states the purpose: as a comprehensive economic organisation, to draw out the vitality of firms and of the individuals and localities that support them, and to contribute to autonomous development of the economy and improvement of national life"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "keidanren"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "9411"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "JPN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "constitutive-instrument"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.keidanren.or.jp/profile/teikan.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-keidanren-or-jp"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "association-rule"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "name": "governance"
                }
              ]
            }
          ]
        ],
        "defaultNs": "association-rule"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "association-rule"
            },
            "keidanren.teikan-art-4-4-norms-for-members"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statutes art. 4(4) lists, among the activities the association carries out, the drawing up of plans and norms that serve as guidelines for members — the standing power under which member-facing codes are issued"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "keidanren"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "9411"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "JPN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "constitutive-instrument"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.keidanren.or.jp/profile/teikan.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-keidanren-or-jp"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "association-rule"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "name": "governance"
                },
                {
                  "$edn": "kw",
                  "name": "ethics"
                }
              ]
            }
          ]
        ],
        "defaultNs": "association-rule"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "association-rule"
            },
            "keidanren.teikan-art-8-admission"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statutes art. 8: admission is by application under a procedure the Board sets, approved by the Chairman under Board rules; each member must register one representative with the Director-General on joining"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "keidanren"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "9411"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "JPN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "membership-rule"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.keidanren.or.jp/profile/teikan.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-keidanren-or-jp"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "association-rule"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "name": "membership"
                },
                {
                  "$edn": "kw",
                  "name": "governance"
                }
              ]
            }
          ]
        ],
        "defaultNs": "association-rule"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "association-rule"
            },
            "keidanren.teikan-art-11-expulsion"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statutes art. 11: a member may be expelled for breaching the Statutes or other rules, for damaging the association's honour or acting against its purpose, or for other just cause — by at least half of all members holding at least two thirds of the votes, after one week's notice and an opportunity to be heard at the General Meeting"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "keidanren"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "9411"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "JPN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "sanction"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.keidanren.or.jp/profile/teikan.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-keidanren-or-jp"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "association-rule"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "name": "enforcement"
                },
                {
                  "$edn": "kw",
                  "name": "membership"
                }
              ]
            }
          ]
        ],
        "defaultNs": "association-rule"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "association-rule"
            },
            "keidanren.teikan-art-12-loss-of-membership"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statutes art. 12: membership is lost, apart from expulsion and withdrawal, by failing the dues obligation for two years, by consent of all members, or on the member's bankruptcy or dissolution — dues already paid are not refunded"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "keidanren"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "9411"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "JPN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "membership-rule"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.keidanren.or.jp/profile/teikan.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-keidanren-or-jp"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "association-rule"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "name": "membership"
                },
                {
                  "$edn": "kw",
                  "name": "enforcement"
                }
              ]
            }
          ]
        ],
        "defaultNs": "association-rule"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "association-rule"
            },
            "keidanren.teikan-art-58-electronic-public-notice"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Statutes art. 58: public notices are given by electronic notice, falling back to the Official Gazette only where accident or unavoidable cause prevents it"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "keidanren"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "9411"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "JPN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "disclosure-rule"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.keidanren.or.jp/profile/teikan.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-keidanren-or-jp"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "association-rule"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "name": "disclosure"
                },
                {
                  "$edn": "kw",
                  "name": "governance"
                }
              ]
            }
          ]
        ],
        "defaultNs": "association-rule"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "association-rule"
            },
            "keidanren.profile-urges-charter-compliance"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Keidanren's profile page describes pressing member firms to observe the Charter of Corporate Behavior as part of establishing trust in business — the association's own account of the Charter as an obligation it puts on members"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "keidanren"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "9411"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "JPN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "governance-program"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.keidanren.or.jp/profile/pro001.html"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-keidanren-or-jp"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "association-rule"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "name": "ethics"
                },
                {
                  "$edn": "kw",
                  "name": "membership"
                }
              ]
            }
          ]
        ],
        "defaultNs": "association-rule"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "association-rule"
            },
            "keidanren.charter-established-1991-09-14"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Charter of Corporate Behavior was established 14 September 1991 — the date carried on the instrument itself"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "keidanren"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "9411"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "JPN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "code-of-conduct"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.keidanren.or.jp/policy/cgcb/charter.html"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-keidanren-or-jp"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1991-09-14"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "association-rule"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "name": "ethics"
                },
                {
                  "$edn": "kw",
                  "name": "governance"
                }
              ]
            }
          ]
        ],
        "defaultNs": "association-rule"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "association-rule"
            },
            "keidanren.charter-6th-revision-2024-05-31"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Charter of Corporate Behavior, 6th revision of 31 May 2024 — ten principles binding member firms to comply with law, international rules and their spirit; same date as the Statutes revision"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "keidanren"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "9411"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "JPN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "code-of-conduct"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.keidanren.or.jp/policy/cgcb/charter.html"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-keidanren-or-jp"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "association-rule"
            },
            "2024-05-31"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "association-rule"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "name": "ethics"
                },
                {
                  "$edn": "kw",
                  "name": "governance"
                }
              ]
            }
          ]
        ],
        "defaultNs": "association-rule"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "association-rule"
            },
            "keidanren.charter-principle-2-fair-business-practices"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Charter principle 2 (fair business practices): fair and free competition, appropriate transactions and responsible procurement; co-existence and co-prosperity across the whole supply chain under the Partnership Building Declaration; and sound relations with politics and government"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "keidanren"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "9411"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "JPN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "code-of-conduct"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.keidanren.or.jp/policy/cgcb/charter.html"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-keidanren-or-jp"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "association-rule"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "name": "ethics"
                },
                {
                  "$edn": "kw",
                  "name": "competition"
                }
              ]
            }
          ]
        ],
        "defaultNs": "association-rule"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "association-rule"
            },
            "keidanren.charter-principle-10-top-management"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Charter principle 10 puts implementation on top management personally: build effective governance, carry the Charter through the company and its group, press supply-chain behaviour in line with it, and on a breach that loses public trust take the lead in resolution, cause investigation and prevention"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "keidanren"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "9411"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "JPN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "code-of-conduct"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.keidanren.or.jp/policy/cgcb/charter.html"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-keidanren-or-jp"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "association-rule"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "name": "ethics"
                },
                {
                  "$edn": "kw",
                  "name": "governance"
                },
                {
                  "$edn": "kw",
                  "name": "enforcement"
                }
              ]
            }
          ]
        ],
        "defaultNs": "association-rule"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "association-rule"
            },
            "keidanren.charter-preamble-2022-12"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The preamble carried above the Charter is dated December 2022 and argues for sustainable capitalism — it is one revision behind the articles it introduces, which carry May 2024"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "keidanren"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "9411"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "JPN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "code-of-conduct"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.keidanren.or.jp/policy/cgcb/charter.html"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-keidanren-or-jp"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "association-rule"
            },
            "2022-12"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "association-rule"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "name": "ethics"
                }
              ]
            }
          ]
        ],
        "defaultNs": "association-rule"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "association-rule"
            },
            "keidanren.charter-pdf-2022"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Charter as a published document — 4-page PDF served by Keidanren. It carries NO extractable text layer, so every wording recorded here was read from the HTML page, not from this file"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "keidanren"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "9411"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "JPN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "code-of-conduct"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.keidanren.or.jp/policy/cgcb/charter2022.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-keidanren-or-jp"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "association-rule"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "name": "ethics"
                }
              ]
            }
          ]
        ],
        "defaultNs": "association-rule"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "association-rule"
            },
            "keidanren.charter-en-5th-revision-superseded"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Keidanren's own ENGLISH Charter page still states 5th Revision: Nov. 8, 2017, and its principle 2 reads only fair and free competition, appropriate transactions, and responsible procurement, also maintain a sound relationship with political bodies and government agencies — the supply-chain sentence added by the 6th revision is absent. Reading only the English page yields the superseded obligation"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "keidanren"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "9411"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "JPN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "code-of-conduct"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.keidanren.or.jp/en/policy/csr/charter2022.html"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-keidanren-or-jp-en-superseded"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "association-rule"
            },
            "2017-11-08"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "association-rule"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "name": "ethics"
                },
                {
                  "$edn": "kw",
                  "name": "competition"
                }
              ]
            }
          ]
        ],
        "defaultNs": "association-rule"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "association-rule"
            },
            "keidanren.tebiki-9th-2022-12-13"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Implementation Guidance on the Charter of Corporate Behavior, 9th edition, 13 December 2022 — chapter-by-chapter guidance running to the tenth chapter on top management"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "keidanren"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "9411"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "JPN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "implementation-guidance"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.keidanren.or.jp/policy/cgcb/tebiki9.html"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-keidanren-or-jp"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "association-rule"
            },
            "2022-12-13"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "association-rule"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "name": "ethics"
                },
                {
                  "$edn": "kw",
                  "name": "governance"
                }
              ]
            }
          ]
        ],
        "defaultNs": "association-rule"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "association-rule"
            },
            "keidanren.tebiki-10th-ch2-2024-05-31"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Implementation Guidance 10th edition, chapter 2 extract, revised 31 May 2024 — 20-page PDF. Only chapter 2 was reissued at the 6th revision; the other chapters stand at the 9th edition"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "keidanren"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "9411"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "JPN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "implementation-guidance"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.keidanren.or.jp/policy/cgcb/tebiki10bassui.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-keidanren-or-jp"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "association-rule"
            },
            "2024-05-31"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "association-rule"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "name": "ethics"
                },
                {
                  "$edn": "kw",
                  "name": "competition"
                }
              ]
            }
          ]
        ],
        "defaultNs": "association-rule"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "association-rule"
            },
            "keidanren.tebiki-2-1-competition-law"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Implementation Guidance 2-1 requires competition-law compliance to be driven through the whole corporate group at home and abroad, and turns the duty on trade associations themselves — they must maintain compliance in their own association activity and support their constituent firms in it"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "keidanren"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "9411"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "JPN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "implementation-guidance"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.keidanren.or.jp/policy/cgcb/tebiki10bassui.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-keidanren-or-jp"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "association-rule"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "name": "competition"
                },
                {
                  "$edn": "kw",
                  "name": "ethics"
                }
              ]
            }
          ]
        ],
        "defaultNs": "association-rule"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "association-rule"
            },
            "keidanren.charter-art2-revision-paper-2024-05-07"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The policy paper announcing the principle-2 revision and the chapter-2 guidance revision is dated 7 May 2024, while both instruments carry 31 May 2024 — recorded as the two dates the documents give, with no claim about which is the adoption"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "keidanren"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "9411"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "JPN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "implementation-guidance"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.keidanren.or.jp/policy/2024/038.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-keidanren-or-jp"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "association-rule"
            },
            "2024-05-07"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "association-rule"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "name": "ethics"
                },
                {
                  "$edn": "kw",
                  "name": "competition"
                }
              ]
            }
          ]
        ],
        "defaultNs": "association-rule"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "association-rule"
            },
            "keidanren.human-rights-handbook-2021"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Handbook for Business Management that Respects Human Rights, issued December 2021 alongside the revision of Implementation Guidance chapter 4 — 75-page PDF, which reproduces the Charter at its 5th revision"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "keidanren"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "9411"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "association-rule"
            },
            "JPN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "implementation-guidance"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.keidanren.or.jp/policy/cgcb/2021handbook.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-keidanren-or-jp"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2021-12"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-06"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "association-rule"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "name": "human-rights"
                },
                {
                  "$edn": "kw",
                  "name": "ethics"
                }
              ]
            }
          ]
        ],
        "defaultNs": "association-rule"
      }
    ]
  }
] as const;
