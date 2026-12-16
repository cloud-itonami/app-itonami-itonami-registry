import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerRegistryProfile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    fileSha256Manifest: {
      displayName: 'FileSha256Manifest';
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
    installableAsHermesProfile: {
      displayName: 'InstallableAsHermesProfile';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    installableAsItonamiBot: {
      displayName: 'InstallableAsItonamiBot';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    pinnedCommitSha: {
      displayName: 'PinnedCommitSha';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    profileName: {
      displayName: 'ProfileName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceRepoId: {
      displayName: 'SourceRepoId';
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
   * Register a new Hermes-layout profile into the Itonami Registry, pinning it to a specific commit with per-file sha256 verification.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fileSha256Manifest?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly installableAsHermesProfile?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly installableAsItonamiBot?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly pinnedCommitSha: ActionParam.PrimitiveType<'string'>;

    readonly profileName: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceRepoId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new Hermes-layout profile into the Itonami Registry, pinning it to a specific commit with per-file sha256 verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerRegistryProfile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerRegistryProfile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new Hermes-layout profile into the Itonami Registry, pinning it to a specific commit with per-file sha256 verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [fileSha256Manifest]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [installableAsHermesProfile]
 * @param {ActionParam.PrimitiveType<"boolean">} [installableAsItonamiBot]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} pinnedCommitSha
 * @param {ActionParam.PrimitiveType<"string">} profileName
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sourceRepoId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerRegistryProfile extends ActionDefinition<registerRegistryProfile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerRegistryProfile';
    description: 'Register a new Hermes-layout profile into the Itonami Registry, pinning it to a specific commit with per-file sha256 verification.';
    displayName: 'Register Registry Profile';
    modifiedEntities: {
      RegistryProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: registerRegistryProfile.ParamsDefinition;
    rid: 'ri.action.register-registry-profile';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-registry-profile';

    signatures: registerRegistryProfile.Signatures;
  };
  apiName: 'registerRegistryProfile';
  type: 'action';
  unsanitizedApiName: 'register-registry-profile';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerRegistryProfile: registerRegistryProfile = {
  apiName: 'registerRegistryProfile',
  type: 'action',
  unsanitizedApiName: 'register-registry-profile',
  osdkMetadata: $osdkMetadata,
};
