export const REPO_FULL_NAME = "cloud-itonami/app-itonami-itonami-registry" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-itonami-registry-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiItonamiRegistry" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Registry Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Itonami Registry: reusable bot role templates, operational skills, MCP connection definitions, absorbed artifacts, and workflow recipes governed by the Hermes registry federation mode" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiRegistryToRepositoryAnchor",
    "fromObject": "RegistryProfile",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiRegistryToCanonicalParent",
    "fromObject": "RegistryProfile",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 200 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-registry-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RegistryProfile": "entityId",
  "AgentRoleTemplate": "entityId",
  "AbsorbedArtifact": "entityId",
  "McpConnectionDefinition": "entityId",
  "WorkflowRecipe": "entityId",
  "ModelCatalogEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-registry-profile": {
    "objectType": "RegistryProfile",
    "primaryKey": "entityId"
  },
  "promote-agent-role-template": {
    "objectType": "AgentRoleTemplate",
    "primaryKey": "entityId"
  },
  "absorb-external-artifact": {
    "objectType": "AbsorbedArtifact",
    "primaryKey": "entityId"
  },
  "activate-mcp-connection": {
    "objectType": "McpConnectionDefinition",
    "primaryKey": "entityId"
  },
  "deprecate-workflow-recipe": {
    "objectType": "WorkflowRecipe",
    "primaryKey": "entityId"
  },
  "refresh-model-catalog-entry": {
    "objectType": "ModelCatalogEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
