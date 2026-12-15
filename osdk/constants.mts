export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-2652" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-265-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.watchclockplantoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic2652" as const;
export const ONTOLOGY_DISPLAY_NAME = "Watch & Clock Plant Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC 2652 watch and clock manufacturing plant operations coordination, covering production batches, maintenance scheduling, safety flags, and shipment tracking." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/watch-clock-plant-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionBatch": "entityId",
  "MaintenanceSchedule": "entityId",
  "SafetyConcern": "entityId",
  "ShipmentRecord": "entityId",
  "AuditLedgerEntry": "entityId",
  "PlantEquipment": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-production-batch": {
    "objectType": "ProductionBatch",
    "primaryKey": "entityId"
  },
  "schedule-maintenance": {
    "objectType": "MaintenanceSchedule",
    "primaryKey": "entityId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "entityId"
  },
  "coordinate-shipment": {
    "objectType": "ShipmentRecord",
    "primaryKey": "entityId"
  },
  "resolve-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "entityId"
  },
  "register-plant-equipment": {
    "objectType": "PlantEquipment",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
