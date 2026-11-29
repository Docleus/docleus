# Changelog

## 0.0.17 - 2026-11-30

### Fixes

- Run initial account setup and account/member critical sections inside shared database transactions. Concurrent web instances preserve one initial administrator and retain the last instance administrator or organization owner. Failed invitation grants roll back account creation and invitation consumption together.
- Reset organization settings and invitation forms when their route identity changes. Pending data from the previous organization or invitation cannot remain actionable during navigation.
- Display plugin-setting write failures, allow retries and disable controls during pending writes.
- Reload organization frontend registrations after enablement saves, immediately mounting and disposing plugin settings pages and search providers.
- Return keyboard focus to the command-search trigger when closing the palette.

### Components and upgrade

Core/SDK and all twenty core packages use 0.0.15. Plugins and template use 0.0.15, except change requests and S3 blobs at 0.0.16. Each component retains its independently tested minimum core version. Upgrade the complete bundled image after consistent database, blob and configuration backups and review runtime-installed overrides.

## 0.0.16 - 2026-11-29

This patch repairs sixteen reviewed defects in editing, publication, Markdown import/export, search, plugin settings, blob collection and deployment.

- Preserve the displayed body's base revision through title saves, so a stale editor receives a conflict and retains another author's saved text.
- Abort blob collection when a retained publication's file manifest cannot be read completely.
- Preserve nested SUMMARY pages, parsed heading titles and literal navigation labels through Markdown directory round trips.
- Discard obsolete frontend responses before changing the current space's plugins.
- Detect pending publication changes across every configured space, support first-publication retries and show readable publication status on organization cards.
- Serialize site creation with organization deletion and record site removal durably for dependent projections.
- Remove deleted space and site search documents and replay repaired projections during upgrade.
- Distinguish explicit plugin enablement overrides from inherited values.
- Forward S3 prefixes and temporary-credential session tokens, and complete the hosted-storage Compose instructions.
- Commit collector schedules with their queued jobs, recover legacy orphan schedules and retry successor enqueue failures.
- Show embedded-editor save failures when the host omits its status callback.

### Components and upgrade

Core/SDK and all twenty core packages use 0.0.14. Plugins and template use 0.0.14, except change requests and S3 blobs at 0.0.15. Search requires core/SDK 0.0.14. Other components retain independently tested minimums. Upgrade the complete bundled image after consistent database, blob and configuration backups and review runtime-installed overrides.

## 0.0.15 - 2026-11-29

### Patch fixes

- Preserve adjacent nested lists whose items begin with thematic breaks during Markdown export.
- Preserve title and body input when the first inline title write moves to a change-request branch, including failed title writes.
- Keep manual branch navigation isolated from delayed writes and saved base revisions.
- Keep delayed writes on an earlier page from navigating and replacing the current editor, and retain pending body input during active tree operations.
- Cover successful and failed title writes with pending body saves through real Chromium workflows.

### Components and upgrade

- Use core/SDK and all twenty core packages at 0.0.13.
- Use plugins/template at 0.0.13, except change requests and S3 blobs at 0.0.14.
- Require core/SDK 0.0.13 for CommonMark and change requests.
- Pin verified published component sources and checksums. Upgrade the complete image after consistent backups and review runtime-installed overrides.

## 0.0.14 - 2026-11-29

### Patch fixes

- Bind OIDC subject identities to their source and issuer, with verified-email recovery for legacy bindings.
- Revalidate active and passive collaboration clients after login revocation, expiry or permission changes, and retire persisted records for deleted pages during branch flush.
- Validate conflict resolutions before storage and require resolved content to pass checks and reviews on its new draft head.
- Retain failed page-title edits, preserve newer input when earlier saves refresh the page, serialize pending title saves, and retry through Done.
- Scope save feedback to the current page and branch and deliver in-flight editor results to the current callback.
- Preserve delayed writes on their original editing branch and isolate their saved heads from later editor generations.
- Preserve independent concurrent organization, space and site settings updates and await initialization before write transactions.
- Serialize organization deletion with space creation and restore every page from a large deleted subtree.
- Preserve Markdown list boundaries, GitBook code examples, encoded SUMMARY paths and literal percent filenames.
- Preserve PostgreSQL passwords and forward all documented OIDC settings in Compose.

