import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CrewShiftAssignment } from './CrewShiftAssignment.js';
import type { MaintenanceOrder } from './MaintenanceOrder.js';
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

export namespace LiftingTruckFleetRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastServiceDate'
    | 'loadCapacityKg'
    | 'operationalStatus'
    | 'safetyInspectionPassed'
    | 'truckDesignation'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly shiftAssignments: CrewShiftAssignment.ObjectSet;
    readonly truckRecord: $SingleLinkAccessor<MaintenanceOrder>;
    readonly zoneAssignments: WarehouseZone.ObjectSet;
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
     *   display name: 'LastServiceDate'
     */
    readonly lastServiceDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LoadCapacityKg'
     */
    readonly loadCapacityKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationalStatus'
     */
    readonly operationalStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SafetyInspectionPassed'
     */
    readonly safetyInspectionPassed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TruckDesignation'
     */
    readonly truckDesignation: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<LiftingTruckFleetRecord, LiftingTruckFleetRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LiftingTruckFleetRecord.Props = keyof LiftingTruckFleetRecord.Props,
  > = $Osdk.Instance<LiftingTruckFleetRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LiftingTruckFleetRecord.Props = keyof LiftingTruckFleetRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LiftingTruckFleetRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LiftingTruckFleetRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LiftingTruckFleetRecord.ObjectSet;
    props: LiftingTruckFleetRecord.Props;
    linksType: LiftingTruckFleetRecord.Links;
    strictProps: LiftingTruckFleetRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'LiftingTruckFleetRecord';
    description: 'A service and safety record for an individual lifting truck (forklift) in the warehouse fleet.';
    displayName: 'Lifting Truck Fleet Record';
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
      shiftAssignments: $ObjectMetadata.Link<CrewShiftAssignment, true>;
      truckRecord: $ObjectMetadata.Link<MaintenanceOrder, false>;
      zoneAssignments: $ObjectMetadata.Link<WarehouseZone, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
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
       *   display name: 'LastServiceDate'
       */
      lastServiceDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LoadCapacityKg'
       */
      loadCapacityKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationalStatus'
       */
      operationalStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SafetyInspectionPassed'
       */
      safetyInspectionPassed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TruckDesignation'
       */
      truckDesignation: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.LiftingTruckFleetRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const LiftingTruckFleetRecord = {
  type: 'object',
  apiName: 'LiftingTruckFleetRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LiftingTruckFleetRecord',
  },
} satisfies LiftingTruckFleetRecord & { internalDoNotUseMetadata: { rid: string } } as LiftingTruckFleetRecord;
