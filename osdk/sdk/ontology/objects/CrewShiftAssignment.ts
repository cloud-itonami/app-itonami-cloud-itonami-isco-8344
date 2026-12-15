import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { LiftingTruckFleetRecord } from './LiftingTruckFleetRecord.js';
import type { WarehouseZone } from './WarehouseZone.js';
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

export namespace CrewShiftAssignment {
  export type PropertyKeys =
    | 'assignedTruckId'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'operatorName'
    | 'overtimeHours'
    | 'shiftEnd'
    | 'shiftStart'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly truckRecord: $SingleLinkAccessor<LiftingTruckFleetRecord>;
    readonly zoneShifts: WarehouseZone.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssignedTruckId'
     */
    readonly assignedTruckId: $PropType['string'] | undefined;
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
    readonly entityId: $PropType['string'];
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
     *   display name: 'OperatorName'
     */
    readonly operatorName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OvertimeHours'
     */
    readonly overtimeHours: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShiftEnd'
     */
    readonly shiftEnd: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShiftStart'
     */
    readonly shiftStart: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CrewShiftAssignment, CrewShiftAssignment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CrewShiftAssignment.Props = keyof CrewShiftAssignment.Props,
  > = $Osdk.Instance<CrewShiftAssignment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CrewShiftAssignment.Props = keyof CrewShiftAssignment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CrewShiftAssignment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CrewShiftAssignment';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CrewShiftAssignment.ObjectSet;
    props: CrewShiftAssignment.Props;
    linksType: CrewShiftAssignment.Links;
    strictProps: CrewShiftAssignment.StrictProps;
    requiredProps: 'entityId';
    apiName: 'CrewShiftAssignment';
    description: 'A scheduled shift linking an operator to a specific time window and assigned truck.';
    displayName: 'Crew Shift Assignment';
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
      truckRecord: $ObjectMetadata.Link<LiftingTruckFleetRecord, false>;
      zoneShifts: $ObjectMetadata.Link<WarehouseZone, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssignedTruckId'
       */
      assignedTruckId: $PropertyDef<'string', 'nullable', 'single'>;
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
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'OperatorName'
       */
      operatorName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OvertimeHours'
       */
      overtimeHours: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShiftEnd'
       */
      shiftEnd: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShiftStart'
       */
      shiftStart: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.CrewShiftAssignment';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const CrewShiftAssignment = {
  type: 'object',
  apiName: 'CrewShiftAssignment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CrewShiftAssignment',
  },
} satisfies CrewShiftAssignment & { internalDoNotUseMetadata: { rid: string } } as CrewShiftAssignment;
