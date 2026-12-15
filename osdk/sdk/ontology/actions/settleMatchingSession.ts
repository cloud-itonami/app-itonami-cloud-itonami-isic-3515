import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace settleMatchingSession {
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
    isSettled: {
      displayName: 'IsSettled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    orderId: {
      displayName: 'OrderId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sessionEndTimestamp: {
      displayName: 'SessionEndTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sessionId: {
      displayName: 'SessionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sessionStartTimestamp: {
      displayName: 'SessionStartTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    totalMatchedKwh: {
      displayName: 'TotalMatchedKwh';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Finalizes and settles a matching engine session, computing financial obligations.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSettled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly orderId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sessionEndTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly sessionId: ActionParam.PrimitiveType<'string'>;

    readonly sessionStartTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly totalMatchedKwh: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalizes and settles a matching engine session, computing financial obligations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: settleMatchingSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<settleMatchingSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalizes and settles a matching engine session, computing financial obligations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSettled]
 * @param {ActionParam.PrimitiveType<"string">} [orderId]
 * @param {ActionParam.PrimitiveType<"timestamp">} sessionEndTimestamp
 * @param {ActionParam.PrimitiveType<"string">} sessionId
 * @param {ActionParam.PrimitiveType<"timestamp">} sessionStartTimestamp
 * @param {ActionParam.PrimitiveType<"double">} totalMatchedKwh
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface settleMatchingSession extends ActionDefinition<settleMatchingSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'settleMatchingSession';
    description: 'Finalizes and settles a matching engine session, computing financial obligations.';
    displayName: 'Settle Matching Session';
    modifiedEntities: {
      MatchingEngineSession: {
        created: true;
        modified: false;
      };
    };
    parameters: settleMatchingSession.ParamsDefinition;
    rid: 'ri.action.settle-matching-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'settle-matching-session';

    signatures: settleMatchingSession.Signatures;
  };
  apiName: 'settleMatchingSession';
  type: 'action';
  unsanitizedApiName: 'settle-matching-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const settleMatchingSession: settleMatchingSession = {
  apiName: 'settleMatchingSession',
  type: 'action',
  unsanitizedApiName: 'settle-matching-session',
  osdkMetadata: $osdkMetadata,
};
