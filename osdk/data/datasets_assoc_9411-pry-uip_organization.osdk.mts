// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-pry-uip/organization.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-pry-uip/organization.edn",
  "sourceSha256": "f9bcc1a24464ee2132146490bc56e55256e3a01cc5dae51700dcf40ca0b56975",
  "artifactKind": "fleet-config",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "Obj9411PryUipOrganizationRecord"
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
    "ednKey": ":sourced-from-current",
    "keyKind": "keyword",
    "localName": "sourced-from-current",
    "osdkProperty": "sourcedFromCurrent",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "Obj9411PryUipOrganizationRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/organization.edn#root",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/organization.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-pry-uip/organization.edn#root",
      "nameEn": "Unión Industrial Paraguaya (UIP)",
      "abbreviation": "UIP",
      "officialUrl": "https://uip.org.py/",
      "isic": "9411",
      "country": "PRY",
      "establishedDate": "1936-09-20",
      "sourcedFromCurrent": "re-verified 2026-09-24: https://uip.org.py/institucional/historia/ now redirects to https://uip.org.py/historia/, whose founding sentence says 'El 20 de setiembre del mismo' with no year. UIP's own Institucional page (https://uip.org.py/institucional/) states 'El 20 de septiembre de 1936, se llevó a cabo una asamblea que culminó con la constitución definitiva de la UIP' and its Statute Art. 1 (https://uip.org.py/wp-content/uploads/2023/12/UIP_Estatuto.pdf) says 'fundada el 20 de Setiembre de 1936'; data/datascript-tx.edn cites both and scripts/verify-catalog.cljk --live re-reads them.",
      "headRoleNote": "institutional office title only (President); personal names of current/former office-holders incidentally encountered but never persisted here",
      "sourcedFrom": "verified directly (WebFetch) 2026-07-18 -- UIP's own official 'Historia' page (https://uip.org.py/institucional/historia/), directly read, states verbatim: 'Al fin, el 8 de julio de 1936 se reunían en el Banco de la República, los propietarios y representantes de 55 industrias' and 'El 20 de setiembre del mismo se iniciaba una larga asamblea que concluiría con la constitución definitiva de la Unión Industrial Paraguaya y la aceptación plena de sus estatutos sociales'. No Wikidata entry exists for UIP at all (search returned 'no results matching the query') -- noted transparently."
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
        "Unión Industrial Paraguaya (UIP)"
      ],
      [
        {
          "$edn": "kw",
          "name": "abbreviation"
        },
        "UIP"
      ],
      [
        {
          "$edn": "kw",
          "name": "official-url"
        },
        "https://uip.org.py/"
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
        "PRY"
      ],
      [
        {
          "$edn": "kw",
          "name": "established-date"
        },
        "1936-09-20"
      ],
      [
        {
          "$edn": "kw",
          "name": "sourced-from-current"
        },
        "re-verified 2026-09-24: https://uip.org.py/institucional/historia/ now redirects to https://uip.org.py/historia/, whose founding sentence says 'El 20 de setiembre del mismo' with no year. UIP's own Institucional page (https://uip.org.py/institucional/) states 'El 20 de septiembre de 1936, se llevó a cabo una asamblea que culminó con la constitución definitiva de la UIP' and its Statute Art. 1 (https://uip.org.py/wp-content/uploads/2023/12/UIP_Estatuto.pdf) says 'fundada el 20 de Setiembre de 1936'; data/datascript-tx.edn cites both and scripts/verify-catalog.cljk --live re-reads them."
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
        "verified directly (WebFetch) 2026-07-18 -- UIP's own official 'Historia' page (https://uip.org.py/institucional/historia/), directly read, states verbatim: 'Al fin, el 8 de julio de 1936 se reunían en el Banco de la República, los propietarios y representantes de 55 industrias' and 'El 20 de setiembre del mismo se iniciaba una larga asamblea que concluiría con la constitución definitiva de la Unión Industrial Paraguaya y la aceptación plena de sus estatutos sociales'. No Wikidata entry exists for UIP at all (search returned 'no results matching the query') -- noted transparently."
      ]
    ]
  }
] as const;
