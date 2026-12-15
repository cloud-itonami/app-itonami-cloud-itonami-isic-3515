import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace placeEnergyTradeOrder {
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
    isFilled: {
      displayName: 'IsFilled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    orderDirection: {
      displayName: 'OrderDirection';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    orderId: {
      displayName: 'OrderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    orderTimestamp: {
      displayName: 'OrderTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    pricePerKwh: {
      displayName: 'PricePerKwh';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    quantityKwh: {
      displayName: 'QuantityKwh';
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
   * Places a buy or sell order for electricity on the exchange.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFilled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly orderDirection: ActionParam.PrimitiveType<'string'>;

    readonly orderId: ActionParam.PrimitiveType<'string'>;

    readonly orderTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly pricePerKwh: ActionParam.PrimitiveType<'double'>;

    readonly quantityKwh: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Places a buy or sell order for electricity on the exchange.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: placeEnergyTradeOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<placeEnergyTradeOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Places a buy or sell order for electricity on the exchange.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isFilled]
 * @param {ActionParam.PrimitiveType<"string">} orderDirection
 * @param {ActionParam.PrimitiveType<"string">} orderId
 * @param {ActionParam.PrimitiveType<"timestamp">} [orderTimestamp]
 * @param {ActionParam.PrimitiveType<"double">} pricePerKwh
 * @param {ActionParam.PrimitiveType<"double">} quantityKwh
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface placeEnergyTradeOrder extends ActionDefinition<placeEnergyTradeOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'placeEnergyTradeOrder';
    description: 'Places a buy or sell order for electricity on the exchange.';
    displayName: 'Place Energy Trade Order';
    modifiedEntities: {
      EnergyTradeOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: placeEnergyTradeOrder.ParamsDefinition;
    rid: 'ri.action.place-energy-trade-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'place-energy-trade-order';

    signatures: placeEnergyTradeOrder.Signatures;
  };
  apiName: 'placeEnergyTradeOrder';
  type: 'action';
  unsanitizedApiName: 'place-energy-trade-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const placeEnergyTradeOrder: placeEnergyTradeOrder = {
  apiName: 'placeEnergyTradeOrder',
  type: 'action',
  unsanitizedApiName: 'place-energy-trade-order',
  osdkMetadata: $osdkMetadata,
};
