import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerFleetRecord {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastServiceDate: {
      displayName: 'LastServiceDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    loadCapacityKg: {
      displayName: 'LoadCapacityKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    operationalStatus: {
      displayName: 'OperationalStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    safetyInspectionPassed: {
      displayName: 'SafetyInspectionPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    truckDesignation: {
      displayName: 'TruckDesignation';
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
   * Register a new lifting truck into the warehouse fleet with initial service and safety data.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastServiceDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly loadCapacityKg: ActionParam.PrimitiveType<'double'>;

    readonly operationalStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly safetyInspectionPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly truckDesignation: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new lifting truck into the warehouse fleet with initial service and safety data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerFleetRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerFleetRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new lifting truck into the warehouse fleet with initial service and safety data.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} lastServiceDate
 * @param {ActionParam.PrimitiveType<"double">} loadCapacityKg
 * @param {ActionParam.PrimitiveType<"string">} [operationalStatus]
 * @param {ActionParam.PrimitiveType<"boolean">} [safetyInspectionPassed]
 * @param {ActionParam.PrimitiveType<"string">} truckDesignation
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerFleetRecord extends ActionDefinition<registerFleetRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerFleetRecord';
    description: 'Register a new lifting truck into the warehouse fleet with initial service and safety data.';
    displayName: 'Register Fleet Record';
    modifiedEntities: {
      LiftingTruckFleetRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerFleetRecord.ParamsDefinition;
    rid: 'ri.action.register-fleet-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-fleet-record';

    signatures: registerFleetRecord.Signatures;
  };
  apiName: 'registerFleetRecord';
  type: 'action';
  unsanitizedApiName: 'register-fleet-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerFleetRecord: registerFleetRecord = {
  apiName: 'registerFleetRecord',
  type: 'action',
  unsanitizedApiName: 'register-fleet-record',
  osdkMetadata: $osdkMetadata,
};
