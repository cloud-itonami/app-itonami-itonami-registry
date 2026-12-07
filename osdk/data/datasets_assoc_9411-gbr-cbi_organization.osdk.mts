// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-gbr-cbi/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-gbr-cbi/organization.edn",
  "sourceSha256": "1dc9e15436e527b7f12d8adb40751f8478006f2b06e1d8f1e7e1d233810534a4",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj9411GbrCbiOrganizationRecord"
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
    "ednKey": ":own-site-status",
    "keyKind": "keyword",
    "localName": "own-site-status",
    "osdkProperty": "ownSiteStatus",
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
    "objectApiName": "Obj9411GbrCbiOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gbr-cbi/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gbr-cbi/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-gbr-cbi/organization.edn#root",
      "nameEn": "CBI (Confederation of British Industry)",
      "abbreviation": "CBI",
      "officialUrl": "https://www.cbi.org.uk/",
      "isic": "9411",
      "country": "GBR",
      "establishedDate": "1965",
      "headRoleNote": "institutional office title only (President/Director-General); personal names of current/former office-holders incidentally encountered but never persisted here",
      "ownSiteStatus": "cbi.org.uk answers HTTP 403 to the catalog's fetcher (re-measured 2026-09-06, unchanged since 2026-07-18), so NO entry in src/association/facts.cljc is CBI speaking about itself. :official-url is recorded as identity, not as a source.",
      "sourcedFrom": "verified directly 2026-09-06. Founding year 1965 is year-precise: en.wikipedia.org states 'formed in 1965 out of a merger of the Federation of British Industries (known as FBI), the British Employers' Confederation and the National Association of British Manufacturers', with no day or month. The two day-level claims that circulate in aggregated web-search summaries ('3 July 1965' and '30 July 1965') DISAGREE with each other and neither could be read from a source directly, so neither is used. NEW 2026-09-06: The London Gazette issue 43627 (published 16 April 1965), page 3777, carries the Privy Council Office notice -- dated 15 April 1965 -- that the Federation of British Industries had petitioned for a new Charter under the style and title of 'The Confederation of British Industry'. That is the PETITION, not the GRANT, so it narrows the record without settling the founding date; a Gazette search across 1965-1967 surfaced no readable grant notice. Companies House lists the CBI as a Royal Charter company, number RC000139, which corroborates that the Charter route was completed but carries no date. BusinessEurope's member directory gives the headquarters as Cannon Place, 78 Cannon Place, London EC4N 6HN, independently corroborating the Cannon Place relocation en.wikipedia.org dates to March 2014."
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
        "CBI (Confederation of British Industry)"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "CBI"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.cbi.org.uk/"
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
        "GBR"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1965"
      ],
      [
        {
          "$edn": "kw",
          "name": "head-role-note"
        },
        "institutional office title only (President/Director-General); personal names of current/former office-holders incidentally encountered but never persisted here"
      ],
      [
        {
          "$edn": "kw",
          "name": "own-site-status"
        },
        "cbi.org.uk answers HTTP 403 to the catalog's fetcher (re-measured 2026-09-06, unchanged since 2026-07-18), so NO entry in src/association/facts.cljc is CBI speaking about itself. :official-url is recorded as identity, not as a source."
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from"
        },
        "verified directly 2026-09-06. Founding year 1965 is year-precise: en.wikipedia.org states 'formed in 1965 out of a merger of the Federation of British Industries (known as FBI), the British Employers' Confederation and the National Association of British Manufacturers', with no day or month. The two day-level claims that circulate in aggregated web-search summaries ('3 July 1965' and '30 July 1965') DISAGREE with each other and neither could be read from a source directly, so neither is used. NEW 2026-09-06: The London Gazette issue 43627 (published 16 April 1965), page 3777, carries the Privy Council Office notice -- dated 15 April 1965 -- that the Federation of British Industries had petitioned for a new Charter under the style and title of 'The Confederation of British Industry'. That is the PETITION, not the GRANT, so it narrows the record without settling the founding date; a Gazette search across 1965-1967 surfaced no readable grant notice. Companies House lists the CBI as a Royal Charter company, number RC000139, which corroborates that the Charter route was completed but carries no date. BusinessEurope's member directory gives the headquarters as Cannon Place, 78 Cannon Place, London EC4N 6HN, independently corroborating the Cannon Place relocation en.wikipedia.org dates to March 2014."
      ]
    ]
  }
] as const;
