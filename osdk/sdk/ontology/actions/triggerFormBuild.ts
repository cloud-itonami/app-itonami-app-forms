import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace triggerFormBuild {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appName: {
      displayName: 'AppName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    buildCount: {
      displayName: 'BuildCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    buildStatus: {
      displayName: 'BuildStatus';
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
    frontendId: {
      displayName: 'FrontendId';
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
    lastBuildTimestamp: {
      displayName: 'LastBuildTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Initiates a new build cycle for the specified form application, resolving dependencies and producing a build artifact.
   */
  export interface Params {
    readonly appName: ActionParam.PrimitiveType<'string'>;

    readonly buildCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly buildStatus: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly frontendId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastBuildTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a new build cycle for the specified form application, resolving dependencies and producing a build artifact.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: triggerFormBuild.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<triggerFormBuild.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a new build cycle for the specified form application, resolving dependencies and producing a build artifact.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} appName
 * @param {ActionParam.PrimitiveType<"integer">} [buildCount]
 * @param {ActionParam.PrimitiveType<"string">} buildStatus
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} frontendId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastBuildTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface triggerFormBuild extends ActionDefinition<triggerFormBuild.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'triggerFormBuild';
    description: 'Initiates a new build cycle for the specified form application, resolving dependencies and producing a build artifact.';
    displayName: 'Trigger Form Build';
    modifiedEntities: {
      FormApplication: {
        created: true;
        modified: false;
      };
    };
    parameters: triggerFormBuild.ParamsDefinition;
    rid: 'ri.action.trigger-form-build';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'trigger-form-build';

    signatures: triggerFormBuild.Signatures;
  };
  apiName: 'triggerFormBuild';
  type: 'action';
  unsanitizedApiName: 'trigger-form-build';
  osdkMetadata: typeof $osdkMetadata;
}

export const triggerFormBuild: triggerFormBuild = {
  apiName: 'triggerFormBuild',
  type: 'action',
  unsanitizedApiName: 'trigger-form-build',
  osdkMetadata: $osdkMetadata,
};
