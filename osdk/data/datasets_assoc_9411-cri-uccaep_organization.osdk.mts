// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-cri-uccaep/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-cri-uccaep/organization.edn",
  "sourceSha256": "af234afc9d04930cad747fce392943d124870e8c28fe6d30331c079b90198692",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj9411CriUccaepOrganizationRecord"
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
    "objectApiName": "Obj9411CriUccaepOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-cri-uccaep/organization.edn#root",
      "nameEn": "UCCAEP (Unión Costarricense de Cámaras y Asociaciones del Sector Empresarial Privado)",
      "abbreviation": "UCCAEP",
      "officialUrl": "https://www.uccaep.org/",
      "isic": "9411",
      "country": "CRI",
      "establishedDate": "1973",
      "headRoleNote": "institutional office title only (President); personal names of current/former office-holders incidentally encountered but never persisted here",
      "sourcedFrom": "uccaep.org (and uccaep.or.cr, which serves the same site) serves statutes, the public-utility decree 35658-J as printed in La Gaceta, code of practice, annual reports 2003-2021, mission/principles/objectives, BIAC/OIE affiliation and the 2024-2026 board page -- measured 2026-09-11 and cited entry by entry in data/datascript-tx.edn. None of those pages states a founding date. '1973' is reached only by arithmetic from vLex's Costa Rican legal database (independent of UCCAEP), which quotes Executive Decree 27442-C of 12 November 1998 as commemorating UCCAEP's creation 'la cual en el año 1998 celebró su 25° aniversario' (1998 - 25 = 1973); that same decree declared 23 February the Día Nacional de la Empresa Privada, a commemorative date not confirmed as the founding day. Hence only '1973' here. The decree's recitals also give the registry inscription (14 April 2004, tomo 1, asiento 44) and the cédula de persona jurídica 3-002-056381; those are recorded as registry facts, not as the founding."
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
        "UCCAEP (Unión Costarricense de Cámaras y Asociaciones del Sector Empresarial Privado)"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "UCCAEP"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://www.uccaep.org/"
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
        "CRI"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1973"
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
        "uccaep.org (and uccaep.or.cr, which serves the same site) serves statutes, the public-utility decree 35658-J as printed in La Gaceta, code of practice, annual reports 2003-2021, mission/principles/objectives, BIAC/OIE affiliation and the 2024-2026 board page -- measured 2026-09-11 and cited entry by entry in data/datascript-tx.edn. None of those pages states a founding date. '1973' is reached only by arithmetic from vLex's Costa Rican legal database (independent of UCCAEP), which quotes Executive Decree 27442-C of 12 November 1998 as commemorating UCCAEP's creation 'la cual en el año 1998 celebró su 25° aniversario' (1998 - 25 = 1973); that same decree declared 23 February the Día Nacional de la Empresa Privada, a commemorative date not confirmed as the founding day. Hence only '1973' here. The decree's recitals also give the registry inscription (14 April 2004, tomo 1, asiento 44) and the cédula de persona jurídica 3-002-056381; those are recorded as registry facts, not as the founding."
      ]
    ]
  }
] as const;
