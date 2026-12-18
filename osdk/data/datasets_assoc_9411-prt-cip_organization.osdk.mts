// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-prt-cip/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-prt-cip/organization.edn",
  "sourceSha256": "9c415af7f8391a41a22770f5d68c90cdfc3573892dd975ab41b67d42db580753",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj9411PrtCipOrganizationRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":abbreviation",
    "keyKind": "keyword",
    "localName": "abbreviation",
    "osdkProperty": "abbreviation",
    "occurrences": 1
  },
  {
    "ednKey": ":country",
    "keyKind": "keyword",
    "localName": "country",
    "osdkProperty": "country",
    "occurrences": 1
  },
  {
    "ednKey": ":established-date",
    "keyKind": "keyword",
    "localName": "established-date",
    "osdkProperty": "establishedDate",
    "occurrences": 1
  },
  {
    "ednKey": ":head-role-note",
    "keyKind": "keyword",
    "localName": "head-role-note",
    "osdkProperty": "headRoleNote",
    "occurrences": 1
  },
  {
    "ednKey": ":isic",
    "keyKind": "keyword",
    "localName": "isic",
    "osdkProperty": "isic",
    "occurrences": 1
  },
  {
    "ednKey": ":name-en",
    "keyKind": "keyword",
    "localName": "name-en",
    "osdkProperty": "nameEn",
    "occurrences": 1
  },
  {
    "ednKey": ":official-url",
    "keyKind": "keyword",
    "localName": "official-url",
    "osdkProperty": "officialUrl",
    "occurrences": 1
  },
  {
    "ednKey": ":sourced-from",
    "keyKind": "keyword",
    "localName": "sourced-from",
    "osdkProperty": "sourcedFrom",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "Obj9411PrtCipOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-prt-cip/organization.edn#root",
      "nameEn": "CIP - Confederação Empresarial de Portugal",
      "abbreviation": "CIP",
      "officialUrl": "https://cip.org.pt/",
      "isic": "9411",
      "country": "PRT",
      "establishedDate": "1974-05",
      "headRoleNote": "institutional office title only (President); personal names of current/former office-holders incidentally encountered but never persisted here",
      "sourcedFrom": "Re-verified 2026-09-06 by fetching each source and checking the verbatim span (scripts/verify-catalog.cljs --live). cip.org.pt's own '/en/history/' page confirms 'Foundation of CIP.' under its 1974 heading and 'CIP is established as CIP - Confederation of Portuguese Business.' under 2010 -- both YEAR-ONLY, because that timeline's dates are headings, not sentences. The MONTH ('maio de 1974') is pt.wikipedia.org's added precision and is recorded against that source, not against cip.org.pt; the earlier revision of this file attributed 1974-05 to the official page, which does not carry it."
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
          "name": "name-en"
        },
        "CIP - Confederação Empresarial de Portugal"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "CIP"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://cip.org.pt/"
      ],
      [
        {
          "$edn": "kw",
          "name": "isic"
        },
        "9411"
      ],
      [
        {
          "$edn": "kw",
          "name": "country"
        },
        "PRT"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1974-05"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (President); personal names of current/former office-holders incidentally encountered but never persisted here"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "Re-verified 2026-09-06 by fetching each source and checking the verbatim span (scripts/verify-catalog.cljs --live). cip.org.pt's own '/en/history/' page confirms 'Foundation of CIP.' under its 1974 heading and 'CIP is established as CIP - Confederation of Portuguese Business.' under 2010 -- both YEAR-ONLY, because that timeline's dates are headings, not sentences. The MONTH ('maio de 1974') is pt.wikipedia.org's added precision and is recorded against that source, not against cip.org.pt; the earlier revision of this file attributed 1974-05 to the official page, which does not carry it."
      ]
    ]
  }
] as const;
