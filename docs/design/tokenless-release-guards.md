# Tokenless publication guards

Task #69 belongs to site Story #2571, Feature #1597 and Epic #1596. It inherits
`platform.public-artifact-integrity.enabled`; authentication and integrity remain
mandatory and cannot be disabled by that rollout control.

Reuse Schema's approved main `cd.yml` / production publication boundary. Pin the
reviewed npm client with installation scripts disabled in both release jobs, and
recheck current main immediately before npm publication. Retain the earlier
exact-source CI, archive, provenance, release and package-build checks.

The hosted publisher must require GitHub OIDC and use separate empty temporary
user/global npm configuration files. Existing ambient configuration cannot provide
a stored credential. Cleanup runs on success and failure, and npm errors propagate.
No dependency code or package lifecycle executes in the privileged publication step.

Tests execute the actual workflow shell with controlled command doubles: matching
and moved main, failed fetch, missing OIDC, isolated configuration, npm failure and
cleanup. Validate the client pin and retain all existing package coverage, build,
types, lint and audit gates. Verify protected source/main CI, ordinary production
CD, registry provenance and consumers before completion. Hold any independently
owned source or security blocker; do not merge unrelated work to release this task.

Rollback holds publication and repairs the approved pipeline. It never restores
an npm publishing credential or creates a local/alternate publisher.

The full audit also requires a compatible process-launcher lock repair for GHSA-ghv9-86vm-4v8m. Resolve the retained development cross-spawn copy to 7.1.2 within its existing range. Remove npm-run-all, whose sole use sequences five audit scripts and retains a major-6 launcher that fails the quoted-command qualification even after its compatible update. Use npm's existing script calls in the same order, stopping on the first failure; keep each individual audit script unchanged. Prune only dependencies no longer reachable after that removal and preserve all unrelated resolved versions.

Before replacing the orchestration, execute the actual audit shell against an isolated npm command double: successful execution must call all five scripts in order, and failure at each position must stop subsequent calls and preserve the failing exit code. Installed-parser regressions cover every remaining launcher copy and verify literal arguments, quoted/trailing-dot batch paths and line-break rejection, alongside a real ordinary child-process control. Native Windows execution is not claimed.
