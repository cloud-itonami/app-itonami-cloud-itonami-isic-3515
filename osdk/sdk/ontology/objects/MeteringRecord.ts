import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TradeParticipant } from './TradeParticipant.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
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

export namespace MeteringRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isCalibrated'
    | 'kwhValue'
    | 'meteringId'
    | 'meterType'
    | 'readingTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly ledgerEntries: AuditLedgerEntry.ObjectSet;
    readonly participant: $SingleLinkAccessor<TradeParticipant>;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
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
     *   display name: 'IsCalibrated'
     */
    readonly isCalibrated: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'KwhValue'
     */
    readonly kwhValue: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeteringId'
     */
    readonly meteringId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'MeterType'
     */
    readonly meterType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReadingTimestamp'
     */
    readonly readingTimestamp: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MeteringRecord, MeteringRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MeteringRecord.Props = keyof MeteringRecord.Props,
  > = $Osdk.Instance<MeteringRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MeteringRecord.Props = keyof MeteringRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MeteringRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MeteringRecord';
  primaryKeyApiName: 'meteringId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MeteringRecord.ObjectSet;
    props: MeteringRecord.Props;
    linksType: MeteringRecord.Links;
    strictProps: MeteringRecord.StrictProps;
    requiredProps: 'meteringId';
    apiName: 'MeteringRecord';
    description: 'A metering data point capturing electricity generation or consumption by a participant.';
    displayName: 'Metering Record';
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
      ledgerEntries: $ObjectMetadata.Link<AuditLedgerEntry, true>;
      participant: $ObjectMetadata.Link<TradeParticipant, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'meteringId';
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsCalibrated'
       */
      isCalibrated: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'KwhValue'
       */
      kwhValue: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeteringId'
       */
      meteringId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeterType'
       */
      meterType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReadingTimestamp'
       */
      readingTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.MeteringRecord';
    status: 'ACTIVE';
    titleProperty: 'meteringId';
    type: 'object';
    visibility: undefined;
  };
}

export const MeteringRecord = {
  type: 'object',
  apiName: 'MeteringRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'meteringId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MeteringRecord',
  },
} satisfies MeteringRecord & { internalDoNotUseMetadata: { rid: string } } as MeteringRecord;
