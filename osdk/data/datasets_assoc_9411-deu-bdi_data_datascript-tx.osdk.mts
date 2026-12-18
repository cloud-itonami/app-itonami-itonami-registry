// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-itonami-registry :: datasets/assoc/9411-deu-bdi/data/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-itonami-registry",
  "relativePath": "datasets/assoc/9411-deu-bdi/data/datascript-tx.edn",
  "sourceSha256": "f3de242b26569660e6a68662f6b87cf8e76904672780144c1d2372c1e59f6067",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T16:52:48.340Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "DataDatascriptTxEntry55"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":association-rule/association",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "association",
    "osdkProperty": "associationRuleAssociation",
    "occurrences": 16
  },
  {
    "ednKey": ":association-rule/corroborating-provenance",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "corroborating-provenance",
    "osdkProperty": "associationRuleCorroboratingProvenance",
    "occurrences": 3
  },
  {
    "ednKey": ":association-rule/corroborating-quote",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "corroborating-quote",
    "osdkProperty": "associationRuleCorroboratingQuote",
    "occurrences": 3
  },
  {
    "ednKey": ":association-rule/corroborating-url",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "corroborating-url",
    "osdkProperty": "associationRuleCorroboratingUrl",
    "occurrences": 3
  },
  {
    "ednKey": ":association-rule/country",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "country",
    "osdkProperty": "associationRuleCountry",
    "occurrences": 16
  },
  {
    "ednKey": ":association-rule/date-basis",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "date-basis",
    "osdkProperty": "associationRuleDateBasis",
    "occurrences": 7
  },
  {
    "ednKey": ":association-rule/date-not-narrowed-because",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "date-not-narrowed-because",
    "osdkProperty": "associationRuleDateNotNarrowedBecause",
    "occurrences": 2
  },
  {
    "ednKey": ":association-rule/date-unknown-because",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "date-unknown-because",
    "osdkProperty": "associationRuleDateUnknownBecause",
    "occurrences": 9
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
    "occurrences": 16
  },
  {
    "ednKey": ":association-rule/isic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "isic",
    "osdkProperty": "associationRuleIsic",
    "occurrences": 16
  },
  {
    "ednKey": ":association-rule/kind",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "kind",
    "osdkProperty": "associationRuleKind",
    "occurrences": 16
  },
  {
    "ednKey": ":association-rule/retrieved-at",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "retrieved-at",
    "osdkProperty": "associationRuleRetrievedAt",
    "occurrences": 16
  },
  {
    "ednKey": ":association-rule/source-quote",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "source-quote",
    "osdkProperty": "associationRuleSourceQuote",
    "occurrences": 16
  },
  {
    "ednKey": ":association-rule/title",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "title",
    "osdkProperty": "associationRuleTitle",
    "occurrences": 16
  },
  {
    "ednKey": ":association-rule/topic",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "topic",
    "osdkProperty": "associationRuleTopic",
    "occurrences": 16
  },
  {
    "ednKey": ":association-rule/url",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url",
    "osdkProperty": "associationRuleUrl",
    "occurrences": 16
  },
  {
    "ednKey": ":association-rule/url-provenance",
    "keyKind": "keyword",
    "namespace": "association-rule",
    "localName": "url-provenance",
    "osdkProperty": "associationRuleUrlProvenance",
    "occurrences": 16
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "DataDatascriptTxEntry55",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn#item[0]",
      "associationRuleId": "bdi.reichsstand-merger-1933-06-19",
      "associationRuleTitle": "BDI's Weimar-era predecessor was merged into the Reichsstand der Deutschen Industrie on 19 June 1933",
      "associationRuleAssociation": "bdi",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "DEU",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://de.wikipedia.org/wiki/Bundesverband_der_Deutschen_Industrie",
      "associationRuleUrlProvenance": ":wikipedia-corroborated",
      "associationRuleSourceQuote": "Dieser wurde in der Zeit des Nationalsozialismus am 19. Juni 1933 mit der Vereinigung Deutscher Arbeitgeberverbände am 19. Juni 1933 zum Reichsstand der Deutschen Industrie vereinigt.",
      "associationRuleEstablishedDate": "1933-06-19",
      "associationRuleDateBasis": ":in-quote",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleCorroboratingUrl": "",
      "associationRuleCorroboratingProvenance": "",
      "associationRuleCorroboratingQuote": "",
      "associationRuleDateUnknownBecause": "",
      "associationRuleDateNotNarrowedBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry55",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn#item[1]",
      "associationRuleId": "bdi.statute-approved-1949-07-01",
      "associationRuleTitle": "The Allied military government's representatives approved the statute for a future German industry-wide representation on 1 July 1949",
      "associationRuleAssociation": "bdi",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "DEU",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://de.wikipedia.org/wiki/Bundesverband_der_Deutschen_Industrie",
      "associationRuleUrlProvenance": ":wikipedia-corroborated",
      "associationRuleSourceQuote": "Am 1. Juli 1949 stimmten die Vertreter der Militärregierung der Satzung einer solchen Vertretung zu.",
      "associationRuleEstablishedDate": "1949-07-01",
      "associationRuleDateBasis": ":in-quote",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleCorroboratingUrl": "",
      "associationRuleCorroboratingProvenance": "",
      "associationRuleCorroboratingQuote": "",
      "associationRuleDateUnknownBecause": "",
      "associationRuleDateNotNarrowedBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry55",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn#item[2]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn#item[2]",
      "associationRuleId": "bdi.predecessor-founding-1949-10-19",
      "associationRuleTitle": "32 business associations and working groups founded BDI's direct predecessor, the Ausschuss für Wirtschaftsfragen der industriellen Verbände, on 19 October 1949",
      "associationRuleAssociation": "bdi",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "DEU",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://bdi.eu/en/the-bdi/verbandsgeschichte",
      "associationRuleUrlProvenance": ":official-bdi-eu",
      "associationRuleSourceQuote": "On 19 October 1949 representatives of 32 business associations and working groups founded the Ausschuss für Wirtschaftsfragen der industriellen Verbände / Committee for Economic Issues of the Industrial Associations at the Excelsior Hotel in Cologne.",
      "associationRuleEstablishedDate": "1949-10-19",
      "associationRuleDateBasis": ":in-quote",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleCorroboratingUrl": "https://de.wikipedia.org/wiki/Bundesverband_der_Deutschen_Industrie",
      "associationRuleCorroboratingProvenance": ":wikipedia-corroborated",
      "associationRuleCorroboratingQuote": "Am 19. Oktober 1949, nur eine Woche nach der Gründung des DGB, gründeten daraufhin Vertreter von 32 Wirtschaftsverbänden und Arbeitsgemeinschaften den Ausschuss für Wirtschaftsfragen der industriellen Verbände",
      "associationRuleDateUnknownBecause": "",
      "associationRuleDateNotNarrowedBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry55",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn#item[3]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn#item[3]",
      "associationRuleId": "bdi.renamed-weeks-after-founding",
      "associationRuleTitle": "BDI's own history page dates the rename from Ausschuss to BDI only as a few weeks after the founding",
      "associationRuleAssociation": "bdi",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "DEU",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://bdi.eu/en/the-bdi/verbandsgeschichte",
      "associationRuleUrlProvenance": ":official-bdi-eu",
      "associationRuleSourceQuote": "wurde nur wenige Wochen später in „BDI“ umbenannt",
      "associationRuleEstablishedDate": "",
      "associationRuleDateBasis": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleCorroboratingUrl": "",
      "associationRuleCorroboratingProvenance": "",
      "associationRuleCorroboratingQuote": "",
      "associationRuleDateUnknownBecause": ":official-page-says-only-a-few-weeks-later",
      "associationRuleDateNotNarrowedBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry55",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn#item[4]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn#item[4]",
      "associationRuleId": "bdi.renamed-beginning-of-1950",
      "associationRuleTitle": "The encyclopaedia places the rename to Bundesverband der Deutschen Industrie at the beginning of 1950, later than BDI's own few-weeks account",
      "associationRuleAssociation": "bdi",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "DEU",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://de.wikipedia.org/wiki/Bundesverband_der_Deutschen_Industrie",
      "associationRuleUrlProvenance": ":wikipedia-corroborated",
      "associationRuleSourceQuote": "Zu Beginn des Jahres 1950 wurde der Verein in Bundesverband der Deutschen Industrie umbenannt.",
      "associationRuleEstablishedDate": "1950",
      "associationRuleDateBasis": ":in-quote",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleCorroboratingUrl": "",
      "associationRuleCorroboratingProvenance": "",
      "associationRuleCorroboratingQuote": "",
      "associationRuleDateUnknownBecause": "",
      "associationRuleDateNotNarrowedBecause": ":source-says-only-the-beginning-of-the-year"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry55",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn#item[5]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn#item[5]",
      "associationRuleId": "bdi.cologne-headquarters-1950-1999",
      "associationRuleTitle": "BDI's headquarters stood in the Haus der Deutschen Industrie in Cologne between 1950 and 1999",
      "associationRuleAssociation": "bdi",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "DEU",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://de.wikipedia.org/wiki/Bundesverband_der_Deutschen_Industrie",
      "associationRuleUrlProvenance": ":wikipedia-corroborated",
      "associationRuleSourceQuote": "Zwischen 1950 und 1999 befand sich der Hauptsitz des BDI im Haus der Deutschen Industrie in Köln",
      "associationRuleEstablishedDate": "",
      "associationRuleDateBasis": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":contact\",\":governance\"]",
      "associationRuleCorroboratingUrl": "",
      "associationRuleCorroboratingProvenance": "",
      "associationRuleCorroboratingQuote": "",
      "associationRuleDateUnknownBecause": ":source-states-a-period-not-an-event-date",
      "associationRuleDateNotNarrowedBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry55",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn#item[6]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn#item[6]",
      "associationRuleId": "bdi.brussels-office-opened-2016-02",
      "associationRuleTitle": "BDI opened its new Brussels office in February 2016",
      "associationRuleAssociation": "bdi",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "DEU",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://bdi.eu/en/the-bdi/verbandsgeschichte",
      "associationRuleUrlProvenance": ":official-bdi-eu",
      "associationRuleSourceQuote": "When the BDI opened the new Brussels office in February 2016 it was primarily a completely new space.",
      "associationRuleEstablishedDate": "2016-02",
      "associationRuleDateBasis": ":in-quote",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":european-representation\"]",
      "associationRuleCorroboratingUrl": "",
      "associationRuleCorroboratingProvenance": "",
      "associationRuleCorroboratingQuote": "",
      "associationRuleDateUnknownBecause": "",
      "associationRuleDateNotNarrowedBecause": ":source-names-the-month-not-the-day"
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry55",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn#item[7]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn#item[7]",
      "associationRuleId": "bdi.president-leibinger-2025-01-01",
      "associationRuleTitle": "Peter Leibinger succeeded Siegfried Russwurm as BDI president on 1 January 2025",
      "associationRuleAssociation": "bdi",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "DEU",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://bdi.eu/en/the-bdi/verbandsgeschichte",
      "associationRuleUrlProvenance": ":official-bdi-eu",
      "associationRuleSourceQuote": "tritt Leibinger am 1. Januar 2025 die Nachfolge von Siegfried Russwurm",
      "associationRuleEstablishedDate": "2025-01-01",
      "associationRuleDateBasis": ":in-quote",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\"]",
      "associationRuleCorroboratingUrl": "https://www.lobbyregister.bundestag.de/suche/R000534",
      "associationRuleCorroboratingProvenance": ":german-lobbyregister",
      "associationRuleCorroboratingQuote": "Vertretungsberechtigte Person(en): Dr.-Ing. E.h. Peter Leibinger Funktion: Präsident",
      "associationRuleDateUnknownBecause": "",
      "associationRuleDateNotNarrowedBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry55",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn#item[8]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn#item[8]",
      "associationRuleId": "bdi.membership-scale-100000-companies",
      "associationRuleTitle": "BDI states it speaks for more than 100,000 companies employing more than eight million people",
      "associationRuleAssociation": "bdi",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "DEU",
      "associationRuleKind": ":membership",
      "associationRuleUrl": "https://bdi.eu/en/the-bdi/ueber-uns",
      "associationRuleUrlProvenance": ":official-bdi-eu",
      "associationRuleSourceQuote": "more than 100,000 large, medium-sized and small companies from all sectors of the manufacturing industry, which together employ more than eight million people.",
      "associationRuleEstablishedDate": "",
      "associationRuleDateBasis": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":membership\"]",
      "associationRuleCorroboratingUrl": "",
      "associationRuleCorroboratingProvenance": "",
      "associationRuleCorroboratingQuote": "",
      "associationRuleDateUnknownBecause": ":self-description-carries-no-date",
      "associationRuleDateNotNarrowedBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry55",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn#item[9]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn#item[9]",
      "associationRuleId": "bdi.industry-share-of-gdp",
      "associationRuleTitle": "BDI states that just under a quarter of Germany's GDP is generated by German industry",
      "associationRuleAssociation": "bdi",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "DEU",
      "associationRuleKind": ":membership",
      "associationRuleUrl": "https://bdi.eu/en/the-bdi/ueber-uns",
      "associationRuleUrlProvenance": ":official-bdi-eu",
      "associationRuleSourceQuote": "Just under a quarter of Germany's gross domestic product (GDP) is generated by German industry.",
      "associationRuleEstablishedDate": "",
      "associationRuleDateBasis": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":economic-weight\"]",
      "associationRuleCorroboratingUrl": "",
      "associationRuleCorroboratingProvenance": "",
      "associationRuleCorroboratingQuote": "",
      "associationRuleDateUnknownBecause": ":self-description-carries-no-date",
      "associationRuleDateNotNarrowedBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry55",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn#item[10]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn#item[10]",
      "associationRuleId": "bdi.lobbyregister-r000534-2022-02-16",
      "associationRuleTitle": "BDI is entered in the German Bundestag lobby register as R000534, an eingetragener Verein, first registered on 16 February 2022",
      "associationRuleAssociation": "bdi",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "DEU",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.lobbyregister.bundestag.de/suche/R000534",
      "associationRuleUrlProvenance": ":german-lobbyregister",
      "associationRuleSourceQuote": "Bundesverband der Deutschen Industrie e.V. Eingetragener Verein (e. V.) Registernummer: R000534 Ersteintrag: 16.02.2022",
      "associationRuleEstablishedDate": "2022-02-16",
      "associationRuleDateBasis": ":in-quote-numeric-dmy",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":governance\",\":registration\",\":transparency\"]",
      "associationRuleCorroboratingUrl": "",
      "associationRuleCorroboratingProvenance": "",
      "associationRuleCorroboratingQuote": "",
      "associationRuleDateUnknownBecause": "",
      "associationRuleDateNotNarrowedBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry55",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn#item[11]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn#item[11]",
      "associationRuleId": "bdi.lobbyregister-address-breite-str-29",
      "associationRuleTitle": "BDI's registered address is Breite Str. 29, 10178 Berlin",
      "associationRuleAssociation": "bdi",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "DEU",
      "associationRuleKind": ":membership",
      "associationRuleUrl": "https://www.lobbyregister.bundestag.de/suche/R000534",
      "associationRuleUrlProvenance": ":german-lobbyregister",
      "associationRuleSourceQuote": "Adresse: Breite Str. 29 10178 Berlin Deutschland",
      "associationRuleEstablishedDate": "",
      "associationRuleDateBasis": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":contact\",\":registration\"]",
      "associationRuleCorroboratingUrl": "https://www.businesseurope.eu/member/bundesverband-der-deutschen-industrie-e-v-bdi/",
      "associationRuleCorroboratingProvenance": ":peak-body-businesseurope",
      "associationRuleCorroboratingQuote": "Bundesverband der Deutschen Industrie e.V. – BDI Breite Strasse, 29 D-10178 Berlin",
      "associationRuleDateUnknownBecause": ":register-field-carries-no-date",
      "associationRuleDateNotNarrowedBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry55",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn#item[12]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn#item[12]",
      "associationRuleId": "bdi.lobbyregister-expenditure-2025",
      "associationRuleTitle": "BDI declared annual lobbying expenditure of 9,550,001 to 9,560,000 euro for the financial year 01/25 to 12/25",
      "associationRuleAssociation": "bdi",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "DEU",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.lobbyregister.bundestag.de/suche/R000534",
      "associationRuleUrlProvenance": ":german-lobbyregister",
      "associationRuleSourceQuote": "Jährliche finanzielle Aufwendungen im Bereich der Interessenvertretung: Geschäftsjahr: 01/25 bis 12/25 9.550.001 bis 9.560.000 Euro",
      "associationRuleEstablishedDate": "",
      "associationRuleDateBasis": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":transparency\"]",
      "associationRuleCorroboratingUrl": "",
      "associationRuleCorroboratingProvenance": "",
      "associationRuleCorroboratingQuote": "",
      "associationRuleDateUnknownBecause": ":entry-states-a-reporting-period-not-an-event-date",
      "associationRuleDateNotNarrowedBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry55",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn#item[13]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn#item[13]",
      "associationRuleId": "bdi.lobbyregister-fte-2025",
      "associationRuleTitle": "BDI declared 38.75 full-time equivalents engaged in interest representation for the financial year 01/25 to 12/25",
      "associationRuleAssociation": "bdi",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "DEU",
      "associationRuleKind": ":governance-program",
      "associationRuleUrl": "https://www.lobbyregister.bundestag.de/suche/R000534",
      "associationRuleUrlProvenance": ":german-lobbyregister",
      "associationRuleSourceQuote": "Vollzeitäquivalent der im Bereich der Interessenvertretung beschäftigten Personen: Geschäftsjahr: 01/25 bis 12/25 38,75",
      "associationRuleEstablishedDate": "",
      "associationRuleDateBasis": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":transparency\"]",
      "associationRuleCorroboratingUrl": "",
      "associationRuleCorroboratingProvenance": "",
      "associationRuleCorroboratingQuote": "",
      "associationRuleDateUnknownBecause": ":entry-states-a-reporting-period-not-an-event-date",
      "associationRuleDateNotNarrowedBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry55",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn#item[14]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn#item[14]",
      "associationRuleId": "bdi.businesseurope-member",
      "associationRuleTitle": "BDI is listed by BusinessEurope as one of its two German member federations",
      "associationRuleAssociation": "bdi",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "DEU",
      "associationRuleKind": ":membership",
      "associationRuleUrl": "https://www.businesseurope.eu/members",
      "associationRuleUrlProvenance": ":peak-body-businesseurope",
      "associationRuleSourceQuote": "Bundesverband der Deutschen Industrie e.V. – BDI Germany",
      "associationRuleEstablishedDate": "",
      "associationRuleDateBasis": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":european-representation\",\":membership\"]",
      "associationRuleCorroboratingUrl": "",
      "associationRuleCorroboratingProvenance": "",
      "associationRuleCorroboratingQuote": "",
      "associationRuleDateUnknownBecause": ":directory-listing-carries-no-date",
      "associationRuleDateNotNarrowedBecause": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry55",
    "record": {
      "recordId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn#item[15]",
      "artifactId": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-itonami-registry::datasets/assoc/9411-deu-bdi/data/datascript-tx.edn#item[15]",
      "associationRuleId": "bdi.brussels-representation-address",
      "associationRuleTitle": "BDI Representation Brussels sits at Rue Marie de Bourgogne 58, 1000 Bruxelles",
      "associationRuleAssociation": "bdi",
      "associationRuleIsic": "9411",
      "associationRuleCountry": "DEU",
      "associationRuleKind": ":membership",
      "associationRuleUrl": "https://www.businesseurope.eu/member/bundesverband-der-deutschen-industrie-e-v-bdi/",
      "associationRuleUrlProvenance": ":peak-body-businesseurope",
      "associationRuleSourceQuote": "Brussels office BDI Representation Brussels Rue Marie de Bourgogne, 58 1000 Bruxelles",
      "associationRuleEstablishedDate": "",
      "associationRuleDateBasis": "",
      "associationRuleRetrievedAt": "2026-09-06",
      "associationRuleTopic": "[\":european-representation\",\":contact\"]",
      "associationRuleCorroboratingUrl": "",
      "associationRuleCorroboratingProvenance": "",
      "associationRuleCorroboratingQuote": "",
      "associationRuleDateUnknownBecause": ":directory-entry-carries-no-date",
      "associationRuleDateNotNarrowedBecause": ""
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
            "bdi.reichsstand-merger-1933-06-19"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "BDI's Weimar-era predecessor was merged into the Reichsstand der Deutschen Industrie on 19 June 1933"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "bdi"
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
            "DEU"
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
            "https://de.wikipedia.org/wiki/Bundesverband_der_Deutschen_Industrie"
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
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Dieser wurde in der Zeit des Nationalsozialismus am 19. Juni 1933 mit der Vereinigung Deutscher Arbeitgeberverbände am 19. Juni 1933 zum Reichsstand der Deutschen Industrie vereinigt."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1933-06-19"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-basis",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "in-quote"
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
            "bdi.statute-approved-1949-07-01"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The Allied military government's representatives approved the statute for a future German industry-wide representation on 1 July 1949"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "bdi"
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
            "DEU"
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
            "https://de.wikipedia.org/wiki/Bundesverband_der_Deutschen_Industrie"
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
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Am 1. Juli 1949 stimmten die Vertreter der Militärregierung der Satzung einer solchen Vertretung zu."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1949-07-01"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-basis",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "in-quote"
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
            "bdi.predecessor-founding-1949-10-19"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "32 business associations and working groups founded BDI's direct predecessor, the Ausschuss für Wirtschaftsfragen der industriellen Verbände, on 19 October 1949"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "bdi"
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
            "DEU"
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
            "https://bdi.eu/en/the-bdi/verbandsgeschichte"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-bdi-eu"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "On 19 October 1949 representatives of 32 business associations and working groups founded the Ausschuss für Wirtschaftsfragen der industriellen Verbände / Committee for Economic Issues of the Industrial Associations at the Excelsior Hotel in Cologne."
          ],
          [
            {
              "$edn": "kw",
              "name": "corroborating-url",
              "ns": "association-rule"
            },
            "https://de.wikipedia.org/wiki/Bundesverband_der_Deutschen_Industrie"
          ],
          [
            {
              "$edn": "kw",
              "name": "corroborating-provenance",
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
              "name": "corroborating-quote",
              "ns": "association-rule"
            },
            "Am 19. Oktober 1949, nur eine Woche nach der Gründung des DGB, gründeten daraufhin Vertreter von 32 Wirtschaftsverbänden und Arbeitsgemeinschaften den Ausschuss für Wirtschaftsfragen der industriellen Verbände"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1949-10-19"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-basis",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "in-quote"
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
            "bdi.renamed-weeks-after-founding"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "BDI's own history page dates the rename from Ausschuss to BDI only as a few weeks after the founding"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "bdi"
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
            "DEU"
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
            "https://bdi.eu/en/the-bdi/verbandsgeschichte"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-bdi-eu"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "wurde nur wenige Wochen später in „BDI“ umbenannt"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-page-says-only-a-few-weeks-later"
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
            "bdi.renamed-beginning-of-1950"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "The encyclopaedia places the rename to Bundesverband der Deutschen Industrie at the beginning of 1950, later than BDI's own few-weeks account"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "bdi"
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
            "DEU"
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
            "https://de.wikipedia.org/wiki/Bundesverband_der_Deutschen_Industrie"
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
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Zu Beginn des Jahres 1950 wurde der Verein in Bundesverband der Deutschen Industrie umbenannt."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "1950"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-basis",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "in-quote"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "date-not-narrowed-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "source-says-only-the-beginning-of-the-year"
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
            "bdi.cologne-headquarters-1950-1999"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "BDI's headquarters stood in the Haus der Deutschen Industrie in Cologne between 1950 and 1999"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "bdi"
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
            "DEU"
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
            "https://de.wikipedia.org/wiki/Bundesverband_der_Deutschen_Industrie"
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
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Zwischen 1950 und 1999 befand sich der Hauptsitz des BDI im Haus der Deutschen Industrie in Köln"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "source-states-a-period-not-an-event-date"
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
                  "name": "contact"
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
            "bdi.brussels-office-opened-2016-02"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "BDI opened its new Brussels office in February 2016"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "bdi"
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
            "DEU"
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
            "https://bdi.eu/en/the-bdi/verbandsgeschichte"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-bdi-eu"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "When the BDI opened the new Brussels office in February 2016 it was primarily a completely new space."
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2016-02"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-basis",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "in-quote"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "date-not-narrowed-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "source-names-the-month-not-the-day"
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
                  "name": "european-representation"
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
            "bdi.president-leibinger-2025-01-01"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "Peter Leibinger succeeded Siegfried Russwurm as BDI president on 1 January 2025"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "bdi"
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
            "DEU"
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
            "https://bdi.eu/en/the-bdi/verbandsgeschichte"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-bdi-eu"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "tritt Leibinger am 1. Januar 2025 die Nachfolge von Siegfried Russwurm"
          ],
          [
            {
              "$edn": "kw",
              "name": "corroborating-url",
              "ns": "association-rule"
            },
            "https://www.lobbyregister.bundestag.de/suche/R000534"
          ],
          [
            {
              "$edn": "kw",
              "name": "corroborating-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "german-lobbyregister"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "corroborating-quote",
              "ns": "association-rule"
            },
            "Vertretungsberechtigte Person(en): Dr.-Ing. E.h. Peter Leibinger Funktion: Präsident"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2025-01-01"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-basis",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "in-quote"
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
            "bdi.membership-scale-100000-companies"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "BDI states it speaks for more than 100,000 companies employing more than eight million people"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "bdi"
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
            "DEU"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "membership"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://bdi.eu/en/the-bdi/ueber-uns"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-bdi-eu"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "more than 100,000 large, medium-sized and small companies from all sectors of the manufacturing industry, which together employ more than eight million people."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "self-description-carries-no-date"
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
            "bdi.industry-share-of-gdp"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "BDI states that just under a quarter of Germany's GDP is generated by German industry"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "bdi"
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
            "DEU"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "membership"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://bdi.eu/en/the-bdi/ueber-uns"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "official-bdi-eu"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Just under a quarter of Germany's gross domestic product (GDP) is generated by German industry."
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "self-description-carries-no-date"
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
                  "name": "economic-weight"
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
            "bdi.lobbyregister-r000534-2022-02-16"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "BDI is entered in the German Bundestag lobby register as R000534, an eingetragener Verein, first registered on 16 February 2022"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "bdi"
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
            "DEU"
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
            "https://www.lobbyregister.bundestag.de/suche/R000534"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "german-lobbyregister"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Bundesverband der Deutschen Industrie e.V. Eingetragener Verein (e. V.) Registernummer: R000534 Ersteintrag: 16.02.2022"
          ],
          [
            {
              "$edn": "kw",
              "name": "established-date",
              "ns": "association-rule"
            },
            "2022-02-16"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-basis",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "in-quote-numeric-dmy"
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
                  "name": "registration"
                },
                {
                  "$edn": "kw",
                  "name": "transparency"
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
            "bdi.lobbyregister-address-breite-str-29"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "BDI's registered address is Breite Str. 29, 10178 Berlin"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "bdi"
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
            "DEU"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "membership"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.lobbyregister.bundestag.de/suche/R000534"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "german-lobbyregister"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Adresse: Breite Str. 29 10178 Berlin Deutschland"
          ],
          [
            {
              "$edn": "kw",
              "name": "corroborating-url",
              "ns": "association-rule"
            },
            "https://www.businesseurope.eu/member/bundesverband-der-deutschen-industrie-e-v-bdi/"
          ],
          [
            {
              "$edn": "kw",
              "name": "corroborating-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "peak-body-businesseurope"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "corroborating-quote",
              "ns": "association-rule"
            },
            "Bundesverband der Deutschen Industrie e.V. – BDI Breite Strasse, 29 D-10178 Berlin"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "register-field-carries-no-date"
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
                  "name": "contact"
                },
                {
                  "$edn": "kw",
                  "name": "registration"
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
            "bdi.lobbyregister-expenditure-2025"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "BDI declared annual lobbying expenditure of 9,550,001 to 9,560,000 euro for the financial year 01/25 to 12/25"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "bdi"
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
            "DEU"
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
            "https://www.lobbyregister.bundestag.de/suche/R000534"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "german-lobbyregister"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Jährliche finanzielle Aufwendungen im Bereich der Interessenvertretung: Geschäftsjahr: 01/25 bis 12/25 9.550.001 bis 9.560.000 Euro"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "entry-states-a-reporting-period-not-an-event-date"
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
                  "name": "transparency"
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
            "bdi.lobbyregister-fte-2025"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "BDI declared 38.75 full-time equivalents engaged in interest representation for the financial year 01/25 to 12/25"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "bdi"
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
            "DEU"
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
            "https://www.lobbyregister.bundestag.de/suche/R000534"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "german-lobbyregister"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Vollzeitäquivalent der im Bereich der Interessenvertretung beschäftigten Personen: Geschäftsjahr: 01/25 bis 12/25 38,75"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "entry-states-a-reporting-period-not-an-event-date"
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
                  "name": "transparency"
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
            "bdi.businesseurope-member"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "BDI is listed by BusinessEurope as one of its two German member federations"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "bdi"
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
            "DEU"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "membership"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.businesseurope.eu/members"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "peak-body-businesseurope"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Bundesverband der Deutschen Industrie e.V. – BDI Germany"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "directory-listing-carries-no-date"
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
                  "name": "european-representation"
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
            "bdi.brussels-representation-address"
          ],
          [
            {
              "$edn": "kw",
              "name": "title",
              "ns": "association-rule"
            },
            "BDI Representation Brussels sits at Rue Marie de Bourgogne 58, 1000 Bruxelles"
          ],
          [
            {
              "$edn": "kw",
              "name": "association",
              "ns": "association-rule"
            },
            "bdi"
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
            "DEU"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "membership"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "association-rule"
            },
            "https://www.businesseurope.eu/member/bundesverband-der-deutschen-industrie-e-v-bdi/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "peak-body-businesseurope"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "source-quote",
              "ns": "association-rule"
            },
            "Brussels office BDI Representation Brussels Rue Marie de Bourgogne, 58 1000 Bruxelles"
          ],
          [
            {
              "$edn": "kw",
              "name": "date-unknown-because",
              "ns": "association-rule"
            },
            {
              "$edn": "kw",
              "name": "directory-entry-carries-no-date"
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
                  "name": "european-representation"
                },
                {
                  "$edn": "kw",
                  "name": "contact"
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