### Components and upgrade

- Use core/SDK and all twenty core packages at 0.0.12.
- Use official plugins/template at 0.0.12, except change requests and S3 blobs at 0.0.13.
- Require core 0.0.12 for CommonMark and change requests and retain verified historical minimums for other components.
- Ensure legacy OIDC users have a verified-email sign-in or local password before upgrading.
- Apply saved conflict resolutions with Update from main and obtain checks and approvals for the resolved head.
- Record verified component sources and checksums in component-releases.json. Source and container delivery use separately verified artifacts.

## 0.0.13 - 2026-11-28

### Patch fixes

- Preserve pending collaborative body edits when page metadata changes.
- Flush stored collaboration drafts after restart with author access checks, and reject unconvertible strict snapshots while retaining recoverable state.
- Keep edit mode and drafts available after failed saves or plugin exit tasks.
- Bind OIDC callbacks to the initiating browser and resolve confidential-client secrets from environment references.
- Coordinate publication insertion and site deletion across database connections.
- Preserve adjacent Markdown lists and renamed SUMMARY.md titles during export.
- Use independent temporary files for concurrent boot-state writes and clean up failed replacements.
- Make install-lease takeover tests independent of database scheduling.

### Components and upgrade

- Use core/SDK and all twenty core packages at 0.0.11.
- Use official plugins/template at 0.0.11, except change requests and S3 blobs at 0.0.12.
- Require core 0.0.11 for CommonMark and change requests. Keep independently verified compatibility ranges for other components.
- Record exact published component sources and checksums in component-releases.json.
- Restart older in-flight OIDC logins. Reopen and save legacy pending collaborative drafts before merging. Review historical configurations and backups containing inline OIDC secrets.
- Complete source and versioned container delivery use separately verified artifacts. Packages remain private and unpublished on npm.

## 0.0.12 - 2026-11-27

### Patch fixes

- Serialize editor saves, drain edits made during a pending write, and report failures after leaving.
- Require durable collaborative snapshots before merge, rebase and conflict previews.
- Collect only unchanged blob generations; retain S3 candidates when safe conditional deletion is unavailable.
- Apply database projections and cursor updates in one transaction across processes, with nested savepoints and early SQLite write locks.
- Resolve site export configuration, database, plugins and blob secret like serve and migrate.
- Resume interrupted close cleanup and protect later branch edits with conditional branch removal.
- Make database lease renewal tests independent of CI scheduling.

### Components and upgrade

- Use core/SDK and all twenty core packages at 0.0.10.
- Use official plugins/template at 0.0.10, except change requests and S3 blobs at 0.0.11.
- Require core 0.0.10 for collaboration, change requests, search and S3 blobs; retain earlier declared compatibility for the other seven components.
- Record exact component source commits and checksums in component-releases.json; source and container delivery follow their independently verified artifacts.
- See DEPLOYMENT.md for runtime plugin overrides, consistent backups and S3 orphan-retention guidance. Packages remain private and unpublished on npm.

## 0.0.11 - 2026-11-13

### Patch fixes

- Wait for the dependent sites service and instance API after configured storage providers are mounted, so instance creation returns only after both have initialized.
- Add a PostgreSQL CI job for core's database-backed tests.
- Pin the tested PostgreSQL and RustFS image digests in the standard Compose deployment, with `POSTGRES_IMAGE` and `S3_IMAGE` overrides.

### Packages and source set

- Use core and all twenty core packages at 0.0.9.
- Use official plugins and template at 0.0.9, except change requests and S3 blobs at 0.0.10.
- Declare matching plugin platform and SDK peer ranges of `>=0.0.1 <0.0.10`.
- Update distribution metadata, deployment image defaults and build examples for 0.0.11.

Component source commits, Git trees, release URLs and metadata checksums are pinned from the published component releases and verified downloads. Container pins and native image acceptance follow the frozen source archive. npm packages remain private and unpublished.

## 0.0.10 - 2026-11-10

### Patch fixes

- Consistent environment-template filenames for release downloads and source checkouts, with matching deployment commands and Compose guidance.

### Packages and source set

