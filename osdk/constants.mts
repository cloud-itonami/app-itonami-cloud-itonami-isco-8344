export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-8344" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-834-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.liftingtruckwarehouseops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco8344" as const;
export const ONTOLOGY_DISPLAY_NAME = "Lifting Truck Warehouse Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 8344 (Lifting Truck Operators) covering fleet service records, crew-shift scheduling, maintenance coordination, and governor-gated operational decisions." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/lifting-truck-warehouse-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LiftingTruckFleetRecord": "entityId",
  "CrewShiftAssignment": "entityId",
  "MaintenanceOrder": "entityId",
  "WarehouseZone": "entityId",
  "GovernorDecisionLog": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-fleet-record": {
    "objectType": "LiftingTruckFleetRecord",
    "primaryKey": "entityId"
  },
  "schedule-crew-shift": {
    "objectType": "CrewShiftAssignment",
    "primaryKey": "entityId"
  },
  "open-maintenance-order": {
    "objectType": "MaintenanceOrder",
    "primaryKey": "entityId"
  },
  "approve-governor-decision": {
    "objectType": "GovernorDecisionLog",
    "primaryKey": "entityId"
  },
  "complete-maintenance-order": {
    "objectType": "MaintenanceOrder",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
