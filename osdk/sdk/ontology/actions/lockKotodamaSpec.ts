import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace lockKotodamaSpec {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    fieldCount: {
      displayName: 'FieldCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    formSchemaHash: {
      displayName: 'FormSchemaHash';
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
    isLocked: {
      displayName: 'IsLocked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastModifiedTimestamp: {
      displayName: 'LastModifiedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    specVersion: {
      displayName: 'SpecVersion';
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
   * Locks a Kotodama S-form specification to prevent further edits until unlocked.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fieldCount: ActionParam.PrimitiveType<'integer'>;

    readonly formSchemaHash: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isLocked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastModifiedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly specVersion: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Locks a Kotodama S-form specification to prevent further edits until unlocked.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: lockKotodamaSpec.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<lockKotodamaSpec.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Locks a Kotodama S-form specification to prevent further edits until unlocked.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} fieldCount
 * @param {ActionParam.PrimitiveType<"string">} formSchemaHash
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isLocked]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModifiedTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} specVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface lockKotodamaSpec extends ActionDefinition<lockKotodamaSpec.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'lockKotodamaSpec';
    description: 'Locks a Kotodama S-form specification to prevent further edits until unlocked.';
    displayName: 'Lock Kotodama Spec';
    modifiedEntities: {
      KotodamaSpec: {
        created: true;
        modified: false;
      };
    };
    parameters: lockKotodamaSpec.ParamsDefinition;
    rid: 'ri.action.lock-kotodama-spec';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'lock-kotodama-spec';

    signatures: lockKotodamaSpec.Signatures;
  };
  apiName: 'lockKotodamaSpec';
  type: 'action';
  unsanitizedApiName: 'lock-kotodama-spec';
  osdkMetadata: typeof $osdkMetadata;
}

export const lockKotodamaSpec: lockKotodamaSpec = {
  apiName: 'lockKotodamaSpec',
  type: 'action',
  unsanitizedApiName: 'lock-kotodama-spec',
  osdkMetadata: $osdkMetadata,
};
