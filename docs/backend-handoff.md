# Gclout admin authentication and backend handoff

Gclout already has a Supabase project. This document is a proposal for the Gclout team and the company building the backend to review together. Table and permission names below describe the data the admin app needs. The building company should map them to its existing schema before either team writes migrations.

## What works locally

Run `npm run dev` and open `/login` on the port Next prints. Use `test@gclout.com` with password `test`. The development adapter displays Samuel Oluwasegun and looks up a separate active admin membership. The cookie is HTTP-only, scoped to the app, and points to a session held by the development server. Sessions expire after one hour. Signing out revokes this browser’s session. Restarting the development server clears its sessions.

For a local review, start the server with `GCLOUT_DEV_ACCOUNT_STATE=locked npm run dev` to see the locked-account state, or use `non-admin` for an authenticated account without dashboard access. The default is `active`. Run `npm test` for deterministic expiry, revocation, login form and access checks. Preview and production builds keep sign-in unavailable until a live adapter is configured.

## Integration points

| Contract | Responsibility |
| --- | --- |
| `AuthAdapter.signIn(credentials)` | Validate credentials with the provider. Return a server-side session handle or a typed failure. The login action checks membership before issuing a cookie. |
| `signOut(handle)` | Revoke this session. The server action clears the browser cookie and redirects to sign-in. |
| `getCurrentUser(handle)` | Verify the session and return its expiry and a minimal identity with a stable user ID, display name and email. Report a missing, expired or locked session explicitly. |
| `getAdminMembership(userId)` | Read the authoritative, active admin assignment for that identity. A missing, revoked or mismatched assignment denies access. |
| `getDashboardRepository()` | Require a verified admin before reading dashboard data. Server pages load only their own screen data and pass it into client views. The current implementation uses sample records. |

