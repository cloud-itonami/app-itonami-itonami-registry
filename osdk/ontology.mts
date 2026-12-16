import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRegistryProfile = defineObject({
  apiName: "RegistryProfile",
  displayName: "Registry Profile",
  pluralDisplayName: "Registry Profiles",
  description: "A Hermes-layout profile (SOUL.md, profile.yaml, config.yaml, skills/) owned by another repository, pinned to a commit with per-file sha256.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    profileName: str(),
    sourceRepoId: str(),
    pinnedCommitSha: str(),
    fileSha256Manifest: str(),
    installableAsItonamiBot: bool(),
    installableAsHermesProfile: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAgentRoleTemplate = defineObject({
  apiName: "AgentRoleTemplate",
  displayName: "Agent Role Template",
  pluralDisplayName: "Agent Role Templates",
  description: "A bot role template defining agent behavior, responsibilities, and governance constraints within the Itonami fleet.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    agentName: str(),
    roleDescription: str(),
    soulMdContent: str(),
    configYamlContent: str(),
    governanceLevel: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAbsorbedArtifact = defineObject({
  apiName: "AbsorbedArtifact",
  displayName: "Absorbed Artifact",
  pluralDisplayName: "Absorbed Artifacts",
  description: "An artifact absorbed from an external repository into the Itonami Registry, tracked via ABSORBED.json metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactPath: str(),
    sourceRepoId: str(),
    absorbedAt: ts(),
    licenseIdentifier: str(),
    hasHermesIntegration: bool(),
    absorptionWeight: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMcpConnectionDefinition = defineObject({
  apiName: "McpConnectionDefinition",
  displayName: "MCP Connection Definition",
  pluralDisplayName: "MCP Connection Definitions",
  description: "An MCP (Model Context Protocol) connection definition enabling agent-to-tool interoperability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    connectionName: str(),
    protocolVersion: str(),
    endpointUrl: str(),
    authenticationMethod: str(),
    isActive: bool(),
    lastHealthCheckAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkflowRecipe = defineObject({
  apiName: "WorkflowRecipe",
  displayName: "Workflow Recipe",
  pluralDisplayName: "Workflow Recipes",
  description: "An Itonami workflow recipe defining a reusable operational sequence for agent coordination.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recipeName: str(),
    recipeDescription: str(),
    stepCount: int(),
    estimatedDurationMinutes: int(),
    requiresApproval: bool(),
    lastModifiedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objModelCatalogEntry = defineObject({
  apiName: "ModelCatalogEntry",
  displayName: "Model Catalog Entry",
  pluralDisplayName: "Model Catalog Entrys",
  description: "A provider model catalog entry managed through the murakumo system for LLM model selection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelName: str(),
    providerName: str(),
    contextWindowTokens: int(),
    costPerThousandTokens: dbl(),
    isAvailable: bool(),
    catalogedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProfileAssignedToAgent = defineLink({
  apiName: "profileAssignedToAgent",
  one: {
    object: objRegistryProfile,
    metadata: {
      apiName: "agentRoleTemplates",
      displayName: "agentRoleTemplates",
      pluralDisplayName: "agentRoleTemplates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAgentRoleTemplate,
    metadata: {
      apiName: "assignedProfiles",
      displayName: "assignedProfiles",
      pluralDisplayName: "assignedProfiles",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAbsorbedArtifactContainsSkill = defineLink({
  apiName: "absorbedArtifactContainsSkill",
  one: {
    object: objAbsorbedArtifact,
    metadata: {
      apiName: "containedWorkflowRecipes",
      displayName: "containedWorkflowRecipes",
      pluralDisplayName: "containedWorkflowRecipes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkflowRecipe,
    metadata: {
      apiName: "containingAbsorbedArtifact",
      displayName: "containingAbsorbedArtifact",
      pluralDisplayName: "containingAbsorbedArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAgentRoleUsesMcpConnection = defineLink({
  apiName: "agentRoleUsesMcpConnection",
  one: {
    object: objAgentRoleTemplate,
    metadata: {
      apiName: "mcpConnections",
      displayName: "mcpConnections",
      pluralDisplayName: "mcpConnections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMcpConnectionDefinition,
    metadata: {
      apiName: "usingAgents",
      displayName: "usingAgents",
      pluralDisplayName: "usingAgents",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkflowRecipeReferencesModel = defineLink({
  apiName: "workflowRecipeReferencesModel",
  one: {
    object: objWorkflowRecipe,
    metadata: {
      apiName: "referencedModels",
      displayName: "referencedModels",
      pluralDisplayName: "referencedModels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objModelCatalogEntry,
    metadata: {
      apiName: "referencingWorkflows",
      displayName: "referencingWorkflows",
      pluralDisplayName: "referencingWorkflows",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAbsorbedArtifactProvidesProfile = defineLink({
  apiName: "absorbedArtifactProvidesProfile",
  one: {
    object: objAbsorbedArtifact,
    metadata: {
      apiName: "providedProfiles",
      displayName: "providedProfiles",
      pluralDisplayName: "providedProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegistryProfile,
    metadata: {
      apiName: "providingAbsorbedArtifact",
      displayName: "providingAbsorbedArtifact",
      pluralDisplayName: "providingAbsorbedArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiRegistryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiRegistryGovernedRecords",
      displayName: "itonamiRegistryGovernedRecords",
      pluralDisplayName: "itonamiRegistryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegistryProfile,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiRegistryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiRegistryDomainItems",
      displayName: "itonamiRegistryDomainItems",
      pluralDisplayName: "itonamiRegistryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegistryProfile,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterRegistryProfile = defineCreateObjectAction({
  objectType: objRegistryProfile,
  apiName: "register-registry-profile",
  displayName: "Register Registry Profile",
  description: "Register a new Hermes-layout profile into the Itonami Registry, pinning it to a specific commit with per-file sha256 verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    profileName: reqStr(),
    sourceRepoId: reqStr(),
    pinnedCommitSha: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteAgentRoleTemplate = defineCreateObjectAction({
  objectType: objAgentRoleTemplate,
  apiName: "promote-agent-role-template",
  displayName: "Promote Agent Role Template",
  description: "Promote an agent role template from draft to active status, making it available for fleet deployment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    agentName: reqStr(),
    roleDescription: reqStr(),
    soulMdContent: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAbsorbExternalArtifact = defineCreateObjectAction({
  objectType: objAbsorbedArtifact,
  apiName: "absorb-external-artifact",
  displayName: "Absorb External Artifact",
  description: "Absorb an artifact from an external repository into the registry, recording license and Hermes integration metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactPath: reqStr(),
    sourceRepoId: reqStr(),
    absorbedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateMcpConnection = defineCreateObjectAction({
  objectType: objMcpConnectionDefinition,
  apiName: "activate-mcp-connection",
  displayName: "Activate MCP Connection",
  description: "Activate an MCP connection definition after health check validation passes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    connectionName: reqStr(),
    protocolVersion: reqStr(),
    endpointUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeprecateWorkflowRecipe = defineCreateObjectAction({
  objectType: objWorkflowRecipe,
  apiName: "deprecate-workflow-recipe",
  displayName: "Deprecate Workflow Recipe",
  description: "Mark a workflow recipe as deprecated, preventing new executions while preserving historical references.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recipeName: reqStr(),
    recipeDescription: reqStr(),
    stepCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRefreshModelCatalogEntry = defineCreateObjectAction({
  objectType: objModelCatalogEntry,
  apiName: "refresh-model-catalog-entry",
  displayName: "Refresh Model Catalog Entry",
  description: "Refresh a model catalog entry to update availability status, pricing, and context window specifications.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelName: reqStr(),
    providerName: reqStr(),
    contextWindowTokens: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
