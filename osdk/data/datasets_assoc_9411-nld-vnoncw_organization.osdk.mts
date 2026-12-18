// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-nld-vnoncw/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-nld-vnoncw/organization.edn",
  "sourceSha256": "f6c4acc453f04f89002ac538fcf99760fd327174feca5520575a0aac4d36870f",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj9411NldVnoncwOrganizationRecord"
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
  },
  {
    "ednKey": ":wikidata",
    "keyKind": "keyword",
    "localName": "wikidata",
    "osdkProperty": "wikidata",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "Obj9411NldVnoncwOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-nld-vnoncw/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-nld-vnoncw/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-nld-vnoncw/organization.edn#root",
      "nameEn": "VNO-NCW (Confederation of Netherlands Industry and Employers)",
      "abbreviation": "VNO-NCW",
      "officialUrl": "https://www.vno-ncw.nl/",
      "wikidata": "Q2054190",
      "isic": "9411",
      "country": "NLD",
      "establishedDate": "1997",
      "headRoleNote": "institutional office title only (Chairman); founders' names (e.g. Derk Willem Stork, Jacques van der Marken), incidentally encountered on vno-ncw.nl's own Historie page, are never persisted here",
      "sourcedFrom": "verified directly (WebFetch) 2026-07-17 -- vno-ncw.nl's own 'Historie' page (https://www.vno-ncw.nl/historie), directly read, states verbatim: 'Wat nu VNO-NCW is, begon in 1899 met de oprichting van de Vereeniging van Nederlandse Werkgevers (VNW)' and 'In 1997 besloten VNO en NCW om te fuseren tot wat nu VNO-NCW is'. NOTE: en.wikipedia.org and Wikidata (Q2054190) both state VNO-NCW was 'founded in 1996', conflicting with the official page's 1997 merger date -- the official primary source's own date is used here per this session's established source-conflict discipline (prefer directly-read primary over WebSearch/secondary synthesis), and this discrepancy is documented transparently."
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
        "VNO-NCW (Confederation of Netherlands Industry and Employers)"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "VNO-NCW"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.vno-ncw.nl/"
      ],
      [
        {
          "$edn": "kw",
          "name": "wikidata"
        },
        "Q2054190"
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
        "NLD"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1997"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (Chairman); founders' names (e.g. Derk Willem Stork, Jacques van der Marken), incidentally encountered on vno-ncw.nl's own Historie page, are never persisted here"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "verified directly (WebFetch) 2026-07-17 -- vno-ncw.nl's own 'Historie' page (https://www.vno-ncw.nl/historie), directly read, states verbatim: 'Wat nu VNO-NCW is, begon in 1899 met de oprichting van de Vereeniging van Nederlandse Werkgevers (VNW)' and 'In 1997 besloten VNO en NCW om te fuseren tot wat nu VNO-NCW is'. NOTE: en.wikipedia.org and Wikidata (Q2054190) both state VNO-NCW was 'founded in 1996', conflicting with the official page's 1997 merger date -- the official primary source's own date is used here per this session's established source-conflict discipline (prefer directly-read primary over WebSearch/secondary synthesis), and this discrepancy is documented transparently."
      ]
    ]
  }
] as const;