- Use core and all twenty core packages at 0.0.8, with the exact official plugin/template versions in `component-releases.json`.
- Pin actual component commits, Git trees, release URLs and verified metadata checksums.
- Record verified plugin platform/SDK ranges: `>=0.0.1 <0.0.9`.
- Update distribution metadata, Compose/image defaults and build examples for 0.0.10; verify the generated compatibility matrix against the pinned components.

Container source pins and native image acceptance/publication follow the frozen source archive. npm packages remain private and unpublished.

## 0.0.9 - 2026-11-09

### Patch fixes

- Verify S3 read-token expiry with the injected service clock while preserving token encoding, HMAC checks and the existing expiry boundary.

### Packages and source set

- Use core and all twenty core packages at 0.0.8, with the exact official plugin/template versions in `component-releases.json`.
- Pin actual component commits, Git trees, release URLs and verified metadata checksums.
- Record verified plugin platform/SDK ranges: `>=0.0.1 <0.0.9`.
- Update distribution metadata, Compose/image defaults, build examples and the generated compatibility matrix for 0.0.9.

Container source pins and native image acceptance/publication follow the frozen source archive. npm packages remain private and unpublished.

## 0.0.8 - 2026-11-09

### Patch fixes

- Recover partially completed change-request merges without a second main commit, preserve the original merge revision and retain later branch edits.

### Packages and source set

- Use core and all twenty core packages at 0.0.8, with the exact official plugin/template versions in `component-releases.json`.
- Pin actual component commits, Git trees, release URLs and verified metadata checksums.
- Record verified plugin platform/SDK ranges: `>=0.0.1 <0.0.9`.
- Update distribution metadata, Compose/image defaults, build examples and the generated compatibility matrix for 0.0.8.

Container source pins and native image acceptance/publication follow the frozen source archive. npm packages remain private and unpublished.

## 0.0.7 - 2026-11-09

### Patch fixes

- Back up SQLite before migrations when boot state is malformed, preserve invalid state bytes and record current versions only after successful startup.

### Packages and source set

- Use core and all twenty core packages at 0.0.8, with the exact official plugin/template versions in `component-releases.json`.
- Pin actual component commits, Git trees, release URLs and verified metadata checksums.
- Record verified plugin platform/SDK ranges: `>=0.0.1 <0.0.9`.
- Update distribution metadata, Compose/image defaults, build examples and the generated compatibility matrix for 0.0.7.

Container source pins and native image acceptance/publication follow the frozen source archive. npm packages remain private and unpublished.

## 0.0.6 - 2026-11-09

### Patch fixes

- Require explicit site publication revisions to belong to main, preserving historical main revisions and rejecting branch snapshots before rendering or storing publications.

### Packages and source set

- Use core and all twenty core packages at 0.0.7, with the exact official plugin/template versions in `component-releases.json`.
- Pin actual component commits, Git trees, release URLs and verified metadata checksums.
- Record verified plugin platform/SDK ranges: `>=0.0.1 <0.0.8`.
- Update distribution metadata, Compose/image defaults, build examples and the generated compatibility matrix for 0.0.6.

Container source pins and native image acceptance/publication follow the frozen source archive. npm packages remain private and unpublished.

## 0.0.5 - 2026-11-09

### Patch fixes

- Lease checks that stop stale plugin installation, replacement and uninstall mutations after ownership or renewal loss, while preserving same-database runtime storage handoffs.

### Packages and source set

- Use core and all twenty core packages at 0.0.6, with the exact official plugin/template versions in `component-releases.json`.
- Pin actual component commits, Git trees, release URLs and verified metadata checksums.
- Record verified plugin platform/SDK ranges: `>=0.0.1 <0.0.7`.
- Update distribution metadata, Compose/image defaults, build examples and the generated compatibility matrix for 0.0.5.

Container source pins and native image acceptance/publication follow the frozen source archive. npm packages remain private and unpublished.

## 0.0.4 - 2026-11-09

### Patch fixes

- Restore runtime plugins, deployment configuration and frontend state when installation, replacement or uninstall database writes fail.

### Packages and source set

