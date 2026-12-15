export const REPO_FULL_NAME = "cloud-itonami/app-itonami-app-forms" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-app-forms-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiformsfrontend" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAppForms" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Forms Frontend Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing ClojureScript-based form frontend applications, their build artifacts, and Kotodama S-form specifications within the Itonami platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-forms-frontend-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FormApplication": "entityId",
  "BuildArtifact": "entityId",
  "KotodamaSpec": "entityId",
  "MigrationRecord": "entityId",
  "PageTemplate": "entityId",
  "DependencyManifest": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "trigger-form-build": {
    "objectType": "BuildArtifact",
    "primaryKey": "entityId"
  },
  "lock-kotodama-spec": {
    "objectType": "KotodamaSpec",
    "primaryKey": "entityId"
  },
  "execute-migration": {
    "objectType": "MigrationRecord",
    "primaryKey": "entityId"
  },
  "deploy-build-artifact": {
    "objectType": "BuildArtifact",
    "primaryKey": "entityId"
  },
  "resolve-dependencies": {
    "objectType": "DependencyManifest",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
