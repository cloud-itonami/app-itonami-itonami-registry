// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn",
  "sourceSha256": "ef07d28d428419b2d7852a55b9a02be25d949199b862dfbd441af9ef550dca60",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "DataDatascriptTxEntry41"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":association-rule/association",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "association",
    "osdkProperty": "associationRuleAssociation",
    "occurrences": 15
  },
  {
    "ednKey": ":association-rule/country",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "country",
    "osdkProperty": "associationRuleCountry",
    "occurrences": 15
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
    "occurrences": 15
  },
  {
    "ednKey": ":association-rule/isic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "isic",
    "osdkProperty": "associationRuleIsic",
    "occurrences": 15
  },
  {
    "ednKey": ":association-rule/kind",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "kind",
    "osdkProperty": "associationRuleKind",
    "occurrences": 15
  },
  {
    "ednKey": ":association-rule/last-revised-date",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "last-revised-date",
    "osdkProperty": "associationRuleLastRevisedDate",
    "occurrences": 3
  },
  {
    "ednKey": ":association-rule/retrieved-at",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "retrieved-at",
    "osdkProperty": "associationRuleRetrievedAt",
    "occurrences": 15
  },
  {
    "ednKey": ":association-rule/title",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "title",
    "osdkProperty": "associationRuleTitle",
    "occurrences": 15
  },
  {
    "ednKey": ":association-rule/topic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "topic",
    "osdkProperty": "associationRuleTopic",
    "occurrences": 15
  },
  {
    "ednKey": ":association-rule/url",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url",
    "osdkProperty": "associationRuleUrl",
    "occurrences": 15
  },
  {
    "ednKey": ":association-rule/url-provenance",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url-provenance",
    "osdkProperty": "associationRuleUrlProvenance",
    "occurrences": 15
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "DataDatascriptTxEntry41",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn#item[0]",
      "associationRuleId": "recaj.articles-of-incorporation",
      "associationRuleTitle": "定款 (Articles of Incorporation)",
      "associationRuleAssociation": "recaj",
      "associationRuleIsic": "6810",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":self-regulatory-code",
      "associationRuleUrl": "http://www.fdk.or.jp/f_outline/pdf/teikan.pdf",
      "associationRuleUrlProvenance": ":official-association-site",
      "associationRuleRetrievedAt": "2026-07-15",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleLastRevisedDate": "",
      "associationRuleEstablishedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry41",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn#item[1]",
      "associationRuleId": "recaj.voluntary-action-plan-fair-transactions",
      "associationRuleTitle": "適正取引の推進に向けた自主行動計画 (Voluntary Action Plan for Promoting Fair Transactions)",
      "associationRuleAssociation": "recaj",
      "associationRuleIsic": "6810",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":self-regulatory-code",
      "associationRuleUrl": "https://fdk.or.jp/k_etc/plan.html",
      "associationRuleUrlProvenance": ":official-association-site",
      "associationRuleRetrievedAt": "2026-07-15",
      "associationRuleTopic": "[\":fair-transaction\",\":consumer-protection\"]",
      "associationRuleLastRevisedDate": "2024-06-28",
      "associationRuleEstablishedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry41",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn#item[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn#item[2]",
      "associationRuleId": "recaj.after-service-standard-mid-high-rise",
      "associationRuleTitle": "中高層住宅アフターサービス規準 (After-Service Standard for Mid- and High-Rise Housing)",
      "associationRuleAssociation": "recaj",
      "associationRuleIsic": "6810",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":self-regulatory-code",
      "associationRuleUrl": "https://www.fdk.or.jp/k_afterservice/index.html",
      "associationRuleUrlProvenance": ":official-association-site",
      "associationRuleRetrievedAt": "2026-09-09",
      "associationRuleTopic": "[\":after-service\",\":consumer-protection\"]",
      "associationRuleLastRevisedDate": "2000-04-21",
      "associationRuleEstablishedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry41",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn#item[3]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn#item[3]",
      "associationRuleId": "recaj.after-service-standard-detached-house",
      "associationRuleTitle": "戸建住宅アフターサービス規準 (After-Service Standard for Detached Housing)",
      "associationRuleAssociation": "recaj",
      "associationRuleIsic": "6810",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":self-regulatory-code",
      "associationRuleUrl": "https://www.fdk.or.jp/k_afterservice/token.html",
      "associationRuleUrlProvenance": ":official-association-site",
      "associationRuleRetrievedAt": "2026-09-09",
      "associationRuleTopic": "[\":after-service\",\":consumer-protection\"]",
      "associationRuleLastRevisedDate": "2000-07-14",
      "associationRuleEstablishedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry41",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn#item[4]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn#item[4]",
      "associationRuleId": "recaj.after-service-standard-residential-land",
      "associationRuleTitle": "宅地アフターサービス規準 (After-Service Standard for Residential Land)",
      "associationRuleAssociation": "recaj",
      "associationRuleIsic": "6810",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":self-regulatory-code",
      "associationRuleUrl": "https://www.fdk.or.jp/k_afterservice/takuti.html",
      "associationRuleUrlProvenance": ":official-association-site",
      "associationRuleRetrievedAt": "2026-09-09",
      "associationRuleTopic": "[\":after-service\",\":consumer-protection\"]",
      "associationRuleLastRevisedDate": "",
      "associationRuleEstablishedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry41",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn#item[5]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn#item[5]",
      "associationRuleId": "recaj.condominium-trust-restoration-agreement",
      "associationRuleTitle": "マンションの信頼性を回復するための取り組みに関する申し合わせ (Agreement on Measures to Restore Confidence in Condominiums)",
      "associationRuleAssociation": "recaj",
      "associationRuleIsic": "6810",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":self-regulatory-code",
      "associationRuleUrl": "https://www.fdk.or.jp/k_etc/pdf/18mansion.pdf",
      "associationRuleUrlProvenance": ":official-association-site",
      "associationRuleRetrievedAt": "2026-09-09",
      "associationRuleTopic": "[\":building-safety\",\":consumer-protection\"]",
      "associationRuleLastRevisedDate": "",
      "associationRuleEstablishedDate": "2006-03-02"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry41",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn#item[6]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn#item[6]",
      "associationRuleId": "recaj.foundation-pile-construction-measures",
      "associationRuleTitle": "基礎ぐい工事問題に関する対策委員会の中間とりまとめ報告書を踏まえた当協会の取り組みについて (Association Measures Following the Interim Report on the Foundation Pile Construction Problem)",
      "associationRuleAssociation": "recaj",
      "associationRuleIsic": "6810",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.fdk.or.jp/news/pdf/houdoupress_20160121.pdf",
      "associationRuleUrlProvenance": ":official-association-site",
      "associationRuleRetrievedAt": "2026-09-09",
      "associationRuleTopic": "[\":building-safety\",\":consumer-protection\"]",
      "associationRuleLastRevisedDate": "",
      "associationRuleEstablishedDate": "2016-01-21"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry41",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn#item[7]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn#item[7]",
      "associationRuleId": "recaj.barrier-free-information-agreement",
      "associationRuleTitle": "共同住宅のバリアフリーに関する情報提供の取組に関する申合せ (Agreement on Providing Barrier-Free Information for Multi-Unit Housing)",
      "associationRuleAssociation": "recaj",
      "associationRuleIsic": "6810",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":self-regulatory-code",
      "associationRuleUrl": "https://www.fdk.or.jp/k_etc/pdf/barrierfree_1807.pdf",
      "associationRuleUrlProvenance": ":official-association-site",
      "associationRuleRetrievedAt": "2026-09-09",
      "associationRuleTopic": "[\":accessibility\",\":consumer-protection\"]",
      "associationRuleLastRevisedDate": "",
      "associationRuleEstablishedDate": "2018-07-11"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry41",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn#item[8]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn#item[8]",
      "associationRuleId": "recaj.speculative-short-term-resale-measures",
      "associationRuleTitle": "分譲マンションの投機的短期転売問題にかかる取組みについて (Measures on Speculative Short-Term Resale of Condominium Units)",
      "associationRuleAssociation": "recaj",
      "associationRuleIsic": "6810",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":self-regulatory-code",
      "associationRuleUrl": "https://www.fdk.or.jp/k_etc/pdf/tankitenbai_2511.pdf",
      "associationRuleUrlProvenance": ":official-association-site",
      "associationRuleRetrievedAt": "2026-09-09",
      "associationRuleTopic": "[\":fair-transaction\",\":consumer-protection\"]",
      "associationRuleLastRevisedDate": "",
      "associationRuleEstablishedDate": "2025-11-25"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry41",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn#item[9]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn#item[9]",
      "associationRuleId": "recaj.business-continuity-plan-guideline-office",
      "associationRuleTitle": "不動産協会事業継続計画ガイドライン～オフィスビル賃貸事業編～ (RECAJ Business Continuity Plan Guideline: Office Building Leasing Edition)",
      "associationRuleAssociation": "recaj",
      "associationRuleIsic": "6810",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":practice-guidance",
      "associationRuleUrl": "https://www.fdk.or.jp/k_etc/guideline.html",
      "associationRuleUrlProvenance": ":official-association-site",
      "associationRuleRetrievedAt": "2026-09-09",
      "associationRuleTopic": "[\":business-continuity\",\":disaster-preparedness\"]",
      "associationRuleLastRevisedDate": "",
      "associationRuleEstablishedDate": "2007-11-16"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry41",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn#item[10]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn#item[10]",
      "associationRuleId": "recaj.long-term-repair-plan-preparation-guideline",
      "associationRuleTitle": "長期修繕計画の作成指針 (Guideline for Preparing a Long-Term Repair Plan)",
      "associationRuleAssociation": "recaj",
      "associationRuleIsic": "6810",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":practice-guidance",
      "associationRuleUrl": "https://www.fdk.or.jp/k_plan/tyouki.html",
      "associationRuleUrlProvenance": ":official-association-site",
      "associationRuleRetrievedAt": "2026-09-09",
      "associationRuleTopic": "[\":building-maintenance\",\":consumer-protection\"]",
      "associationRuleLastRevisedDate": "",
      "associationRuleEstablishedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry41",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn#item[11]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn#item[11]",
      "associationRuleId": "recaj.repair-reserve-fund-policy",
      "associationRuleTitle": "長期修繕計画及び適正な修繕積立金のあり方 (Policy on Long-Term Repair Plans and Appropriate Repair Reserve Funds)",
      "associationRuleAssociation": "recaj",
      "associationRuleIsic": "6810",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":self-regulatory-code",
      "associationRuleUrl": "https://www.fdk.or.jp/k_plan/tsumitate.html",
      "associationRuleUrlProvenance": ":official-association-site",
      "associationRuleRetrievedAt": "2026-09-09",
      "associationRuleTopic": "[\":building-maintenance\",\":consumer-protection\"]",
      "associationRuleLastRevisedDate": "",
      "associationRuleEstablishedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry41",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn#item[12]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn#item[12]",
      "associationRuleId": "recaj.bim-apartment-brochure-drawing-handbook",
      "associationRuleTitle": "不動産協会標準_集合住宅パンフレット図面作成の手引 (RECAJ Standard: Handbook for Preparing Multi-Unit Housing Brochure Drawings)",
      "associationRuleAssociation": "recaj",
      "associationRuleIsic": "6810",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":practice-guidance",
      "associationRuleUrl": "https://www.fdk.or.jp/k_bim/pdf/bim_tebiki.pdf",
      "associationRuleUrlProvenance": ":official-association-site",
      "associationRuleRetrievedAt": "2026-09-09",
      "associationRuleTopic": "[\":digital-standard\"]",
      "associationRuleLastRevisedDate": "",
      "associationRuleEstablishedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry41",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn#item[13]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn#item[13]",
      "associationRuleId": "recaj.real-estate-industry-environment-action-plan",
      "associationRuleTitle": "不動産業環境実行計画～サステナブルなまちづくりに向けて～ (Real Estate Industry Environmental Action Plan: Toward Sustainable Town Development)",
      "associationRuleAssociation": "recaj",
      "associationRuleIsic": "6810",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.fdk.or.jp/k_environment/plan_sustainable.html",
      "associationRuleUrlProvenance": ":official-association-site",
      "associationRuleRetrievedAt": "2026-09-09",
      "associationRuleTopic": "[\":environment\"]",
      "associationRuleLastRevisedDate": "",
      "associationRuleEstablishedDate": "2013-03-21"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry41",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn#item[14]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/6810-jpn-recaj/data/datascript-tx.edn#item[14]",
      "associationRuleId": "recaj.personal-information-handling-policy",
      "associationRuleTitle": "個人情報の取扱いについて (Policy on the Handling of Personal Information)",
      "associationRuleAssociation": "recaj",
      "associationRuleIsic": "6810",
      "associationRuleCountry": "JPN",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.fdk.or.jp/kojin/handling.html",
      "associationRuleUrlProvenance": ":official-association-site",
      "associationRuleRetrievedAt": "2026-09-09",
      "associationRuleTopic": "[\":privacy\",\":governance\"]",
      "associationRuleLastRevisedDate": "",
      "associationRuleEstablishedDate": "2005-04-01"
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
            "recaj.articles-of-incorporation"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "定款 (Articles of Incorporation)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "recaj"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "6810"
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
              "name": "self-regulatory-code"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "http://www.fdk.or.jp/f_outline/pdf/teikan.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-association-site"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-07-15"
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
            "recaj.voluntary-action-plan-fair-transactions"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "適正取引の推進に向けた自主行動計画 (Voluntary Action Plan for Promoting Fair Transactions)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "recaj"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "6810"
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
              "name": "self-regulatory-code"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://fdk.or.jp/k_etc/plan.html"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-association-site"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "association-rule"
            },
            "2024-06-28"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-07-15"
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
                  "name": "fair-transaction"
                },
                {
                  "$edn": "kw",
                  "name": "consumer-protection"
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
            "recaj.after-service-standard-mid-high-rise"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "中高層住宅アフターサービス規準 (After-Service Standard for Mid- and High-Rise Housing)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "recaj"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "6810"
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
              "name": "self-regulatory-code"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.fdk.or.jp/k_afterservice/index.html"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-association-site"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "association-rule"
            },
            "2000-04-21"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-09"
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
                  "name": "after-service"
                },
                {
                  "$edn": "kw",
                  "name": "consumer-protection"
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
            "recaj.after-service-standard-detached-house"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "戸建住宅アフターサービス規準 (After-Service Standard for Detached Housing)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "recaj"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "6810"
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
              "name": "self-regulatory-code"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.fdk.or.jp/k_afterservice/token.html"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-association-site"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "association-rule"
            },
            "2000-07-14"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-09"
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
                  "name": "after-service"
                },
                {
                  "$edn": "kw",
                  "name": "consumer-protection"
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
            "recaj.after-service-standard-residential-land"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "宅地アフターサービス規準 (After-Service Standard for Residential Land)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "recaj"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "6810"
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
              "name": "self-regulatory-code"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.fdk.or.jp/k_afterservice/takuti.html"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-association-site"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-09"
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
                  "name": "after-service"
                },
                {
                  "$edn": "kw",
                  "name": "consumer-protection"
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
            "recaj.condominium-trust-restoration-agreement"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "マンションの信頼性を回復するための取り組みに関する申し合わせ (Agreement on Measures to Restore Confidence in Condominiums)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "recaj"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "6810"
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
              "name": "self-regulatory-code"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.fdk.or.jp/k_etc/pdf/18mansion.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-association-site"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2006-03-02"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-09"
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
                  "name": "building-safety"
                },
                {
                  "$edn": "kw",
                  "name": "consumer-protection"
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
            "recaj.foundation-pile-construction-measures"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "基礎ぐい工事問題に関する対策委員会の中間とりまとめ報告書を踏まえた当協会の取り組みについて (Association Measures Following the Interim Report on the Foundation Pile Construction Problem)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "recaj"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "6810"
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
            "https://www.fdk.or.jp/news/pdf/houdoupress_20160121.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-association-site"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2016-01-21"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-09"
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
                  "name": "building-safety"
                },
                {
                  "$edn": "kw",
                  "name": "consumer-protection"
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
            "recaj.barrier-free-information-agreement"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "共同住宅のバリアフリーに関する情報提供の取組に関する申合せ (Agreement on Providing Barrier-Free Information for Multi-Unit Housing)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "recaj"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "6810"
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
              "name": "self-regulatory-code"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.fdk.or.jp/k_etc/pdf/barrierfree_1807.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-association-site"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2018-07-11"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-09"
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
                  "name": "accessibility"
                },
                {
                  "$edn": "kw",
                  "name": "consumer-protection"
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
            "recaj.speculative-short-term-resale-measures"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "分譲マンションの投機的短期転売問題にかかる取組みについて (Measures on Speculative Short-Term Resale of Condominium Units)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "recaj"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "6810"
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
              "name": "self-regulatory-code"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.fdk.or.jp/k_etc/pdf/tankitenbai_2511.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-association-site"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2025-11-25"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-09"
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
                  "name": "fair-transaction"
                },
                {
                  "$edn": "kw",
                  "name": "consumer-protection"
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
            "recaj.business-continuity-plan-guideline-office"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "不動産協会事業継続計画ガイドライン～オフィスビル賃貸事業編～ (RECAJ Business Continuity Plan Guideline: Office Building Leasing Edition)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "recaj"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "6810"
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
              "name": "practice-guidance"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.fdk.or.jp/k_etc/guideline.html"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-association-site"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2007-11-16"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-09"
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
                  "name": "business-continuity"
                },
                {
                  "$edn": "kw",
                  "name": "disaster-preparedness"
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
            "recaj.long-term-repair-plan-preparation-guideline"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "長期修繕計画の作成指針 (Guideline for Preparing a Long-Term Repair Plan)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "recaj"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "6810"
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
              "name": "practice-guidance"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.fdk.or.jp/k_plan/tyouki.html"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-association-site"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-09"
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
                  "name": "building-maintenance"
                },
                {
                  "$edn": "kw",
                  "name": "consumer-protection"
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
            "recaj.repair-reserve-fund-policy"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "長期修繕計画及び適正な修繕積立金のあり方 (Policy on Long-Term Repair Plans and Appropriate Repair Reserve Funds)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "recaj"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "6810"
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
              "name": "self-regulatory-code"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.fdk.or.jp/k_plan/tsumitate.html"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-association-site"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-09"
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
                  "name": "building-maintenance"
                },
                {
                  "$edn": "kw",
                  "name": "consumer-protection"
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
            "recaj.bim-apartment-brochure-drawing-handbook"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "不動産協会標準_集合住宅パンフレット図面作成の手引 (RECAJ Standard: Handbook for Preparing Multi-Unit Housing Brochure Drawings)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "recaj"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "6810"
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
              "name": "practice-guidance"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.fdk.or.jp/k_bim/pdf/bim_tebiki.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-association-site"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-09"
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
                  "name": "digital-standard"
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
            "recaj.real-estate-industry-environment-action-plan"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "不動産業環境実行計画～サステナブルなまちづくりに向けて～ (Real Estate Industry Environmental Action Plan: Toward Sustainable Town Development)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "recaj"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "6810"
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
            "https://www.fdk.or.jp/k_environment/plan_sustainable.html"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-association-site"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2013-03-21"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-09"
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
                  "name": "environment"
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
            "recaj.personal-information-handling-policy"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "個人情報の取扱いについて (Policy on the Handling of Personal Information)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "recaj"
          ],
          [
            {
              "$edn": "kw",
              "name": "isic",
              "ns": "association-rule"
            },
            "6810"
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
            "https://www.fdk.or.jp/kojin/handling.html"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-association-site"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2005-04-01"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-09"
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
                  "name": "privacy"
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
      }
    ]
  }
] as const;