The auth interface lives in `src/lib/auth/contract.ts`. Provider selection lives in `src/lib/auth/provider.ts`. The repository contract and selection live in `src/lib/repositories/contract.ts` and `server.ts`. A live provider may need a different cookie transport and token-refresh implementation. Keep those changes in the server auth layer. Build request-scoped data clients with the caller’s verified identity when connecting the live repository. [Supabase server-side client guide](https://supabase.com/docs/guides/auth/server-side/creating-a-client)

Most dashboard edits, including suspensions, approvals, profile edits and role-management toggles, are still local UI state. They do not grant access or create durable business records. Password recovery currently points the user to their workspace administrator. Enable each live mutation only after its database permission and audit behavior are agreed.

## Migration checklist

Complete the checklist in staging against the agreed schema. Use stable IDs throughout. The demo contains display slugs, duplicated billing labels and role-request names that differ from the linked profile. Seed staging with a purpose-built test set and reconcile real records by approved identifiers.

| Done | Area | Data the app needs | Staging acceptance check |
| --- | --- | --- | --- |
| [ ] | Users | Canonical Auth user UUID, sign-in identity, account lock/disable state and owner of imports, invitations and recovery. | Reconcile counts and duplicate identities. Confirm invited, active and locked users follow the agreed login rules. |
| [ ] | Profiles | Unique FK to the Auth UUID, display name, contact fields with visibility rules and optional region, avatar and profile attributes. Define nullability and deletion behavior. | An email or display-name change preserves all joins. Missing optional data renders correctly. Review orphan profiles. |
| [ ] | Admin roles and memberships | Stable role IDs, user FK, workspace or global scope, active/revoked state, grantor and grant/revoke times. Define uniqueness per user and scope. | A normal platform user is denied. Revoking a membership removes access on the next protected read. Changing a public profile role cannot grant admin access. |
| [ ] | Permissions | Stable permission keys, role-to-permission mapping, workspace scope, and a named owner for privileged assignments. | Run an allowed and a denied read/write for each supported role, including cross-workspace checks if applicable. |
| [ ] | Role requests | Request ID, applicant FK, current/requested platform role, reason, submission time, decision state, reviewer FK, decision reason and time. | Two reviewers deciding the same pending request produce one final transition. An approval updates the intended platform role and writes the audit event in one transaction. |
| [ ] | Verification requests | Applicant FK, requested verification, private evidence references, submission and review timestamps, reviewer and outcome. | Only authorized reviewers can access evidence. A decision updates the badge/status once. A rejected request retains its reason. |
| [ ] | Audit events | Immutable event ID, verified actor, scope, action, target ID, timestamp, reason, outcome and operation ID. Define redaction, retention and permitted readers. | Each successful privileged write has one corresponding event after retries. Verify ordinary clients cannot insert arbitrary actors, edit events or remove history. |
| [ ] | Sessions | Provider-owned expiry and refresh, current-device versus all-device sign-out, revocation, lockout and any idle timeout or MFA requirements. | Exercise expiry during a visit, refresh, logout, back navigation and admin revocation. Issue fresh staging sessions to testers. Exclude development session handles from imports. |

## Permission decisions

The building company should supply a role-by-action matrix with **allow, deny and scope** for each cell. These are proposed boundaries for that review. The local adapter implements only the active-admin entrance check.

| Operation | Decision to confirm |
| --- | --- |
| Open dashboard, list users, read profiles or export reports | Which roles may read each field or export it? What countries, workspaces or organizations can each role see? |
| Suspend/reactivate a user or take down/restore content | Which separate permissions authorize each transition? Who can act on their own account, another admin or a previously reversed decision? |
| Review role applications | Who may inspect, approve and reject? Which platform roles can each reviewer grant? Keep staff access grants on their own privileged path. |
| Review verification evidence | Who can view the private file, decide the request and see its history? What file retention and link expiry apply? |
| Manage staff, assign admin roles or change permissions | Who can invite, grant or revoke? Who provisions the first admin and protects the last one? |
| Read audit history or revoke sessions | Who can read which events, revoke one device, or end someone else’s sessions? Which operations require reauthentication? |

Apply database grants and row-level security to exposed tables and storage policies to evidence. Derive scope and authority from server-controlled records. Keep privileged service credentials on the server. Each future Server Action or route handler that changes data must check the specific permission and validate the current state, even if its UI button is hidden. [Supabase row-level security guide](https://supabase.com/docs/guides/database/postgres/row-level-security)

## Questions for the building company

1. Which projects are development, staging and production? Who owns migrations, Auth settings, environment provisioning and rollback? Please share a schema diagram or versioned migrations, generated types and a sanitized sample of each relevant entity.
2. What is the canonical user key across Auth, profiles and requests? Could a person have multiple identities, emails or workspace memberships? Which records own lock status, platform role and staff access?
3. Will staff use invitations, email/password, OTP or SSO? Are MFA and reauthentication required? Who owns account provisioning, lock/unlock, password recovery, email delivery and redirect allowlists?
4. What are the approved admin roles and permission keys? Can you return the completed permission matrix above, the applicable RLS and storage policies, and one staging account for each access level?
5. For each request type, what statuses, transitions and rejection reasons already exist? Can a reviewer decide their own application? Which database operation owns the decision, update and audit event, and how does it handle retries or simultaneous decisions?
6. Which columns may appear in lists, detail views and exports? How are verification documents stored, accessed and removed? What must be redacted from audit events and who approves retention?
7. How long should admin sessions last, when should they refresh, and how quickly must a lock, role removal or device sign-out take effect? What behavior do you expect in another open tab or device? [Supabase session lifecycle](https://supabase.com/docs/guides/auth/sessions)
8. Which listing, filtering, pagination and aggregate endpoints or views already exist? What time zone, reporting windows and geographic scope define the numbers? Which screens are read-only for the first release?
9. Who will provide the staging URL and publishable key through the team’s configuration channel, verify the import and access tests, and approve the production cutover? What rollback point and recovery procedure have you tested?

## Cutover order

1. Agree on the schema mapping, permission matrix, session policy and named owners. Capture the decisions alongside the versioned backend migrations.
2. In staging, reconcile identities and profiles first, then backfill memberships, permissions and review records. Validate counts and foreign keys. Test evidence access and audit writes against representative records.
3. Connect the live auth adapter and server-side refresh flow in staging. Test an admin, a non-admin, a locked account and a revoked membership. Then replace mock repository reads screen by screen and compare results with the agreed data.
4. Enable mutations with per-operation authorization, transactional audit writes and retry handling. Run the checklist and rehearse rollback using the staging backup and the last known working live release.
5. After sign-off, promote the reviewed migrations and application configuration. Issue fresh sessions, check access and audit events, and monitor sign-in failures. If access validation fails, close admin access while restoring the approved live version.
