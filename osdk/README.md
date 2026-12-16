<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-itonami-registry — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-itonami-registry-v1`
- **Display Name**: Itonami Registry Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiRegistryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiRegistryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 200 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `RegistryProfile` (PK: `entityId`) — A Hermes-layout profile (SOUL.md, profile.yaml, config.yaml, skills/) owned by another repository, pinned to a commit with per-file sha256.
- `AgentRoleTemplate` (PK: `entityId`) — A bot role template defining agent behavior, responsibilities, and governance constraints within the Itonami fleet.
- `AbsorbedArtifact` (PK: `entityId`) — An artifact absorbed from an external repository into the Itonami Registry, tracked via ABSORBED.json metadata.
- `McpConnectionDefinition` (PK: `entityId`) — An MCP (Model Context Protocol) connection definition enabling agent-to-tool interoperability.
- `WorkflowRecipe` (PK: `entityId`) — An Itonami workflow recipe defining a reusable operational sequence for agent coordination.
- `ModelCatalogEntry` (PK: `entityId`) — A provider model catalog entry managed through the murakumo system for LLM model selection.