- Use core and all twenty core packages at 0.0.4, with the exact official plugin/template versions in `component-releases.json`.
- Pin actual component commits, Git trees, release URLs and verified metadata checksums.
- Record verified plugin platform/SDK ranges: `>=0.0.1 <0.0.5`.
- Update distribution metadata, Compose/image defaults, build examples and the generated compatibility matrix for 0.0.4.

Container source pins and native image acceptance/publication follow the frozen source archive. npm packages remain private and unpublished.

## 0.0.3 - 2026-11-08

### Patch fixes

- Successful organization and space deletions revoke grants for the deleted scopes, including an organization's descendant spaces.
- Replay historical deletions before the API accepts requests, and reconcile later content-service deletions through a durable content-log projection.
- Retry failed grant cleanup through content-log catch-up or restart without losing the pending deletion event.

### Packages and source set

- Use core and all 20 monorepo packages at 0.0.3, with official plugin and template releases at 0.0.3.
- Pin the published component commits, Git trees, release links, and verified metadata checksums in `component-releases.json`.
- Declare and verify plugin platform/SDK compatibility as `>=0.0.1 <0.0.4`, covering core 0.0.1, 0.0.2, and 0.0.3.
- Update distribution metadata, deployment image defaults, build examples, and the generated compatibility matrix for 0.0.3.
- Adapt the theme asset snapshot and supported change-request browser fixture to the new versions.

Container source pins, image acceptance, and publication follow the frozen source archive in separately reviewed steps. npm packages remain private and unpublished.

## 0.0.2 - 2026-11-08

### Patch fixes

- Core closes accepted TCP connections that have not sent a request during shutdown, while active HTTP requests finish gracefully.
- Editor preserves pending local text selections when remote caret updates arrive before the browser selection event.
- Collaboration rechecks editing and snapshot authorization after grants, users, plugin state, or branch policy change.

### Packages and source set

- Use core and all 20 monorepo packages at 0.0.2, with official plugin and template releases at 0.0.2.
- Record exact component commits, Git trees, release links, and metadata checksums in `component-releases.json`.
- Declare and verify plugin platform/SDK compatibility as `>=0.0.1 <0.0.3`, covering core 0.0.1 and 0.0.2.
- Update distribution metadata, deployment image defaults, build examples, and the generated compatibility matrix for 0.0.2.
- Adapt theme asset assertions and the supported change-request browser fixture to the new versions.

Container source pins, image acceptance, and publication follow the frozen source archive in separately reviewed steps. npm packages remain private and unpublished.

## 0.0.1 - 2026-11-03

The first public preview provides a complete source archive and independently
versioned core and plugin releases. Container delivery follows the source
publication; availability, supported platforms, and the immutable image digest
are recorded in the release's `container-0.0.1.json` asset.

### Included scope

- Accounts, invitations, organization/space roles, and OIDC sign-in.
- Tiptap block editing, Yjs collaboration, and change requests with review, merge, and conflict resolution.
- CommonMark/GFM blocks, source-preserving Markdown import/export, Mermaid, and llms.txt.
- Immutable site publications, rollback, custom domains, static export, and the default theme.
- SQLite/Postgres storage, local/S3-compatible blobs, and database full-text search.
- In-process plugins, host-provided SDK/React modules, and runtime installation.
- Docker and small/standard Compose deployment templates.

### Preparation changes

- Align source-package metadata, compatibility checks, and side-by-side development instructions.
- Separate the distribution overview from deployment/upgrade operations.
- Correct deployment-config examples to use plugin rows with stable ids.
- Add shared CI callers and community contribution/reporting templates.
- Keep the current page visible in the navigation tree when it or an ancestor is moved.
- Add a manual container publication workflow using frozen source and base-image pins, with native AMD64/ARM64 acceptance before version tagging.
- Let Compose use the prebuilt GHCR image by default, with a local-image override.
- Verify published content and the admin session after a container restart in the Compose smoke test.

### Limitations

- Every SDK extension point is experimental before 1.0.
- Packages remain private and depend on sibling source checkouts; npm distribution is not part of this preparation.
- Container publication and external-service acceptance remain separate release gates.
- Static exports do not include server-backed search.
- Git Sync, stable SDK guarantees, and AI/MCP features are outside this release's scope.
