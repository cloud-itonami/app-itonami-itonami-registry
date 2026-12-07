// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/datascript-tx.edn",
  "sourceSha256": "ebfac0932b8eb3f2bda7d55b1c5336d09c42c910cb77eabaf76b05d5af324735",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "PanPanamaCityDatascriptTxEntry"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":ordinance/country",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "country",
    "osdkProperty": "ordinanceCountry",
    "occurrences": 13
  },
  {
    "ednKey": ":ordinance/enacted-date",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "enacted-date",
    "osdkProperty": "ordinanceEnactedDate",
    "occurrences": 13
  },
  {
    "ednKey": ":ordinance/gazette",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "gazette",
    "osdkProperty": "ordinanceGazette",
    "occurrences": 12
  },
  {
    "ednKey": ":ordinance/id",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "id",
    "osdkProperty": "ordinanceId",
    "occurrences": 13
  },
  {
    "ednKey": ":ordinance/kind",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "kind",
    "osdkProperty": "ordinanceKind",
    "occurrences": 13
  },
  {
    "ednKey": ":ordinance/municipality",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "municipality",
    "osdkProperty": "ordinanceMunicipality",
    "occurrences": 13
  },
  {
    "ednKey": ":ordinance/number",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "number",
    "osdkProperty": "ordinanceNumber",
    "occurrences": 13
  },
  {
    "ednKey": ":ordinance/retrieved-at",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "retrieved-at",
    "osdkProperty": "ordinanceRetrievedAt",
    "occurrences": 13
  },
  {
    "ednKey": ":ordinance/title",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "title",
    "osdkProperty": "ordinanceTitle",
    "occurrences": 13
  },
  {
    "ednKey": ":ordinance/topic",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "topic",
    "osdkProperty": "ordinanceTopic",
    "occurrences": 13
  },
  {
    "ednKey": ":ordinance/url",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "url",
    "osdkProperty": "ordinanceUrl",
    "occurrences": 13
  },
  {
    "ednKey": ":ordinance/url-provenance",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "url-provenance",
    "osdkProperty": "ordinanceUrlProvenance",
    "occurrences": 13
  },
  {
    "ednKey": ":ordinance/url-verified-phrase",
    "keyKind": "keyword",
    "namespace": "ordinance",
    "localName": "url-verified-phrase",
    "osdkProperty": "ordinanceUrlVerifiedPhrase",
    "occurrences": 13
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "PanPanamaCityDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/datascript-tx.edn#item[0]",
      "ordinanceKind": ":national-act",
      "ordinanceMunicipality": "panama-city",
      "ordinanceRetrievedAt": "2026-09-01",
      "ordinanceCountry": "PAN",
      "ordinanceUrl": "https://s3-legispan.asamblea.gob.pa/legispan/NORMAS/1970/1973/LEY/Administrador%20Legispan_17458_1973_10_24_CONSEJO%20NACIONAL%20DE%20LEGISLACION_106.pdf",
      "ordinanceGazette": "Gaceta Oficial 17458, publicada el 24-10-1973",
      "ordinanceNumber": "Ley N.° 106 de 1973",
      "ordinanceEnactedDate": "1973-10-08",
      "ordinanceUrlProvenance": ":official-legispan-asamblea-gob-pa",
      "ordinanceUrlVerifiedPhrase": "Titulo: SOBRE REGIMEN MUNICIPAL.",
      "ordinanceTopic": "[\":governance\"]",
      "ordinanceTitle": "Ley N.° 106, de 8 de octubre de 1973, Sobre Régimen Municipal -- the framework law for Panamanian municipalities. NOT the standing text on its own: amended by Ley 52 de 1984, Ley 37 de 2009, Ley 66 de 2015, Ley 349 de 2022 and Ley 520 de 2026, all of which are separate entries in this catalog",
      "ordinanceId": "panama-city.ley-106-1973-regimen-municipal"
    }
  },
  {
    "objectApiName": "PanPanamaCityDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/datascript-tx.edn#item[1]",
      "ordinanceKind": ":local-act",
      "ordinanceMunicipality": "panama-city",
      "ordinanceRetrievedAt": "2026-09-01",
      "ordinanceCountry": "PAN",
      "ordinanceUrl": "https://es.wikipedia.org/wiki/Ciudad_de_Panam%C3%A1",
      "ordinanceGazette": "",
      "ordinanceNumber": "1519",
      "ordinanceEnactedDate": "1519-08-15",
      "ordinanceUrlProvenance": ":wikipedia-corroborated",
      "ordinanceUrlVerifiedPhrase": "La ciudad fue fundada el 15 de agosto de 1519 con una población de cien habitantes",
      "ordinanceTopic": "[\":governance\"]",
      "ordinanceTitle": "Panama City founded 15 August 1519 by Pedro Arias Dávila (population of 100), corroborated by both en.wikipedia.org and es.wikipedia.org; NOTE: Wikidata Q3306's own inception statement lists 25 August 1519 instead -- the two-independent-language-Wikipedia date is used here",
      "ordinanceId": "panama-city.founding-1519-08-15"
    }
  },
  {
    "objectApiName": "PanPanamaCityDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/datascript-tx.edn#item[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/datascript-tx.edn#item[2]",
      "ordinanceKind": ":national-act",
      "ordinanceMunicipality": "panama-city",
      "ordinanceRetrievedAt": "2026-09-01",
      "ordinanceCountry": "PAN",
      "ordinanceUrl": "https://s3-legispan.asamblea.gob.pa/legispan/NORMAS/1970/1973/LEY/Administrador%20Legispan_17458_1973_10_24_CONSEJO%20NACIONAL%20DE%20LEGISLACION_105.pdf",
      "ordinanceGazette": "Gaceta Oficial 17458, publicada el 24-10-1973",
      "ordinanceNumber": "Ley N.° 105 de 1973",
      "ordinanceEnactedDate": "1973-10-08",
      "ordinanceUrlProvenance": ":official-legispan-asamblea-gob-pa",
      "ordinanceUrlVerifiedPhrase": "SE ORGANIZAN LAS JUNTAS COMUNALES Y SE SEÑALAN SUS FUNCIONES",
      "ordinanceTopic": "[\":governance\"]",
      "ordinanceTitle": "Ley N.° 105, de 8 de octubre de 1973 -- develops articles 224 and 225 of the Constitution, organises the Juntas Comunales and states their functions. Companion to Ley 106: the corregimiento-level tier of the same municipal regime, published in the same Gaceta",
      "ordinanceId": "panama-city.ley-105-1973-juntas-comunales"
    }
  },
  {
    "objectApiName": "PanPanamaCityDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/datascript-tx.edn#item[3]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/datascript-tx.edn#item[3]",
      "ordinanceKind": ":national-act",
      "ordinanceMunicipality": "panama-city",
      "ordinanceRetrievedAt": "2026-09-01",
      "ordinanceCountry": "PAN",
      "ordinanceUrl": "https://s3-legispan.asamblea.gob.pa/legispan/NORMAS/1980/1984/LEY/Administrador%20Legispan_20214_1984_12_29_CONSEJO%20NACIONAL%20DE%20LEGISLACION_52.pdf",
      "ordinanceGazette": "Gaceta Oficial 20214, publicada el 29-12-1984",
      "ordinanceNumber": "Ley N.° 52 de 1984",
      "ordinanceEnactedDate": "1984-12-12",
      "ordinanceUrlProvenance": ":official-legispan-asamblea-gob-pa",
      "ordinanceUrlVerifiedPhrase": "POR LA CUAL SE REFORMA LA LEY Nº 106 DE 8 DE OCTUBRE DE 1973",
      "ordinanceTopic": "[\":governance\"]",
      "ordinanceTitle": "Ley N.° 52, de 12 de diciembre de 1984 -- reforms Ley 106 de 1973. Per the Procuraduría's record, it reformed Ley 106 so that each Distrito has a corporation named the Consejo Municipal, made up of the Representantes de Corregimientos elected within that Distrito",
      "ordinanceId": "panama-city.ley-52-1984-reforma-ley-106"
    }
  },
  {
    "objectApiName": "PanPanamaCityDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/datascript-tx.edn#item[4]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/datascript-tx.edn#item[4]",
      "ordinanceKind": ":national-act",
      "ordinanceMunicipality": "panama-city",
      "ordinanceRetrievedAt": "2026-09-01",
      "ordinanceCountry": "PAN",
      "ordinanceUrl": "https://infojuridica.procuraduria-admon.gob.pa/norma_screen.php?numsec=41814",
      "ordinanceGazette": "Gaceta Oficial 26314, publicada el 30-06-2009",
      "ordinanceNumber": "Ley 37 de 2009",
      "ordinanceEnactedDate": "2009-06-29",
      "ordinanceUrlProvenance": ":official-infojuridica-procuraduria-admon-gob-pa",
      "ordinanceUrlVerifiedPhrase": "QUE DESCENTRALIZA LA ADMINISTRACION PUBLICA",
      "ordinanceTopic": "[\":governance\"]",
      "ordinanceTitle": "Ley 37, de 29 de junio de 2009, Que descentraliza la Administración Pública -- develops Título VIII of the Constitution by transferring administrative, economic, political and social competences from the Executive to the municipios. Amends articles 35, 40, 65, 108 and 109 of Ley 106 de 1973",
      "ordinanceId": "panama-city.ley-37-2009-descentralizacion"
    }
  },
  {
    "objectApiName": "PanPanamaCityDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/datascript-tx.edn#item[5]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/datascript-tx.edn#item[5]",
      "ordinanceKind": ":national-act",
      "ordinanceMunicipality": "panama-city",
      "ordinanceRetrievedAt": "2026-09-01",
      "ordinanceCountry": "PAN",
      "ordinanceUrl": "https://s3-legispan.asamblea.gob.pa/legispan/NORMAS/2010/2015/LEY/Administrador%20Legispan_27901-A_2015_10_30_ASAMBLEA%20NACIONAL_66.pdf",
      "ordinanceGazette": "Gaceta Oficial 27901-A, publicada el 30-10-2015",
      "ordinanceNumber": "Ley 66 de 2015",
      "ordinanceEnactedDate": "2015-10-29",
      "ordinanceUrlProvenance": ":official-legispan-asamblea-gob-pa",
      "ordinanceUrlVerifiedPhrase": "QUE REFORMA LA LEY 37 DE 2009, QUE DESCENTRALIZA LA ADMINISTRACION PUBLICA",
      "ordinanceTopic": "[\":governance\",\":taxation\"]",
      "ordinanceTitle": "Ley 66, de 29 de octubre de 2015 -- reforms Ley 37 de 2009 and, per the Procuraduría's record, modifies articles 17 and 118, adds article 77-A and repeals numeral 5 of article 21 of Ley 106 de 1973; also modifies article 770 of the Código Fiscal",
      "ordinanceId": "panama-city.ley-66-2015-reforma-ley-37"
    }
  },
  {
    "objectApiName": "PanPanamaCityDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/datascript-tx.edn#item[6]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/datascript-tx.edn#item[6]",
      "ordinanceKind": ":national-act",
      "ordinanceMunicipality": "panama-city",
      "ordinanceRetrievedAt": "2026-09-01",
      "ordinanceCountry": "PAN",
      "ordinanceUrl": "https://infojuridica.procuraduria-admon.gob.pa/norma_screen.php?numsec=59282",
      "ordinanceGazette": "Gaceta Oficial 29682-B, publicada el 14-12-2022",
      "ordinanceNumber": "Ley 349 de 2022",
      "ordinanceEnactedDate": "2022-12-14",
      "ordinanceUrlProvenance": ":official-infojuridica-procuraduria-admon-gob-pa",
      "ordinanceUrlVerifiedPhrase": "RESPECTO A LAS CONTRATACIONES MENORES EN LOS MUNICIPIOS",
      "ordinanceTopic": "[\":governance\",\":procurement\"]",
      "ordinanceTitle": "Ley 349, de 14 de diciembre de 2022 -- reforms Ley 106 de 1973 on minor procurement (contrataciones menores) in municipios, juntas comunales and consejos provinciales y comarcales. In force 1 January 2023",
      "ordinanceId": "panama-city.ley-349-2022-contrataciones-menores"
    }
  },
  {
    "objectApiName": "PanPanamaCityDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/datascript-tx.edn#item[7]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/datascript-tx.edn#item[7]",
      "ordinanceKind": ":national-act",
      "ordinanceMunicipality": "panama-city",
      "ordinanceRetrievedAt": "2026-09-01",
      "ordinanceCountry": "PAN",
      "ordinanceUrl": "https://infojuridica.procuraduria-admon.gob.pa/norma_screen.php?numsec=67360",
      "ordinanceGazette": "Gaceta Oficial 30513, publicada el 28-04-2026",
      "ordinanceNumber": "Ley 520 de 2026",
      "ordinanceEnactedDate": "2026-04-27",
      "ordinanceUrlProvenance": ":official-infojuridica-procuraduria-admon-gob-pa",
      "ordinanceUrlVerifiedPhrase": "QUE REFORMA LA LEY 105 DE 1973, QUE ORGANIZA LAS JUNTAS COMUNALES, Y LA LEY 106 DE 1973",
      "ordinanceTopic": "[\":governance\"]",
      "ordinanceTitle": "Ley 520, de 27 de abril de 2026 -- reforms Ley 105 de 1973 and Ley 106 de 1973, adding a 'Deber de Transición Ordenada' (articles 68-A to 68-E of Ley 106, articles 17-A to 17-E of Ley 105) and modifying article 31 of Ley 37 de 2009. In force 29 April 2026 -- the most recent amendment to the municipal regime, and eleven weeks older than this catalog's first version",
      "ordinanceId": "panama-city.ley-520-2026-transicion-ordenada"
    }
  },
  {
    "objectApiName": "PanPanamaCityDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/datascript-tx.edn#item[8]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/datascript-tx.edn#item[8]",
      "ordinanceKind": ":municipal-regulation",
      "ordinanceMunicipality": "panama-city",
      "ordinanceRetrievedAt": "2026-09-01",
      "ordinanceCountry": "PAN",
      "ordinanceUrl": "https://infojuridica.procuraduria-admon.gob.pa/norma_screen.php?numsec=18039",
      "ordinanceGazette": "Gaceta Oficial 18981, publicada el 04-01-1980",
      "ordinanceNumber": "Acuerdo N.° 35 de 1979",
      "ordinanceEnactedDate": "1979-12-11",
      "ordinanceUrlProvenance": ":official-infojuridica-procuraduria-admon-gob-pa",
      "ordinanceUrlVerifiedPhrase": "POR EL CUAL SE ESTABLECE EL NUEVO REGIMEN IMPOSITIVO DEL MUNICIPIO",
      "ordinanceTopic": "[\":taxation\"]",
      "ordinanceTitle": "Acuerdo Municipal N.° 35, de 11 de diciembre de 1979 -- establishes the municipality's tax regime (nuevo régimen impositivo del Municipio). The Concejo Municipal de Panamá's own revenue instrument, adopted under the taxing power Ley 106 de 1973 confers",
      "ordinanceId": "panama-city.acuerdo-35-1979-regimen-impositivo"
    }
  },
  {
    "objectApiName": "PanPanamaCityDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/datascript-tx.edn#item[9]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/datascript-tx.edn#item[9]",
      "ordinanceKind": ":municipal-regulation",
      "ordinanceMunicipality": "panama-city",
      "ordinanceRetrievedAt": "2026-09-01",
      "ordinanceCountry": "PAN",
      "ordinanceUrl": "https://infojuridica.procuraduria-admon.gob.pa/norma_screen.php?numsec=14453",
      "ordinanceGazette": "Gaceta Oficial 16326, publicada el 25-03-1969",
      "ordinanceNumber": "Acuerdo N.° 93 de 1968",
      "ordinanceEnactedDate": "1968-12-23",
      "ordinanceUrlProvenance": ":official-infojuridica-procuraduria-admon-gob-pa",
      "ordinanceUrlVerifiedPhrase": "POR EL CUAL SE CREA UNA TASA DE ADMINISTRACION POR LOS DOCUMENTOS QUE EXPIDAN LAS AUTORIDADES MUNICIPALES",
      "ordinanceTopic": "[\":taxation\"]",
      "ordinanceTitle": "Acuerdo Municipal N.° 93, de 23 de diciembre de 1968 -- creates an administration fee (tasa de administración) on documents issued by municipal authorities at a party's request",
      "ordinanceId": "panama-city.acuerdo-93-1968-tasa-documentos"
    }
  },
  {
    "objectApiName": "PanPanamaCityDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/datascript-tx.edn#item[10]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/datascript-tx.edn#item[10]",
      "ordinanceKind": ":municipal-regulation",
      "ordinanceMunicipality": "panama-city",
      "ordinanceRetrievedAt": "2026-09-01",
      "ordinanceCountry": "PAN",
      "ordinanceUrl": "https://infojuridica.procuraduria-admon.gob.pa/norma_screen.php?numsec=26867",
      "ordinanceGazette": "Gaceta Oficial 22849, publicada el 17-08-1995",
      "ordinanceNumber": "Acuerdo N.° 111 de 1995",
      "ordinanceEnactedDate": "1995-08-01",
      "ordinanceUrlProvenance": ":official-infojuridica-procuraduria-admon-gob-pa",
      "ordinanceUrlVerifiedPhrase": "POR MEDIO DEL CUAL SE CREA LA GACETA MUNICIPAL Y SE REGULA SU FUNCIONAMIENTO",
      "ordinanceTopic": "[\":governance\",\":information-disclosure\",\":transparency\"]",
      "ordinanceTitle": "Acuerdo Municipal N.° 111, de 1 de agosto de 1995 -- creates the Gaceta Municipal and regulates its operation. The municipality's own publication vehicle: the instrument that determines where a Panama City acuerdo is published and therefore when it can be relied on",
      "ordinanceId": "panama-city.acuerdo-111-1995-gaceta-municipal"
    }
  },
  {
    "objectApiName": "PanPanamaCityDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/datascript-tx.edn#item[11]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/datascript-tx.edn#item[11]",
      "ordinanceKind": ":municipal-regulation",
      "ordinanceMunicipality": "panama-city",
      "ordinanceRetrievedAt": "2026-09-01",
      "ordinanceCountry": "PAN",
      "ordinanceUrl": "https://infojuridica.procuraduria-admon.gob.pa/norma_screen.php?numsec=38714",
      "ordinanceGazette": "Gaceta Oficial 25987, publicada el 27-02-2008",
      "ordinanceNumber": "Acuerdo N.° 11 de 2008",
      "ordinanceEnactedDate": "2008-01-29",
      "ordinanceUrlProvenance": ":official-infojuridica-procuraduria-admon-gob-pa",
      "ordinanceUrlVerifiedPhrase": "REGLAMENTA TODAS LAS ACTIVIDADES DENTRO DE LOS MERCADOS PUBLICOS MUNICIPALES",
      "ordinanceTopic": "[\":licensing\",\":public-markets\"]",
      "ordinanceTitle": "Acuerdo Municipal N.° 11, de 29 de enero de 2008 -- the Concejo Municipal de Panamá regulates all activity within the municipal public markets and adopts other measures and procedures",
      "ordinanceId": "panama-city.acuerdo-11-2008-mercados-publicos"
    }
  },
  {
    "objectApiName": "PanPanamaCityDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/datascript-tx.edn#item[12]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::skills/knowledge/municipal-ordinance-knowledge/references/municipality/pan-panama-city/datascript-tx.edn#item[12]",
      "ordinanceKind": ":municipal-plan",
      "ordinanceMunicipality": "panama-city",
      "ordinanceRetrievedAt": "2026-09-01",
      "ordinanceCountry": "PAN",
      "ordinanceUrl": "https://infojuridica.procuraduria-admon.gob.pa/norma_screen.php?numsec=52094",
      "ordinanceGazette": "Gaceta Oficial 28524-A, publicada el 14-05-2018",
      "ordinanceNumber": "Acuerdo N.° 94 de 2018",
      "ordinanceEnactedDate": "2018-04-04",
      "ordinanceUrlProvenance": ":official-infojuridica-procuraduria-admon-gob-pa",
      "ordinanceUrlVerifiedPhrase": "SE APRUEBA EL PLAN PARCIAL DE ORDENAMIENTO TERRITORIAL DEL CORREGIMIENTO DE SAN FRANCISCO",
      "ordinanceTopic": "[\":urban-planning\",\":zoning\"]",
      "ordinanceTitle": "Acuerdo Municipal N.° 94, de 4 de abril de 2018 -- approves the Plan Parcial de Ordenamiento Territorial for the corregimiento of San Francisco, Distrito y Provincia de Panamá. Binding land-use planning for one corregimiento, not the whole distrito",
      "ordinanceId": "panama-city.acuerdo-94-2018-pot-san-francisco"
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
              "name": "kind",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "national-act"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "municipality",
              "ns": "ordinance"
            },
            "panama-city"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "ordinance"
            },
            "2026-09-01"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "ordinance"
            },
            "PAN"
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "ordinance"
            },
            "https://s3-legispan.asamblea.gob.pa/legispan/NORMAS/1970/1973/LEY/Administrador%20Legispan_17458_1973_10_24_CONSEJO%20NACIONAL%20DE%20LEGISLACION_106.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "gazette",
              "ns": "ordinance"
            },
            "Gaceta Oficial 17458, publicada el 24-10-1973"
          ],
          [
            {
              "$edn": "kw",
              "name": "number",
              "ns": "ordinance"
            },
            "Ley N.° 106 de 1973"
          ],
          [
            {
              "$edn": "kw",
              "name": "enacted-date",
              "ns": "ordinance"
            },
            "1973-10-08"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "official-legispan-asamblea-gob-pa"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url-verified-phrase",
              "ns": "ordinance"
            },
            "Titulo: SOBRE REGIMEN MUNICIPAL."
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "ordinance"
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
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "ordinance"
            },
            "Ley N.° 106, de 8 de octubre de 1973, Sobre Régimen Municipal -- the framework law for Panamanian municipalities. NOT the standing text on its own: amended by Ley 52 de 1984, Ley 37 de 2009, Ley 66 de 2015, Ley 349 de 2022 and Ley 520 de 2026, all of which are separate entries in this catalog"
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "ordinance"
            },
            "panama-city.ley-106-1973-regimen-municipal"
          ]
        ],
        "defaultNs": "ordinance"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "local-act"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "municipality",
              "ns": "ordinance"
            },
            "panama-city"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "ordinance"
            },
            "2026-09-01"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "ordinance"
            },
            "PAN"
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "ordinance"
            },
            "https://es.wikipedia.org/wiki/Ciudad_de_Panam%C3%A1"
          ],
          [
            {
              "$edn": "kw",
              "name": "number",
              "ns": "ordinance"
            },
            "1519"
          ],
          [
            {
              "$edn": "kw",
              "name": "enacted-date",
              "ns": "ordinance"
            },
            "1519-08-15"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "wikipedia-corroborated"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url-verified-phrase",
              "ns": "ordinance"
            },
            "La ciudad fue fundada el 15 de agosto de 1519 con una población de cien habitantes"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "ordinance"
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
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "ordinance"
            },
            "Panama City founded 15 August 1519 by Pedro Arias Dávila (population of 100), corroborated by both en.wikipedia.org and es.wikipedia.org; NOTE: Wikidata Q3306's own inception statement lists 25 August 1519 instead -- the two-independent-language-Wikipedia date is used here"
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "ordinance"
            },
            "panama-city.founding-1519-08-15"
          ]
        ],
        "defaultNs": "ordinance"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "national-act"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "municipality",
              "ns": "ordinance"
            },
            "panama-city"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "ordinance"
            },
            "2026-09-01"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "ordinance"
            },
            "PAN"
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "ordinance"
            },
            "https://s3-legispan.asamblea.gob.pa/legispan/NORMAS/1970/1973/LEY/Administrador%20Legispan_17458_1973_10_24_CONSEJO%20NACIONAL%20DE%20LEGISLACION_105.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "gazette",
              "ns": "ordinance"
            },
            "Gaceta Oficial 17458, publicada el 24-10-1973"
          ],
          [
            {
              "$edn": "kw",
              "name": "number",
              "ns": "ordinance"
            },
            "Ley N.° 105 de 1973"
          ],
          [
            {
              "$edn": "kw",
              "name": "enacted-date",
              "ns": "ordinance"
            },
            "1973-10-08"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "official-legispan-asamblea-gob-pa"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url-verified-phrase",
              "ns": "ordinance"
            },
            "SE ORGANIZAN LAS JUNTAS COMUNALES Y SE SEÑALAN SUS FUNCIONES"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "ordinance"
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
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "ordinance"
            },
            "Ley N.° 105, de 8 de octubre de 1973 -- develops articles 224 and 225 of the Constitution, organises the Juntas Comunales and states their functions. Companion to Ley 106: the corregimiento-level tier of the same municipal regime, published in the same Gaceta"
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "ordinance"
            },
            "panama-city.ley-105-1973-juntas-comunales"
          ]
        ],
        "defaultNs": "ordinance"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "national-act"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "municipality",
              "ns": "ordinance"
            },
            "panama-city"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "ordinance"
            },
            "2026-09-01"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "ordinance"
            },
            "PAN"
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "ordinance"
            },
            "https://s3-legispan.asamblea.gob.pa/legispan/NORMAS/1980/1984/LEY/Administrador%20Legispan_20214_1984_12_29_CONSEJO%20NACIONAL%20DE%20LEGISLACION_52.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "gazette",
              "ns": "ordinance"
            },
            "Gaceta Oficial 20214, publicada el 29-12-1984"
          ],
          [
            {
              "$edn": "kw",
              "name": "number",
              "ns": "ordinance"
            },
            "Ley N.° 52 de 1984"
          ],
          [
            {
              "$edn": "kw",
              "name": "enacted-date",
              "ns": "ordinance"
            },
            "1984-12-12"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "official-legispan-asamblea-gob-pa"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url-verified-phrase",
              "ns": "ordinance"
            },
            "POR LA CUAL SE REFORMA LA LEY Nº 106 DE 8 DE OCTUBRE DE 1973"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "ordinance"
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
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "ordinance"
            },
            "Ley N.° 52, de 12 de diciembre de 1984 -- reforms Ley 106 de 1973. Per the Procuraduría's record, it reformed Ley 106 so that each Distrito has a corporation named the Consejo Municipal, made up of the Representantes de Corregimientos elected within that Distrito"
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "ordinance"
            },
            "panama-city.ley-52-1984-reforma-ley-106"
          ]
        ],
        "defaultNs": "ordinance"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "national-act"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "municipality",
              "ns": "ordinance"
            },
            "panama-city"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "ordinance"
            },
            "2026-09-01"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "ordinance"
            },
            "PAN"
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "ordinance"
            },
            "https://infojuridica.procuraduria-admon.gob.pa/norma_screen.php?numsec=41814"
          ],
          [
            {
              "$edn": "kw",
              "name": "gazette",
              "ns": "ordinance"
            },
            "Gaceta Oficial 26314, publicada el 30-06-2009"
          ],
          [
            {
              "$edn": "kw",
              "name": "number",
              "ns": "ordinance"
            },
            "Ley 37 de 2009"
          ],
          [
            {
              "$edn": "kw",
              "name": "enacted-date",
              "ns": "ordinance"
            },
            "2009-06-29"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "official-infojuridica-procuraduria-admon-gob-pa"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url-verified-phrase",
              "ns": "ordinance"
            },
            "QUE DESCENTRALIZA LA ADMINISTRACION PUBLICA"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "ordinance"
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
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "ordinance"
            },
            "Ley 37, de 29 de junio de 2009, Que descentraliza la Administración Pública -- develops Título VIII of the Constitution by transferring administrative, economic, political and social competences from the Executive to the municipios. Amends articles 35, 40, 65, 108 and 109 of Ley 106 de 1973"
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "ordinance"
            },
            "panama-city.ley-37-2009-descentralizacion"
          ]
        ],
        "defaultNs": "ordinance"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "national-act"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "municipality",
              "ns": "ordinance"
            },
            "panama-city"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "ordinance"
            },
            "2026-09-01"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "ordinance"
            },
            "PAN"
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "ordinance"
            },
            "https://s3-legispan.asamblea.gob.pa/legispan/NORMAS/2010/2015/LEY/Administrador%20Legispan_27901-A_2015_10_30_ASAMBLEA%20NACIONAL_66.pdf"
          ],
          [
            {
              "$edn": "kw",
              "name": "gazette",
              "ns": "ordinance"
            },
            "Gaceta Oficial 27901-A, publicada el 30-10-2015"
          ],
          [
            {
              "$edn": "kw",
              "name": "number",
              "ns": "ordinance"
            },
            "Ley 66 de 2015"
          ],
          [
            {
              "$edn": "kw",
              "name": "enacted-date",
              "ns": "ordinance"
            },
            "2015-10-29"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "official-legispan-asamblea-gob-pa"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url-verified-phrase",
              "ns": "ordinance"
            },
            "QUE REFORMA LA LEY 37 DE 2009, QUE DESCENTRALIZA LA ADMINISTRACION PUBLICA"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "ordinance"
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
                  "name": "taxation"
                }
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "ordinance"
            },
            "Ley 66, de 29 de octubre de 2015 -- reforms Ley 37 de 2009 and, per the Procuraduría's record, modifies articles 17 and 118, adds article 77-A and repeals numeral 5 of article 21 of Ley 106 de 1973; also modifies article 770 of the Código Fiscal"
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "ordinance"
            },
            "panama-city.ley-66-2015-reforma-ley-37"
          ]
        ],
        "defaultNs": "ordinance"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "national-act"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "municipality",
              "ns": "ordinance"
            },
            "panama-city"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "ordinance"
            },
            "2026-09-01"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "ordinance"
            },
            "PAN"
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "ordinance"
            },
            "https://infojuridica.procuraduria-admon.gob.pa/norma_screen.php?numsec=59282"
          ],
          [
            {
              "$edn": "kw",
              "name": "gazette",
              "ns": "ordinance"
            },
            "Gaceta Oficial 29682-B, publicada el 14-12-2022"
          ],
          [
            {
              "$edn": "kw",
              "name": "number",
              "ns": "ordinance"
            },
            "Ley 349 de 2022"
          ],
          [
            {
              "$edn": "kw",
              "name": "enacted-date",
              "ns": "ordinance"
            },
            "2022-12-14"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "official-infojuridica-procuraduria-admon-gob-pa"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url-verified-phrase",
              "ns": "ordinance"
            },
            "RESPECTO A LAS CONTRATACIONES MENORES EN LOS MUNICIPIOS"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "ordinance"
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
                  "name": "procurement"
                }
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "ordinance"
            },
            "Ley 349, de 14 de diciembre de 2022 -- reforms Ley 106 de 1973 on minor procurement (contrataciones menores) in municipios, juntas comunales and consejos provinciales y comarcales. In force 1 January 2023"
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "ordinance"
            },
            "panama-city.ley-349-2022-contrataciones-menores"
          ]
        ],
        "defaultNs": "ordinance"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "national-act"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "municipality",
              "ns": "ordinance"
            },
            "panama-city"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "ordinance"
            },
            "2026-09-01"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "ordinance"
            },
            "PAN"
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "ordinance"
            },
            "https://infojuridica.procuraduria-admon.gob.pa/norma_screen.php?numsec=67360"
          ],
          [
            {
              "$edn": "kw",
              "name": "gazette",
              "ns": "ordinance"
            },
            "Gaceta Oficial 30513, publicada el 28-04-2026"
          ],
          [
            {
              "$edn": "kw",
              "name": "number",
              "ns": "ordinance"
            },
            "Ley 520 de 2026"
          ],
          [
            {
              "$edn": "kw",
              "name": "enacted-date",
              "ns": "ordinance"
            },
            "2026-04-27"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "official-infojuridica-procuraduria-admon-gob-pa"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url-verified-phrase",
              "ns": "ordinance"
            },
            "QUE REFORMA LA LEY 105 DE 1973, QUE ORGANIZA LAS JUNTAS COMUNALES, Y LA LEY 106 DE 1973"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "ordinance"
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
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "ordinance"
            },
            "Ley 520, de 27 de abril de 2026 -- reforms Ley 105 de 1973 and Ley 106 de 1973, adding a 'Deber de Transición Ordenada' (articles 68-A to 68-E of Ley 106, articles 17-A to 17-E of Ley 105) and modifying article 31 of Ley 37 de 2009. In force 29 April 2026 -- the most recent amendment to the municipal regime, and eleven weeks older than this catalog's first version"
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "ordinance"
            },
            "panama-city.ley-520-2026-transicion-ordenada"
          ]
        ],
        "defaultNs": "ordinance"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "municipal-regulation"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "municipality",
              "ns": "ordinance"
            },
            "panama-city"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "ordinance"
            },
            "2026-09-01"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "ordinance"
            },
            "PAN"
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "ordinance"
            },
            "https://infojuridica.procuraduria-admon.gob.pa/norma_screen.php?numsec=18039"
          ],
          [
            {
              "$edn": "kw",
              "name": "gazette",
              "ns": "ordinance"
            },
            "Gaceta Oficial 18981, publicada el 04-01-1980"
          ],
          [
            {
              "$edn": "kw",
              "name": "number",
              "ns": "ordinance"
            },
            "Acuerdo N.° 35 de 1979"
          ],
          [
            {
              "$edn": "kw",
              "name": "enacted-date",
              "ns": "ordinance"
            },
            "1979-12-11"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "official-infojuridica-procuraduria-admon-gob-pa"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url-verified-phrase",
              "ns": "ordinance"
            },
            "POR EL CUAL SE ESTABLECE EL NUEVO REGIMEN IMPOSITIVO DEL MUNICIPIO"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "ordinance"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "name": "taxation"
                }
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "ordinance"
            },
            "Acuerdo Municipal N.° 35, de 11 de diciembre de 1979 -- establishes the municipality's tax regime (nuevo régimen impositivo del Municipio). The Concejo Municipal de Panamá's own revenue instrument, adopted under the taxing power Ley 106 de 1973 confers"
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "ordinance"
            },
            "panama-city.acuerdo-35-1979-regimen-impositivo"
          ]
        ],
        "defaultNs": "ordinance"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "municipal-regulation"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "municipality",
              "ns": "ordinance"
            },
            "panama-city"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "ordinance"
            },
            "2026-09-01"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "ordinance"
            },
            "PAN"
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "ordinance"
            },
            "https://infojuridica.procuraduria-admon.gob.pa/norma_screen.php?numsec=14453"
          ],
          [
            {
              "$edn": "kw",
              "name": "gazette",
              "ns": "ordinance"
            },
            "Gaceta Oficial 16326, publicada el 25-03-1969"
          ],
          [
            {
              "$edn": "kw",
              "name": "number",
              "ns": "ordinance"
            },
            "Acuerdo N.° 93 de 1968"
          ],
          [
            {
              "$edn": "kw",
              "name": "enacted-date",
              "ns": "ordinance"
            },
            "1968-12-23"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "official-infojuridica-procuraduria-admon-gob-pa"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url-verified-phrase",
              "ns": "ordinance"
            },
            "POR EL CUAL SE CREA UNA TASA DE ADMINISTRACION POR LOS DOCUMENTOS QUE EXPIDAN LAS AUTORIDADES MUNICIPALES"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "ordinance"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "name": "taxation"
                }
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "ordinance"
            },
            "Acuerdo Municipal N.° 93, de 23 de diciembre de 1968 -- creates an administration fee (tasa de administración) on documents issued by municipal authorities at a party's request"
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "ordinance"
            },
            "panama-city.acuerdo-93-1968-tasa-documentos"
          ]
        ],
        "defaultNs": "ordinance"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "municipal-regulation"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "municipality",
              "ns": "ordinance"
            },
            "panama-city"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "ordinance"
            },
            "2026-09-01"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "ordinance"
            },
            "PAN"
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "ordinance"
            },
            "https://infojuridica.procuraduria-admon.gob.pa/norma_screen.php?numsec=26867"
          ],
          [
            {
              "$edn": "kw",
              "name": "gazette",
              "ns": "ordinance"
            },
            "Gaceta Oficial 22849, publicada el 17-08-1995"
          ],
          [
            {
              "$edn": "kw",
              "name": "number",
              "ns": "ordinance"
            },
            "Acuerdo N.° 111 de 1995"
          ],
          [
            {
              "$edn": "kw",
              "name": "enacted-date",
              "ns": "ordinance"
            },
            "1995-08-01"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "official-infojuridica-procuraduria-admon-gob-pa"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url-verified-phrase",
              "ns": "ordinance"
            },
            "POR MEDIO DEL CUAL SE CREA LA GACETA MUNICIPAL Y SE REGULA SU FUNCIONAMIENTO"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "ordinance"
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
                  "name": "information-disclosure"
                },
                {
                  "$edn": "kw",
                  "name": "transparency"
                }
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "ordinance"
            },
            "Acuerdo Municipal N.° 111, de 1 de agosto de 1995 -- creates the Gaceta Municipal and regulates its operation. The municipality's own publication vehicle: the instrument that determines where a Panama City acuerdo is published and therefore when it can be relied on"
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "ordinance"
            },
            "panama-city.acuerdo-111-1995-gaceta-municipal"
          ]
        ],
        "defaultNs": "ordinance"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "municipal-regulation"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "municipality",
              "ns": "ordinance"
            },
            "panama-city"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "ordinance"
            },
            "2026-09-01"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "ordinance"
            },
            "PAN"
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "ordinance"
            },
            "https://infojuridica.procuraduria-admon.gob.pa/norma_screen.php?numsec=38714"
          ],
          [
            {
              "$edn": "kw",
              "name": "gazette",
              "ns": "ordinance"
            },
            "Gaceta Oficial 25987, publicada el 27-02-2008"
          ],
          [
            {
              "$edn": "kw",
              "name": "number",
              "ns": "ordinance"
            },
            "Acuerdo N.° 11 de 2008"
          ],
          [
            {
              "$edn": "kw",
              "name": "enacted-date",
              "ns": "ordinance"
            },
            "2008-01-29"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "official-infojuridica-procuraduria-admon-gob-pa"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url-verified-phrase",
              "ns": "ordinance"
            },
            "REGLAMENTA TODAS LAS ACTIVIDADES DENTRO DE LOS MERCADOS PUBLICOS MUNICIPALES"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "ordinance"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "name": "licensing"
                },
                {
                  "$edn": "kw",
                  "name": "public-markets"
                }
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "ordinance"
            },
            "Acuerdo Municipal N.° 11, de 29 de enero de 2008 -- the Concejo Municipal de Panamá regulates all activity within the municipal public markets and adopts other measures and procedures"
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "ordinance"
            },
            "panama-city.acuerdo-11-2008-mercados-publicos"
          ]
        ],
        "defaultNs": "ordinance"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "municipal-plan"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "municipality",
              "ns": "ordinance"
            },
            "panama-city"
          ],
          [
            {
              "$edn": "kw",
              "name": "retrieved-at",
              "ns": "ordinance"
            },
            "2026-09-01"
          ],
          [
            {
              "$edn": "kw",
              "name": "country",
              "ns": "ordinance"
            },
            "PAN"
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "ordinance"
            },
            "https://infojuridica.procuraduria-admon.gob.pa/norma_screen.php?numsec=52094"
          ],
          [
            {
              "$edn": "kw",
              "name": "gazette",
              "ns": "ordinance"
            },
            "Gaceta Oficial 28524-A, publicada el 14-05-2018"
          ],
          [
            {
              "$edn": "kw",
              "name": "number",
              "ns": "ordinance"
            },
            "Acuerdo N.° 94 de 2018"
          ],
          [
            {
              "$edn": "kw",
              "name": "enacted-date",
              "ns": "ordinance"
            },
            "2018-04-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "ordinance"
            },
            {
              "$edn": "kw",
              "name": "official-infojuridica-procuraduria-admon-gob-pa"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url-verified-phrase",
              "ns": "ordinance"
            },
            "SE APRUEBA EL PLAN PARCIAL DE ORDENAMIENTO TERRITORIAL DEL CORREGIMIENTO DE SAN FRANCISCO"
          ],
          [
            {
              "$edn": "kw",
              "name": "topic",
              "ns": "ordinance"
            },
            {
              "$edn": "vec",
              "items": [
                {
                  "$edn": "kw",
                  "name": "urban-planning"
                },
                {
                  "$edn": "kw",
                  "name": "zoning"
                }
              ]
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "ordinance"
            },
            "Acuerdo Municipal N.° 94, de 4 de abril de 2018 -- approves the Plan Parcial de Ordenamiento Territorial for the corregimiento of San Francisco, Distrito y Provincia de Panamá. Binding land-use planning for one corregimiento, not the whole distrito"
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "ordinance"
            },
            "panama-city.acuerdo-94-2018-pot-san-francisco"
          ]
        ],
        "defaultNs": "ordinance"
      }
    ]
  }
] as const;
