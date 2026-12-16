import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace absorbExternalArtifact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    absorbedAt: {
      displayName: 'AbsorbedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    absorptionWeight: {
      displayName: 'AbsorptionWeight';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    artifactPath: {
      displayName: 'ArtifactPath';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hasHermesIntegration: {
      displayName: 'HasHermesIntegration';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    licenseIdentifier: {
      displayName: 'LicenseIdentifier';
      multiplicity: false;
      nullable: true;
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
   * Absorb an artifact from an external repository into the registry, recording license and Hermes integration metadata.
   */
  export interface Params {
    readonly absorbedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly absorptionWeight?: ActionParam.PrimitiveType<'double'> | null;

    readonly artifactPath: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasHermesIntegration?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly licenseIdentifier?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceRepoId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Absorb an artifact from an external repository into the registry, recording license and Hermes integration metadata.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: absorbExternalArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<absorbExternalArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Absorb an artifact from an external repository into the registry, recording license and Hermes integration metadata.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} absorbedAt
 * @param {ActionParam.PrimitiveType<"double">} [absorptionWeight]
 * @param {ActionParam.PrimitiveType<"string">} artifactPath
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasHermesIntegration]
 * @param {ActionParam.PrimitiveType<"string">} [licenseIdentifier]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sourceRepoId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface absorbExternalArtifact extends ActionDefinition<absorbExternalArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'absorbExternalArtifact';
    description: 'Absorb an artifact from an external repository into the registry, recording license and Hermes integration metadata.';
    displayName: 'Absorb External Artifact';
    modifiedEntities: {
      AbsorbedArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: absorbExternalArtifact.ParamsDefinition;
    rid: 'ri.action.absorb-external-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'absorb-external-artifact';

    signatures: absorbExternalArtifact.Signatures;
  };
  apiName: 'absorbExternalArtifact';
  type: 'action';
  unsanitizedApiName: 'absorb-external-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const absorbExternalArtifact: absorbExternalArtifact = {
  apiName: 'absorbExternalArtifact',
  type: 'action',
  unsanitizedApiName: 'absorb-external-artifact',
  osdkMetadata: $osdkMetadata,
};
