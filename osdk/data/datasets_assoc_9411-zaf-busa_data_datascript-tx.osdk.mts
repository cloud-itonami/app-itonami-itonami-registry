// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-zaf-busa/data/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-zaf-busa/data/datascript-tx.edn",
  "sourceSha256": "02a59255274aa7d47d66b1c033a736291565456d529a31c693b978570804791b",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "DataDatascriptTxEntry81"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":association-rule/association",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "association",
    "osdkProperty": "associationRuleAssociation",
    "occurrences": 12
  },
  {
    "ednKey": ":association-rule/country",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "country",
    "osdkProperty": "associationRuleCountry",
    "occurrences": 12
  },
  {
    "ednKey": ":association-rule/date-precision",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "date-precision",
    "osdkProperty": "associationRuleDatePrecision",
    "occurrences": 4
  },
  {
    "ednKey": ":association-rule/date-unknown-because",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "date-unknown-because",
    "osdkProperty": "associationRuleDateUnknownBecause",
    "occurrences": 8
  },
  {
    "ednKey": ":association-rule/established-date",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "established-date",
    "osdkProperty": "associationRuleEstablishedDate",
    "occurrences": 3
  },
  {
    "ednKey": ":association-rule/id",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "id",
    "osdkProperty": "associationRuleId",
    "occurrences": 12
  },
  {
    "ednKey": ":association-rule/isic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "isic",
    "osdkProperty": "associationRuleIsic",
    "occurrences": 12
  },
  {
    "ednKey": ":association-rule/kind",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "kind",
    "osdkProperty": "associationRuleKind",
    "occurrences": 12
  },
  {
    "ednKey": ":association-rule/last-revised-date",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "last-revised-date",
    "osdkProperty": "associationRuleLastRevisedDate",
    "occurrences": 1
  },
  {
    "ednKey": ":association-rule/retrieved-at",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "retrieved-at",
    "osdkProperty": "associationRuleRetrievedAt",
    "occurrences": 12
  },
  {
    "ednKey": ":association-rule/source-article",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "source-article",
    "osdkProperty": "associationRuleSourceArticle",
    "occurrences": 12
  },
  {
    "ednKey": ":association-rule/source-quote",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "source-quote",
    "osdkProperty": "associationRuleSourceQuote",
    "occurrences": 12
  },
  {
    "ednKey": ":association-rule/title",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "title",
    "osdkProperty": "associationRuleTitle",
    "occurrences": 12
  },
  {
    "ednKey": ":association-rule/topic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "topic",
    "osdkProperty": "associationRuleTopic",
    "occurrences": 12
  },
  {
    "ednKey": ":association-rule/url",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url",
    "osdkProperty": "associationRuleUrl",
    "occurrences": 12
  },
  {
    "ednKey": ":association-rule/url-provenance",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url-provenance",
    "osdkProperty": "associationRuleUrlProvenance",
    "occurrences": 12
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "DataDatascriptTxEntry81",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-zaf-busa/data/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-zaf-busa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-zaf-busa/data/datascript-tx.edn#item[0]",
      "associationRuleId": "busa.founding-2003-merger",
      "associationRuleTitle": "Business Unity South Africa (BUSA) was founded in October 2003 through a merger of Business South Africa and the South African Chamber of Business",
      "associationRuleAssociation": "busa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ZAF",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://en.wikipedia.org/wiki/Business_Unity_South_Africa",
      "associationRuleUrlProvenance": ":wikipedia-corroborated",
      "associationRuleSourceArticle": "Business Unity South Africa (en.wikipedia.org), History section",
      "associationRuleSourceQuote": "BUSA was founded in October 2003, through a merger of Business South Africa and the South African Chamber of Business.",
      "associationRuleEstablishedDate": "2003-10",
      "associationRuleDatePrecision": ":month",
      "associationRuleRetrievedAt": "2026-09-23",
      "associationRuleTopic": "[\":governance\",\":history\"]",
      "associationRuleDateUnknownBecause": "",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry81",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-zaf-busa/data/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-zaf-busa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-zaf-busa/data/datascript-tx.edn#item[1]",
      "associationRuleId": "busa.operations-began-2004",
      "associationRuleTitle": "BUSA began operating in January 2004, having been formed in October 2003 (busa.org.za official About BUSA page)",
      "associationRuleAssociation": "busa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ZAF",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.busa.org.za/about-busa/",
      "associationRuleUrlProvenance": ":official-busa-org-za",
      "associationRuleSourceArticle": "About BUSA",
      "associationRuleSourceQuote": "BUSA was formed in October 2003 and began operating in January 2004.",
      "associationRuleEstablishedDate": "2004-01",
      "associationRuleDatePrecision": ":month",
      "associationRuleRetrievedAt": "2026-09-23",
      "associationRuleTopic": "[\":governance\",\":history\"]",
      "associationRuleDateUnknownBecause": "",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry81",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-zaf-busa/data/datascript-tx.edn#item[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-zaf-busa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-zaf-busa/data/datascript-tx.edn#item[2]",
      "associationRuleId": "busa.nedlac-recognised-representative",
      "associationRuleTitle": "BUSA is the formally recognised representative of business at the National Economic Development and Labour Council (NEDLAC)",
      "associationRuleAssociation": "busa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ZAF",
      "associationRuleKind": ":tripartite-agreement",
      "associationRuleUrl": "https://www.busa.org.za/about-busa/",
      "associationRuleUrlProvenance": ":official-busa-org-za",
      "associationRuleSourceArticle": "About BUSA",
      "associationRuleSourceQuote": "We are the formally recognised representative of business at the National Economic Development and Labour Council (NEDLAC).",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-23",
      "associationRuleTopic": "[\":governance\",\":labor\"]",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry81",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-zaf-busa/data/datascript-tx.edn#item[3]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-zaf-busa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-zaf-busa/data/datascript-tx.edn#item[3]",
      "associationRuleId": "busa.corporate-members-capped-at-16",
      "associationRuleTitle": "BUSA's direct corporate membership is capped at 16 corporates",
      "associationRuleAssociation": "busa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ZAF",
      "associationRuleKind": ":membership-rule",
      "associationRuleUrl": "https://www.busa.org.za/about-busa/",
      "associationRuleUrlProvenance": ":official-busa-org-za",
      "associationRuleSourceArticle": "About BUSA, BUSA Overview",
      "associationRuleSourceQuote": "We also have a limited number of corporate members, capped at 16 corporates.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-23",
      "associationRuleTopic": "[\":membership\"]",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry81",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-zaf-busa/data/datascript-tx.edn#item[4]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-zaf-busa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-zaf-busa/data/datascript-tx.edn#item[4]",
      "associationRuleId": "busa.three-policy-committees",
      "associationRuleTitle": "BUSA structures its policy work through three policy committees, through which all policy deliberation passes",
      "associationRuleAssociation": "busa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ZAF",
      "associationRuleKind": ":organisational-structure",
      "associationRuleUrl": "https://www.busa.org.za/about-busa/how-busa-works/",
      "associationRuleUrlProvenance": ":official-busa-org-za",
      "associationRuleSourceArticle": "How BUSA Works",
      "associationRuleSourceQuote": "BUSA structures its work through three policy committees. All deliberation on policy is considered through the policy committees.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-23",
      "associationRuleTopic": "[\":governance\",\":policy\"]",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry81",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-zaf-busa/data/datascript-tx.edn#item[5]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-zaf-busa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-zaf-busa/data/datascript-tx.edn#item[5]",
      "associationRuleId": "busa.ten-strategic-objectives",
      "associationRuleTitle": "BUSA publishes ten strategic objectives, the first being an enabling environment for inclusive growth and employment in South Africa",
      "associationRuleAssociation": "busa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ZAF",
      "associationRuleKind": ":policy-program",
      "associationRuleUrl": "https://www.busa.org.za/about-busa/busa-strategic-objectives/",
      "associationRuleUrlProvenance": ":official-busa-org-za",
      "associationRuleSourceArticle": "BUSA Strategic Objectives",
      "associationRuleSourceQuote": "10 Strategic Objectives Enabling Environment for Inclusive Growth and Employment in South Africa",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-23",
      "associationRuleTopic": "[\":policy\"]",
      "associationRuleDateUnknownBecause": ":page-states-no-adoption-date",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry81",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-zaf-busa/data/datascript-tx.edn#item[6]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-zaf-busa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-zaf-busa/data/datascript-tx.edn#item[6]",
      "associationRuleId": "busa.organisational-ethos",
      "associationRuleTitle": "BUSA's organisational ethos: honesty, integrity, transparency, accountability, respect, diversity and meritocracy",
      "associationRuleAssociation": "busa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ZAF",
      "associationRuleKind": ":code-of-ethics",
      "associationRuleUrl": "https://www.busa.org.za/about-busa/vision-mission-ethos/",
      "associationRuleUrlProvenance": ":official-busa-org-za",
      "associationRuleSourceArticle": "Vision, Mission and Ethos",
      "associationRuleSourceQuote": "BUSA subscribes to the following oganisational ethos: Honesty Integrity Transparency Accountability Respect Diversity Meritocracy",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-23",
      "associationRuleTopic": "[\":ethics\",\":governance\"]",
      "associationRuleDateUnknownBecause": ":page-states-no-adoption-date",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry81",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-zaf-busa/data/datascript-tx.edn#item[7]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-zaf-busa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-zaf-busa/data/datascript-tx.edn#item[7]",
      "associationRuleId": "busa.membership-fee-2026",
      "associationRuleTitle": "BUSA membership fees for organisations of business are up to 5% of the member's annual membership revenue, with a 2026 minimum of R104,682.25 excluding VAT",
      "associationRuleAssociation": "busa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ZAF",
      "associationRuleKind": ":membership-rule",
      "associationRuleUrl": "https://www.busa.org.za/membership-information/",
      "associationRuleUrlProvenance": ":official-busa-org-za",
      "associationRuleSourceArticle": "Membership Information, Membership Fees",
      "associationRuleSourceQuote": "Membership fees for Organisations of Business are calculated on the basis of up to a maximum of 5% of each Member’s annual membership revenue, provided that each Member shall pay a minimum Membership Fee of no less than R104,682.25 , excluding VAT in 2026.",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": ":year",
      "associationRuleRetrievedAt": "2026-09-23",
      "associationRuleTopic": "[\":membership\",\":finance\"]",
      "associationRuleDateUnknownBecause": "",
      "associationRuleLastRevisedDate": "2026"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry81",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-zaf-busa/data/datascript-tx.edn#item[8]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-zaf-busa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-zaf-busa/data/datascript-tx.edn#item[8]",
      "associationRuleId": "busa.six-membership-categories",
      "associationRuleTitle": "BUSA has six membership categories and, beyond its existing Board of Trustees members, does not accept direct company membership under its founding documents",
      "associationRuleAssociation": "busa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ZAF",
      "associationRuleKind": ":membership-rule",
      "associationRuleUrl": "https://www.busa.org.za/membership-information/",
      "associationRuleUrlProvenance": ":official-busa-org-za",
      "associationRuleSourceArticle": "Membership Information, Membership Categories and Eligibility",
      "associationRuleSourceQuote": "BUSA has 6 categories of Members: Category A – Unisectorals Category B – Corporate Organisations (Note, other than existing Board of Trustees Members, BUSA does not accept direct company membership in terms of its founding documents)",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-23",
      "associationRuleTopic": "[\":membership\",\":constitution\"]",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry81",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-zaf-busa/data/datascript-tx.edn#item[9]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-zaf-busa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-zaf-busa/data/datascript-tx.edn#item[9]",
      "associationRuleId": "busa.associate-members-no-vote",
      "associationRuleTitle": "BUSA associate members (Category F) have the same rights and obligations as other members except the right to vote at a members' meeting",
      "associationRuleAssociation": "busa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ZAF",
      "associationRuleKind": ":membership-rule",
      "associationRuleUrl": "https://www.busa.org.za/membership-information/",
      "associationRuleUrlProvenance": ":official-busa-org-za",
      "associationRuleSourceArticle": "Membership Information, Membership Categories and Eligibility",
      "associationRuleSourceQuote": "Category F – Associate Members (Associate Members shall have the same rights and obligations as any other Member, with the exception of the right to vote at a Member’s Meeting)",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-23",
      "associationRuleTopic": "[\":membership\",\":governance\"]",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry81",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-zaf-busa/data/datascript-tx.edn#item[10]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-zaf-busa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-zaf-busa/data/datascript-tx.edn#item[10]",
      "associationRuleId": "busa.international-affiliations",
      "associationRuleTitle": "BUSA is a member of the International Organisation of Employers (IOE), the SADC Employers' Group, the SADC Business Council and Business at OECD (BIAC)",
      "associationRuleAssociation": "busa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ZAF",
      "associationRuleKind": ":international-affiliation",
      "associationRuleUrl": "https://www.busa.org.za/membership-information/",
      "associationRuleUrlProvenance": ":official-busa-org-za",
      "associationRuleSourceArticle": "Membership Information, Fast facts about BUSA",
      "associationRuleSourceQuote": "Internationally, a member of the International Organisation of Employers (IOE), and the Southern African Development Community (SADC) Employers’ Group, the SADC Business Council, Business at OECD (BIAC)",
      "associationRuleEstablishedDate": "",
      "associationRuleDatePrecision": "",
      "associationRuleRetrievedAt": "2026-09-23",
      "associationRuleTopic": "[\":international\"]",
      "associationRuleDateUnknownBecause": ":page-states-a-standing-arrangement",
      "associationRuleLastRevisedDate": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry81",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-zaf-busa/data/datascript-tx.edn#item[11]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-zaf-busa/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-zaf-busa/data/datascript-tx.edn#item[11]",
      "associationRuleId": "busa.uif-structures-withdrawal-2026",
      "associationRuleTitle": "On 1 July 2026 BUSA withdrew from the Unemployment Insurance Fund (UIF) structures at NEDLAC and removed its representatives from the UIF Board",
      "associationRuleAssociation": "busa",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "ZAF",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.busa.org.za/press/busa-withdraws-from-uif-structures-at-nedlac/",
      "associationRuleUrlProvenance": ":official-busa-org-za",
      "associationRuleSourceArticle": "BUSA Withdraws From UIF Structures At Nedlac (media statement)",
      "associationRuleSourceQuote": "Johannesburg, Wednesday, 1 July 2026 ― BUSA has today taken the difficult but necessary decision to withdraw from the Unemployment Insurance Fund (UIF) structures at Nedlac and to remove its representatives from the UIF Board.",
      "associationRuleEstablishedDate": "2026-07-01",
      "associationRuleDatePrecision": ":day",
      "associationRuleRetrievedAt": "2026-09-23",
      "associationRuleTopic": "[\":governance\",\":labor\"]",
      "associationRuleDateUnknownBecause": "",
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
            "busa.founding-2003-merger"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Business Unity South Africa (BUSA) was founded in October 2003 through a merger of Business South Africa and the South African Chamber of Business"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "busa"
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
            "ZAF"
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
            "https://en.wikipedia.org/wiki/Business_Unity_South_Africa"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "wikipedia-corroborated"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Business Unity South Africa (en.wikipedia.org), History section"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "BUSA was founded in October 2003, through a merger of Business South Africa and the South African Chamber of Business."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2003-10"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-precision",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "month"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-23"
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
                  "name": "history"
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
            "busa.operations-began-2004"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "BUSA began operating in January 2004, having been formed in October 2003 (busa.org.za official About BUSA page)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "busa"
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
            "ZAF"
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
            "https://www.busa.org.za/about-busa/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-busa-org-za"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "About BUSA"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "BUSA was formed in October 2003 and began operating in January 2004."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2004-01"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-precision",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "month"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-23"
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
                  "name": "history"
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
            "busa.nedlac-recognised-representative"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "BUSA is the formally recognised representative of business at the National Economic Development and Labour Council (NEDLAC)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "busa"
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
            "ZAF"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "tripartite-agreement"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.busa.org.za/about-busa/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-busa-org-za"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "About BUSA"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "We are the formally recognised representative of business at the National Economic Development and Labour Council (NEDLAC)."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-states-a-standing-arrangement"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-23"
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
                  "name": "labor"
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
            "busa.corporate-members-capped-at-16"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "BUSA's direct corporate membership is capped at 16 corporates"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "busa"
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
            "ZAF"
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
            "https://www.busa.org.za/about-busa/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-busa-org-za"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "About BUSA, BUSA Overview"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "We also have a limited number of corporate members, capped at 16 corporates."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-states-a-standing-arrangement"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-23"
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
            "busa.three-policy-committees"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "BUSA structures its policy work through three policy committees, through which all policy deliberation passes"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "busa"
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
            "ZAF"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "organisational-structure"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.busa.org.za/about-busa/how-busa-works/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-busa-org-za"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "How BUSA Works"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "BUSA structures its work through three policy committees. All deliberation on policy is considered through the policy committees."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-states-a-standing-arrangement"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-23"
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
                  "name": "policy"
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
            "busa.ten-strategic-objectives"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "BUSA publishes ten strategic objectives, the first being an enabling environment for inclusive growth and employment in South Africa"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "busa"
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
            "ZAF"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "policy-program"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.busa.org.za/about-busa/busa-strategic-objectives/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-busa-org-za"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "BUSA Strategic Objectives"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "10 Strategic Objectives Enabling Environment for Inclusive Growth and Employment in South Africa"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-states-no-adoption-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-23"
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
                  "name": "policy"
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
            "busa.organisational-ethos"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "BUSA's organisational ethos: honesty, integrity, transparency, accountability, respect, diversity and meritocracy"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "busa"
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
            "ZAF"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "code-of-ethics"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.busa.org.za/about-busa/vision-mission-ethos/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-busa-org-za"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Vision, Mission and Ethos"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "BUSA subscribes to the following oganisational ethos: Honesty Integrity Transparency Accountability Respect Diversity Meritocracy"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-states-no-adoption-date"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-23"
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
            "busa.membership-fee-2026"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "BUSA membership fees for organisations of business are up to 5% of the member's annual membership revenue, with a 2026 minimum of R104,682.25 excluding VAT"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "busa"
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
            "ZAF"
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
            "https://www.busa.org.za/membership-information/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-busa-org-za"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Membership Information, Membership Fees"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Membership fees for Organisations of Business are calculated on the basis of up to a maximum of 5% of each Member’s annual membership revenue, provided that each Member shall pay a minimum Membership Fee of no less than R104,682.25 , excluding VAT in 2026."
          ],
          [
            {
              "$edn": "kw",
              "name": "last-revised-date",
              "ns": "association-rule"
            },
            "2026"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-precision",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "year"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-23"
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
                  "name": "finance"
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
            "busa.six-membership-categories"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "BUSA has six membership categories and, beyond its existing Board of Trustees members, does not accept direct company membership under its founding documents"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "busa"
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
            "ZAF"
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
            "https://www.busa.org.za/membership-information/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-busa-org-za"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Membership Information, Membership Categories and Eligibility"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "BUSA has 6 categories of Members: Category A – Unisectorals Category B – Corporate Organisations (Note, other than existing Board of Trustees Members, BUSA does not accept direct company membership in terms of its founding documents)"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-states-a-standing-arrangement"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-23"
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
                  "name": "constitution"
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
            "busa.associate-members-no-vote"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "BUSA associate members (Category F) have the same rights and obligations as other members except the right to vote at a members' meeting"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "busa"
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
            "ZAF"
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
            "https://www.busa.org.za/membership-information/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-busa-org-za"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Membership Information, Membership Categories and Eligibility"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Category F – Associate Members (Associate Members shall have the same rights and obligations as any other Member, with the exception of the right to vote at a Member’s Meeting)"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-states-a-standing-arrangement"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-23"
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
            "busa.international-affiliations"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "BUSA is a member of the International Organisation of Employers (IOE), the SADC Employers' Group, the SADC Business Council and Business at OECD (BIAC)"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "busa"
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
            "ZAF"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "international-affiliation"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.busa.org.za/membership-information/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-busa-org-za"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "Membership Information, Fast facts about BUSA"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Internationally, a member of the International Organisation of Employers (IOE), and the Southern African Development Community (SADC) Employers’ Group, the SADC Business Council, Business at OECD (BIAC)"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "page-states-a-standing-arrangement"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-23"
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
                  "name": "international"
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
            "busa.uif-structures-withdrawal-2026"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "On 1 July 2026 BUSA withdrew from the Unemployment Insurance Fund (UIF) structures at NEDLAC and removed its representatives from the UIF Board"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "busa"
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
            "ZAF"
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
            "https://www.busa.org.za/press/busa-withdraws-from-uif-structures-at-nedlac/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-busa-org-za"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-article",
              "ns": "association-rule"
            },
            "BUSA Withdraws From UIF Structures At Nedlac (media statement)"
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Johannesburg, Wednesday, 1 July 2026 ― BUSA has today taken the difficult but necessary decision to withdraw from the Unemployment Insurance Fund (UIF) structures at Nedlac and to remove its representatives from the UIF Board."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2026-07-01"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-precision",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "day"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "association-rule"
            },
            "2026-09-23"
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
                  "name": "labor"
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
