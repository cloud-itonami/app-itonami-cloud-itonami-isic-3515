import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordMeteringReading {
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
      nullable: true;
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
    isCalibrated: {
      displayName: 'IsCalibrated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    kwhValue: {
      displayName: 'KwhValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    meteringId: {
      displayName: 'MeteringId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    meterType: {
      displayName: 'MeterType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    readingTimestamp: {
      displayName: 'ReadingTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Records a new metering data point for a participant's generation or consumption.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCalibrated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly kwhValue: ActionParam.PrimitiveType<'double'>;

    readonly meteringId: ActionParam.PrimitiveType<'string'>;

    readonly meterType: ActionParam.PrimitiveType<'string'>;

    readonly readingTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new metering data point for a participant's generation or consumption.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordMeteringReading.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordMeteringReading.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new metering data point for a participant's generation or consumption.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCalibrated]
 * @param {ActionParam.PrimitiveType<"double">} kwhValue
 * @param {ActionParam.PrimitiveType<"string">} meteringId
 * @param {ActionParam.PrimitiveType<"string">} meterType
 * @param {ActionParam.PrimitiveType<"timestamp">} readingTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordMeteringReading extends ActionDefinition<recordMeteringReading.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordMeteringReading';
    description: "Records a new metering data point for a participant's generation or consumption.";
    displayName: 'Record Metering Reading';
    modifiedEntities: {
      MeteringRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordMeteringReading.ParamsDefinition;
    rid: 'ri.action.record-metering-reading';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-metering-reading';

    signatures: recordMeteringReading.Signatures;
  };
  apiName: 'recordMeteringReading';
  type: 'action';
  unsanitizedApiName: 'record-metering-reading';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordMeteringReading: recordMeteringReading = {
  apiName: 'recordMeteringReading',
  type: 'action',
  unsanitizedApiName: 'record-metering-reading',
  osdkMetadata: $osdkMetadata,
};
