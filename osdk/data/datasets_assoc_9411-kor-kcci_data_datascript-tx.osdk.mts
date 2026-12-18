// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-kor-kcci/data/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-kor-kcci/data/datascript-tx.edn",
  "sourceSha256": "382b2b55043b72027d1ffe51d979dd2ca30d94c61526fdab4438dd38e6e2358d",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "DataDatascriptTxEntry69"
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
    "occurrences": 15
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
    "objectApiName": "DataDatascriptTxEntry69",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn#item[0]",
      "associationRuleId": "kcci.predecessor-seoul-chamber-1884",
      "associationRuleTitle": "KCCI's earliest predecessor, the Hanseong Chamber of Commerce (한성상업회의소), was established in 1884 -- the year KCCI's own chronology dates its institutional history from",
      "associationRuleAssociation": "kcci",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "KOR",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.korcham.net/nCham/Service/Kcci/appl/History.asp",
      "associationRuleUrlProvenance": ":official-korcham-net",
      "associationRuleEstablishedDate": "1884",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry69",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn#item[1]",
      "associationRuleId": "kcci.commercial-conference-regulations-1895",
      "associationRuleTitle": "The Commercial Conference Regulations (상무회의소규례) were enacted on 10 November 1895, the first legal framework for Korean chambers of commerce",
      "associationRuleAssociation": "kcci",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "KOR",
      "associationRuleKind": ":statute",
      "associationRuleUrl": "https://www.korcham.net/nCham/Service/Kcci/appl/History.asp",
      "associationRuleUrlProvenance": ":official-korcham-net",
      "associationRuleEstablishedDate": "1895-11-10",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\",\":statute\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry69",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn#item[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn#item[2]",
      "associationRuleId": "kcci.joseon-chamber-founded-1946",
      "associationRuleTitle": "The Joseon Chamber of Commerce and Industry (조선상공회의소) was founded on 19 May 1946",
      "associationRuleAssociation": "kcci",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "KOR",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.korcham.net/nCham/Service/Kcci/appl/History.asp",
      "associationRuleUrlProvenance": ":official-korcham-net",
      "associationRuleEstablishedDate": "1946-05-19",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry69",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn#item[3]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn#item[3]",
      "associationRuleId": "kcci.gyeongseong-chamber-founded-1946",
      "associationRuleTitle": "The Gyeongseong Chamber of Commerce and Industry (경성상공회의소) was founded on 26 September 1946",
      "associationRuleAssociation": "kcci",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "KOR",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.korcham.net/nCham/Service/Kcci/appl/History.asp",
      "associationRuleUrlProvenance": ":official-korcham-net",
      "associationRuleEstablishedDate": "1946-09-26",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry69",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn#item[4]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn#item[4]",
      "associationRuleId": "kcci.renamed-kcci-1948",
      "associationRuleTitle": "On 23 July 1948 the bodies were renamed the Korea Chamber of Commerce and Industry (대한상공회의소) and the Seoul Chamber of Commerce and Industry (서울상공회의소), the names in use today",
      "associationRuleAssociation": "kcci",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "KOR",
      "associationRuleKind": ":constitutive-instrument",
      "associationRuleUrl": "https://www.korcham.net/nCham/Service/Kcci/appl/History.asp",
      "associationRuleUrlProvenance": ":official-korcham-net",
      "associationRuleEstablishedDate": "1948-07-23",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry69",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn#item[5]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn#item[5]",
      "associationRuleId": "kcci.statutory-body-1952",
      "associationRuleTitle": "The Chambers of Commerce and Industry Act (상공회의소법) was enacted on 20 December 1952, making KCCI an official statutory body",
      "associationRuleAssociation": "kcci",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "KOR",
      "associationRuleKind": ":statute",
      "associationRuleUrl": "https://www.korcham.net/nCham/Service/Kcci/appl/History.asp",
      "associationRuleUrlProvenance": ":official-korcham-net",
      "associationRuleEstablishedDate": "1952-12-20",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\",\":statute\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry69",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn#item[6]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn#item[6]",
      "associationRuleId": "kcci.commerce-industry-day-1974",
      "associationRuleTitle": "The first Commerce and Industry Day (제1회 상공의 날) was held on 20 March 1974",
      "associationRuleAssociation": "kcci",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "KOR",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.korcham.net/nCham/Service/Kcci/appl/History.asp",
      "associationRuleUrlProvenance": ":official-korcham-net",
      "associationRuleEstablishedDate": "1974-03-20",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry69",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn#item[7]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn#item[7]",
      "associationRuleId": "kcci.centenary-1984",
      "associationRuleTitle": "KCCI marked the centenary of the Korean chamber-of-commerce system (상공회의소 창립 100주년) on 31 October 1984",
      "associationRuleAssociation": "kcci",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "KOR",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.korcham.net/nCham/Service/Kcci/appl/History.asp",
      "associationRuleUrlProvenance": ":official-korcham-net",
      "associationRuleEstablishedDate": "1984-10-31",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry69",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn#item[8]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn#item[8]",
      "associationRuleId": "kcci.ean-barcode-1988",
      "associationRuleTitle": "KCCI joined EAN and began issuing Korea's distribution standard codes (EAN 가입 및 유통표준코드 보급) on 5 July 1988",
      "associationRuleAssociation": "kcci",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "KOR",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.korcham.net/nCham/Service/Kcci/appl/History.asp",
      "associationRuleUrlProvenance": ":official-korcham-net",
      "associationRuleEstablishedDate": "1988-07-05",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry69",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn#item[9]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn#item[9]",
      "associationRuleId": "kcci.vocational-training-1994",
      "associationRuleTitle": "KCCI took over eight vocational training institutes and began its vocational training programme (8개 직업훈련원 인수 및 직업훈련사업) on 1 April 1994",
      "associationRuleAssociation": "kcci",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "KOR",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.korcham.net/nCham/Service/Kcci/appl/History.asp",
      "associationRuleUrlProvenance": ":official-korcham-net",
      "associationRuleEstablishedDate": "1994-04-01",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry69",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn#item[10]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn#item[10]",
      "associationRuleId": "kcci.wcc-seoul-2001",
      "associationRuleTitle": "KCCI hosted the 2nd World Chambers Congress (제2차 세계 상공회의소총회) in Seoul on 7 June 2001",
      "associationRuleAssociation": "kcci",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "KOR",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.korcham.net/nCham/Service/Kcci/appl/History.asp",
      "associationRuleUrlProvenance": ":official-korcham-net",
      "associationRuleEstablishedDate": "2001-06-07",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry69",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn#item[11]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn#item[11]",
      "associationRuleId": "kcci.sustainability-institute-2005",
      "associationRuleTitle": "KCCI established the Korea Business Council for Sustainable Development (지속가능경영원) on 16 February 2005",
      "associationRuleAssociation": "kcci",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "KOR",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.korcham.net/nCham/Service/Kcci/appl/History.asp",
      "associationRuleUrlProvenance": ":official-korcham-net",
      "associationRuleEstablishedDate": "2005-02-16",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry69",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn#item[12]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn#item[12]",
      "associationRuleId": "kcci.sgi-2018",
      "associationRuleTitle": "KCCI established the Sustainable Growth Initiative (SGI) on 10 May 2018",
      "associationRuleAssociation": "kcci",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "KOR",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.korcham.net/nCham/Service/Kcci/appl/History.asp",
      "associationRuleUrlProvenance": ":official-korcham-net",
      "associationRuleEstablishedDate": "2018-05-10",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry69",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn#item[13]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn#item[13]",
      "associationRuleId": "kcci.chambers-act-in-force-2026",
      "associationRuleTitle": "The Chambers of Commerce and Industry Act (상공회의소법) in force is Act No. 21152, promulgated 2 December 2025 and effective 3 March 2026, administered by the Ministry of Trade and Industry -- KCCI's standing statutory basis",
      "associationRuleAssociation": "kcci",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "KOR",
      "associationRuleKind": ":statute",
      "associationRuleUrl": "https://www.law.go.kr/법령/상공회의소법",
      "associationRuleUrlProvenance": ":official-law-go-kr",
      "associationRuleEstablishedDate": "2026-03-03",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\",\":statute\"]"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry69",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn#item[14]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-kor-kcci/data/datascript-tx.edn#item[14]",
      "associationRuleId": "kcci.chambers-act-enforcement-decree-2025",
      "associationRuleTitle": "The Enforcement Decree of the Chambers of Commerce and Industry Act (상공회의소법 시행령) in force is Presidential Decree No. 35803, promulgated and effective 1 October 2025",
      "associationRuleAssociation": "kcci",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "KOR",
      "associationRuleKind": ":statute",
      "associationRuleUrl": "https://www.law.go.kr/법령/상공회의소법시행령",
      "associationRuleUrlProvenance": ":official-law-go-kr",
      "associationRuleEstablishedDate": "2025-10-01",
      "associationRuleRetrievedAt": "2026-09-10",
      "associationRuleTopic": "[\":governance\",\":statute\"]"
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
            "kcci.predecessor-seoul-chamber-1884"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "KCCI's earliest predecessor, the Hanseong Chamber of Commerce (한성상업회의소), was established in 1884 -- the year KCCI's own chronology dates its institutional history from"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "kcci"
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
            "KOR"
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
            "https://www.korcham.net/nCham/Service/Kcci/appl/History.asp"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-korcham-net"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1884"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-10"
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
            "kcci.commercial-conference-regulations-1895"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Commercial Conference Regulations (상무회의소규례) were enacted on 10 November 1895, the first legal framework for Korean chambers of commerce"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "kcci"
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
            "KOR"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "statute"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.korcham.net/nCham/Service/Kcci/appl/History.asp"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-korcham-net"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1895-11-10"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-10"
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
                  "name": "statute"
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
            "kcci.joseon-chamber-founded-1946"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Joseon Chamber of Commerce and Industry (조선상공회의소) was founded on 19 May 1946"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "kcci"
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
            "KOR"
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
            "https://www.korcham.net/nCham/Service/Kcci/appl/History.asp"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-korcham-net"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1946-05-19"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-10"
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
            "kcci.gyeongseong-chamber-founded-1946"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Gyeongseong Chamber of Commerce and Industry (경성상공회의소) was founded on 26 September 1946"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "kcci"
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
            "KOR"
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
            "https://www.korcham.net/nCham/Service/Kcci/appl/History.asp"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-korcham-net"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1946-09-26"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-10"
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
            "kcci.renamed-kcci-1948"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "On 23 July 1948 the bodies were renamed the Korea Chamber of Commerce and Industry (대한상공회의소) and the Seoul Chamber of Commerce and Industry (서울상공회의소), the names in use today"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "kcci"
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
            "KOR"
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
            "https://www.korcham.net/nCham/Service/Kcci/appl/History.asp"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-korcham-net"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1948-07-23"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-10"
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
            "kcci.statutory-body-1952"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Chambers of Commerce and Industry Act (상공회의소법) was enacted on 20 December 1952, making KCCI an official statutory body"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "kcci"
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
            "KOR"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "statute"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.korcham.net/nCham/Service/Kcci/appl/History.asp"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-korcham-net"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1952-12-20"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-10"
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
                  "name": "statute"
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
            "kcci.commerce-industry-day-1974"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The first Commerce and Industry Day (제1회 상공의 날) was held on 20 March 1974"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "kcci"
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
            "KOR"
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
            "https://www.korcham.net/nCham/Service/Kcci/appl/History.asp"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-korcham-net"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1974-03-20"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-10"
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
            "kcci.centenary-1984"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "KCCI marked the centenary of the Korean chamber-of-commerce system (상공회의소 창립 100주년) on 31 October 1984"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "kcci"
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
            "KOR"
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
            "https://www.korcham.net/nCham/Service/Kcci/appl/History.asp"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-korcham-net"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1984-10-31"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-10"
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
            "kcci.ean-barcode-1988"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "KCCI joined EAN and began issuing Korea's distribution standard codes (EAN 가입 및 유통표준코드 보급) on 5 July 1988"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "kcci"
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
            "KOR"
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
            "https://www.korcham.net/nCham/Service/Kcci/appl/History.asp"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-korcham-net"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1988-07-05"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-10"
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
            "kcci.vocational-training-1994"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "KCCI took over eight vocational training institutes and began its vocational training programme (8개 직업훈련원 인수 및 직업훈련사업) on 1 April 1994"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "kcci"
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
            "KOR"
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
            "https://www.korcham.net/nCham/Service/Kcci/appl/History.asp"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-korcham-net"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1994-04-01"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-10"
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
            "kcci.wcc-seoul-2001"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "KCCI hosted the 2nd World Chambers Congress (제2차 세계 상공회의소총회) in Seoul on 7 June 2001"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "kcci"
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
            "KOR"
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
            "https://www.korcham.net/nCham/Service/Kcci/appl/History.asp"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-korcham-net"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2001-06-07"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-10"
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
            "kcci.sustainability-institute-2005"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "KCCI established the Korea Business Council for Sustainable Development (지속가능경영원) on 16 February 2005"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "kcci"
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
            "KOR"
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
            "https://www.korcham.net/nCham/Service/Kcci/appl/History.asp"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-korcham-net"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2005-02-16"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-10"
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
            "kcci.sgi-2018"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "KCCI established the Sustainable Growth Initiative (SGI) on 10 May 2018"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "kcci"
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
            "KOR"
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
            "https://www.korcham.net/nCham/Service/Kcci/appl/History.asp"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-korcham-net"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2018-05-10"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-10"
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
            "kcci.chambers-act-in-force-2026"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Chambers of Commerce and Industry Act (상공회의소법) in force is Act No. 21152, promulgated 2 December 2025 and effective 3 March 2026, administered by the Ministry of Trade and Industry -- KCCI's standing statutory basis"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "kcci"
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
            "KOR"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "statute"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.law.go.kr/법령/상공회의소법"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-law-go-kr"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2026-03-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-10"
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
                  "name": "statute"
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
            "kcci.chambers-act-enforcement-decree-2025"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Enforcement Decree of the Chambers of Commerce and Industry Act (상공회의소법 시행령) in force is Presidential Decree No. 35803, promulgated and effective 1 October 2025"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "kcci"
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
            "KOR"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "statute"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.law.go.kr/법령/상공회의소법시행령"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-law-go-kr"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2025-10-01"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-10"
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
                  "name": "statute"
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
