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
  description: "Common governed interface for cloud-itonami/app-itonami-app-forms under ADR-2608130100 and ADR-0093.",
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

export const objFormApplication = defineObject({
  apiName: "FormApplication",
  displayName: "Form Application",
  pluralDisplayName: "Form Applications",
  description: "A ClojureScript-based frontend application that renders dynamic forms for the Itonami platform.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    applicationName: str(),
    frontendNamespace: str(),
    buildTool: str(),
    isActive: bool(),
    lastBuildTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBuildArtifact = defineObject({
  apiName: "BuildArtifact",
  displayName: "Build Artifact",
  pluralDisplayName: "Build Artifacts",
  description: "A compiled output artifact produced from a form application build pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactVersion: str(),
    buildStatus: str(),
    buildDurationSeconds: int(),
    isDeployed: bool(),
    buildTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotodamaSpec = defineObject({
  apiName: "KotodamaSpec",
  displayName: "Kotodama S-Form Specification",
  pluralDisplayName: "Kotodama S-Form Specifications",
  description: "A Kotodama S-form specification document that defines form structure and behavior for the Itonami platform.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    specVersion: str(),
    formSchemaHash: str(),
    fieldCount: int(),
    isLocked: bool(),
    lastModifiedTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationRecord = defineObject({
  apiName: "MigrationRecord",
  displayName: "Migration Record",
  pluralDisplayName: "Migration Records",
  description: "A record tracking schema or data migration between Kotodama specification versions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    migrationName: str(),
    fromVersion: str(),
    toVersion: str(),
    isReversible: bool(),
    executedTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPageTemplate = defineObject({
  apiName: "PageTemplate",
  displayName: "Page Template",
  pluralDisplayName: "Page Templates",
  description: "An HTML page template used to render form frontends via the gen-page script.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    templateName: str(),
    templatePath: str(),
    renderEngine: str(),
    isActive: bool(),
    createdTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDependencyManifest = defineObject({
  apiName: "DependencyManifest",
  displayName: "Dependency Manifest",
  pluralDisplayName: "Dependency Manifests",
  description: "A manifest tracking external dependencies (npm, Clojure) for a form application build environment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    manifestType: str(),
    dependencyCount: int(),
    hasLockFile: bool(),
    lastResolvedTimestamp: ts(),
    manifestPath: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProducesBuildArtifact = defineLink({
  apiName: "producesBuildArtifact",
  one: {
    object: objFormApplication,
    metadata: {
      apiName: "buildArtifacts",
      displayName: "buildArtifacts",
      pluralDisplayName: "buildArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBuildArtifact,
    metadata: {
      apiName: "sourceApplication",
      displayName: "sourceApplication",
      pluralDisplayName: "sourceApplication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDefinesFormSchema = defineLink({
  apiName: "definesFormSchema",
  one: {
    object: objKotodamaSpec,
    metadata: {
      apiName: "targetApplications",
      displayName: "targetApplications",
      pluralDisplayName: "targetApplications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFormApplication,
    metadata: {
      apiName: "governingSpec",
      displayName: "governingSpec",
      pluralDisplayName: "governingSpec",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigratesBetweenSpecs = defineLink({
  apiName: "migratesBetweenSpecs",
  one: {
    object: objMigrationRecord,
    metadata: {
      apiName: "sourceSpec",
      displayName: "sourceSpec",
      pluralDisplayName: "sourceSpec",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotodamaSpec,
    metadata: {
      apiName: "migrationRecords",
      displayName: "migrationRecords",
      pluralDisplayName: "migrationRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRendersViaTemplate = defineLink({
  apiName: "rendersViaTemplate",
  one: {
    object: objFormApplication,
    metadata: {
      apiName: "pageTemplates",
      displayName: "pageTemplates",
      pluralDisplayName: "pageTemplates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPageTemplate,
    metadata: {
      apiName: "renderedApplications",
      displayName: "renderedApplications",
      pluralDisplayName: "renderedApplications",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeclaresDependencies = defineLink({
  apiName: "declaresDependencies",
  one: {
    object: objFormApplication,
    metadata: {
      apiName: "dependencyManifests",
      displayName: "dependencyManifests",
      pluralDisplayName: "dependencyManifests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDependencyManifest,
    metadata: {
      apiName: "declaringApplication",
      displayName: "declaringApplication",
      pluralDisplayName: "declaringApplication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionTriggerFormBuild = defineCreateObjectAction({
  objectType: objBuildArtifact,
  apiName: "trigger-form-build",
  displayName: "Trigger Form Build",
  description: "Initiates a new build for the specified form application, producing a new build artifact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactVersion: reqStr(),
    buildStatus: reqStr(),
    buildDurationSeconds: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLockKotodamaSpec = defineCreateObjectAction({
  objectType: objKotodamaSpec,
  apiName: "lock-kotodama-spec",
  displayName: "Lock Kotodama Spec",
  description: "Locks a Kotodama S-form specification to prevent further edits until unlocked.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    specVersion: reqStr(),
    formSchemaHash: reqStr(),
    fieldCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteMigration = defineCreateObjectAction({
  objectType: objMigrationRecord,
  apiName: "execute-migration",
  displayName: "Execute Migration",
  description: "Runs the migration between two Kotodama specification versions and records the outcome.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    migrationName: reqStr(),
    fromVersion: reqStr(),
    toVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployBuildArtifact = defineCreateObjectAction({
  objectType: objBuildArtifact,
  apiName: "deploy-build-artifact",
  displayName: "Deploy Build Artifact",
  description: "Deploys a successfully built artifact to the target environment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactVersion: reqStr(),
    buildStatus: reqStr(),
    buildDurationSeconds: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveDependencies = defineCreateObjectAction({
  objectType: objDependencyManifest,
  apiName: "resolve-dependencies",
  displayName: "Resolve Dependencies",
  description: "Resolves and locks all declared dependencies for the manifest, updating the lock file.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    manifestType: reqStr(),
    dependencyCount: reqInt(),
    hasLockFile: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
