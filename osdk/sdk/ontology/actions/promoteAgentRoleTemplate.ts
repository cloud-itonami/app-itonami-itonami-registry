import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteAgentRoleTemplate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    agentName: {
      displayName: 'AgentName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    configYamlContent: {
      displayName: 'ConfigYamlContent';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceLevel: {
      displayName: 'GovernanceLevel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    roleDescription: {
      displayName: 'RoleDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    soulMdContent: {
      displayName: 'SoulMdContent';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Promote an agent role template from draft to active status, making it available for fleet deployment.
   */
  export interface Params {
    readonly agentName: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly configYamlContent?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly roleDescription: ActionParam.PrimitiveType<'string'>;

    readonly soulMdContent: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Promote an agent role template from draft to active status, making it available for fleet deployment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteAgentRoleTemplate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteAgentRoleTemplate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Promote an agent role template from draft to active status, making it available for fleet deployment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} agentName
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} [configYamlContent]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [governanceLevel]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} roleDescription
 * @param {ActionParam.PrimitiveType<"string">} soulMdContent
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteAgentRoleTemplate extends ActionDefinition<promoteAgentRoleTemplate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteAgentRoleTemplate';
    description: 'Promote an agent role template from draft to active status, making it available for fleet deployment.';
    displayName: 'Promote Agent Role Template';
    modifiedEntities: {
      AgentRoleTemplate: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteAgentRoleTemplate.ParamsDefinition;
    rid: 'ri.action.promote-agent-role-template';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-agent-role-template';

    signatures: promoteAgentRoleTemplate.Signatures;
  };
  apiName: 'promoteAgentRoleTemplate';
  type: 'action';
  unsanitizedApiName: 'promote-agent-role-template';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteAgentRoleTemplate: promoteAgentRoleTemplate = {
  apiName: 'promoteAgentRoleTemplate',
  type: 'action',
  unsanitizedApiName: 'promote-agent-role-template',
  osdkMetadata: $osdkMetadata,
};
