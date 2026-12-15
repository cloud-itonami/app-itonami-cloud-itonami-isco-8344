import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-8344 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objLiftingTruckFleetRecord = defineObject({
  apiName: "LiftingTruckFleetRecord",
  displayName: "Lifting Truck Fleet Record",
  pluralDisplayName: "Lifting Truck Fleet Records",
  description: "A service and safety record for an individual lifting truck (forklift) in the warehouse fleet.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    truckDesignation: str(),
    loadCapacityKg: dbl(),
    lastServiceDate: ts(),
    operationalStatus: str(),
    safetyInspectionPassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrewShiftAssignment = defineObject({
  apiName: "CrewShiftAssignment",
  displayName: "Crew Shift Assignment",
  pluralDisplayName: "Crew Shift Assignments",
  description: "A scheduled shift linking an operator to a specific time window and assigned truck.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    shiftStart: ts(),
    shiftEnd: ts(),
    assignedTruckId: str(),
    overtimeHours: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceOrder = defineObject({
  apiName: "MaintenanceOrder",
  displayName: "Maintenance Order",
  pluralDisplayName: "Maintenance Orders",
  description: "A work order for scheduled or corrective maintenance on a lifting truck.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderType: str(),
    priorityLevel: int(),
    estimatedDurationMinutes: int(),
    createdDate: ts(),
    completedDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWarehouseZone = defineObject({
  apiName: "WarehouseZone",
  displayName: "Warehouse Zone",
  pluralDisplayName: "Warehouse Zones",
  description: "A physical zone within the warehouse where lifting trucks operate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    zoneCode: str(),
    floorAreaSqM: dbl(),
    hazardLevel: int(),
    accessRestricted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecisionLog = defineObject({
  apiName: "GovernorDecisionLog",
  displayName: "Governor Decision Log",
  pluralDisplayName: "Governor Decision Logs",
  description: "An immutable audit entry recording a governor decision on an operational action.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionTimestamp: ts(),
    decisionOutcome: str(),
    governorPolicyRef: str(),
    escalationRequired: bool(),
    auditTrailHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTruckAssignedToShift = defineLink({
  apiName: "truckAssignedToShift",
  one: {
    object: objLiftingTruckFleetRecord,
    metadata: {
      apiName: "shiftAssignments",
      displayName: "shiftAssignments",
      pluralDisplayName: "shiftAssignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrewShiftAssignment,
    metadata: {
      apiName: "truckRecord",
      displayName: "truckRecord",
      pluralDisplayName: "truckRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMaintenanceOrderForTruck = defineLink({
  apiName: "maintenanceOrderForTruck",
  one: {
    object: objMaintenanceOrder,
    metadata: {
      apiName: "maintenanceOrders",
      displayName: "maintenanceOrders",
      pluralDisplayName: "maintenanceOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLiftingTruckFleetRecord,
    metadata: {
      apiName: "truckRecord",
      displayName: "truckRecord",
      pluralDisplayName: "truckRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTruckOperatesInZone = defineLink({
  apiName: "truckOperatesInZone",
  one: {
    object: objLiftingTruckFleetRecord,
    metadata: {
      apiName: "zoneAssignments",
      displayName: "zoneAssignments",
      pluralDisplayName: "zoneAssignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWarehouseZone,
    metadata: {
      apiName: "warehouseZone",
      displayName: "warehouseZone",
      pluralDisplayName: "warehouseZone",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecisionOnOrder = defineLink({
  apiName: "governorDecisionOnOrder",
  one: {
    object: objGovernorDecisionLog,
    metadata: {
      apiName: "decisionLogs",
      displayName: "decisionLogs",
      pluralDisplayName: "decisionLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceOrder,
    metadata: {
      apiName: "maintenanceOrder",
      displayName: "maintenanceOrder",
      pluralDisplayName: "maintenanceOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShiftAssignmentInZone = defineLink({
  apiName: "shiftAssignmentInZone",
  one: {
    object: objCrewShiftAssignment,
    metadata: {
      apiName: "zoneShifts",
      displayName: "zoneShifts",
      pluralDisplayName: "zoneShifts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWarehouseZone,
    metadata: {
      apiName: "warehouseZoneRef5",
      displayName: "warehouseZoneRef5",
      pluralDisplayName: "warehouseZoneRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterFleetRecord = defineCreateObjectAction({
  objectType: objLiftingTruckFleetRecord,
  apiName: "register-fleet-record",
  displayName: "Register Fleet Record",
  description: "Register a new lifting truck into the warehouse fleet with initial service and safety data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    truckDesignation: reqStr(),
    loadCapacityKg: reqDbl(),
    lastServiceDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleCrewShift = defineCreateObjectAction({
  objectType: objCrewShiftAssignment,
  apiName: "schedule-crew-shift",
  displayName: "Schedule Crew Shift",
  description: "Create a new shift assignment linking an operator to a truck and time window.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorName: reqStr(),
    shiftStart: reqTs(),
    shiftEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenMaintenanceOrder = defineCreateObjectAction({
  objectType: objMaintenanceOrder,
  apiName: "open-maintenance-order",
  displayName: "Open Maintenance Order",
  description: "Create a new maintenance order for a truck based on inspection findings or usage thresholds.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderType: reqStr(),
    priorityLevel: reqInt(),
    estimatedDurationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecisionLog,
  apiName: "approve-governor-decision",
  displayName: "Approve Governor Decision",
  description: "Record a governor approval or rejection on a pending operational decision.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionTimestamp: reqTs(),
    decisionOutcome: reqStr(),
    governorPolicyRef: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteMaintenanceOrder = defineCreateObjectAction({
  objectType: objMaintenanceOrder,
  apiName: "complete-maintenance-order",
  displayName: "Complete Maintenance Order",
  description: "Mark a maintenance order as completed and update the truck's service record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderType: reqStr(),
    priorityLevel: reqInt(),
    estimatedDurationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
