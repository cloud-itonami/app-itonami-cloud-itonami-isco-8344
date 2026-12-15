import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleCrewShift {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedTruckId: {
      displayName: 'AssignedTruckId';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operatorName: {
      displayName: 'OperatorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    overtimeHours: {
      displayName: 'OvertimeHours';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    shiftEnd: {
      displayName: 'ShiftEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    shiftStart: {
      displayName: 'ShiftStart';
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
   * Create a new shift assignment linking an operator to a truck and time window.
   */
  export interface Params {
    readonly assignedTruckId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly operatorName: ActionParam.PrimitiveType<'string'>;

    readonly overtimeHours?: ActionParam.PrimitiveType<'double'> | null;

    readonly shiftEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly shiftStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new shift assignment linking an operator to a truck and time window.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleCrewShift.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleCrewShift.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new shift assignment linking an operator to a truck and time window.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [assignedTruckId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} operatorName
 * @param {ActionParam.PrimitiveType<"double">} [overtimeHours]
 * @param {ActionParam.PrimitiveType<"timestamp">} shiftEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} shiftStart
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleCrewShift extends ActionDefinition<scheduleCrewShift.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleCrewShift';
    description: 'Create a new shift assignment linking an operator to a truck and time window.';
    displayName: 'Schedule Crew Shift';
    modifiedEntities: {
      CrewShiftAssignment: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleCrewShift.ParamsDefinition;
    rid: 'ri.action.schedule-crew-shift';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-crew-shift';

    signatures: scheduleCrewShift.Signatures;
  };
  apiName: 'scheduleCrewShift';
  type: 'action';
  unsanitizedApiName: 'schedule-crew-shift';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleCrewShift: scheduleCrewShift = {
  apiName: 'scheduleCrewShift',
  type: 'action',
  unsanitizedApiName: 'schedule-crew-shift',
  osdkMetadata: $osdkMetadata,
};
