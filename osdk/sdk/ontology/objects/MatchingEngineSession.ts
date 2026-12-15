import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EnergyTradeOrder } from './EnergyTradeOrder.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace MatchingEngineSession {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isSettled'
    | 'orderId'
    | 'sessionEndTimestamp'
    | 'sessionId'
    | 'sessionStartTimestamp'
    | 'totalMatchedKwh'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly order: $SingleLinkAccessor<EnergyTradeOrder>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsSettled'
     */
    readonly isSettled: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OrderId'
     */
    readonly orderId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SessionEndTimestamp'
     */
    readonly sessionEndTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SessionId'
     */
    readonly sessionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SessionStartTimestamp'
     */
    readonly sessionStartTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalMatchedKwh'
     */
    readonly totalMatchedKwh: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MatchingEngineSession, MatchingEngineSession.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MatchingEngineSession.Props = keyof MatchingEngineSession.Props,
  > = $Osdk.Instance<MatchingEngineSession, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MatchingEngineSession.Props = keyof MatchingEngineSession.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MatchingEngineSession extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MatchingEngineSession';
  primaryKeyApiName: 'sessionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MatchingEngineSession.ObjectSet;
    props: MatchingEngineSession.Props;
    linksType: MatchingEngineSession.Links;
    strictProps: MatchingEngineSession.StrictProps;
    requiredProps: 'sessionId';
    apiName: 'MatchingEngineSession';
    description: 'A session of the matching engine that pairs buy and sell orders for electricity.';
    displayName: 'Matching Engine Session';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      order: $ObjectMetadata.Link<EnergyTradeOrder, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'sessionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsSettled'
       */
      isSettled: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OrderId'
       */
      orderId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SessionEndTimestamp'
       */
      sessionEndTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SessionId'
       */
      sessionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SessionStartTimestamp'
       */
      sessionStartTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalMatchedKwh'
       */
      totalMatchedKwh: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.MatchingEngineSession';
    status: 'ACTIVE';
    titleProperty: 'sessionId';
    type: 'object';
    visibility: undefined;
  };
}

export const MatchingEngineSession = {
  type: 'object',
  apiName: 'MatchingEngineSession',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'sessionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MatchingEngineSession',
  },
} satisfies MatchingEngineSession & { internalDoNotUseMetadata: { rid: string } } as MatchingEngineSession;
