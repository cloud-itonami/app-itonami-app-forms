<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-app-forms — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-app-forms-v1`
- **Display Name**: Itonami Forms Build Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiFormsBuildToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiFormsBuildToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 0 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `FormApplication` (PK: `entityId`) — A registered Itonami forms frontend application with its build lifecycle state.
- `BuildArtifact` (PK: `entityId`) — A produced build output artifact associated with a form application build cycle.
- `DependencyManifest` (PK: `entityId`) — Resolved dependency tree for a form application build, tracking ClojureScript and npm dependencies.
- `KotodamaSpec` (PK: `entityId`) — A Kotoba S-form specification governing ontology object constraints and invariants.
- `PageTemplate` (PK: `entityId`) — An HTML page template used for generating form frontend pages.
- `MigrationRecord` (PK: `entityId`) — A record of a schema or data migration executed against the forms ontology.
