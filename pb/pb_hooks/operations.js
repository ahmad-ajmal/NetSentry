/// <reference path="../pb_data/types.d.ts" />
/**
 * What runs each operation in operations.json, and what this app asks its
 * agent for.
 *
 * Each handler is one the app's screens call too, at the route named above it, so
 * a person and an agent run the same code. The adapter has checked the caller and
 * the arguments, and had a person approve a destructive call, before one runs. See
 * "An operation run by a route handler" in reference/blueprint.md.
 */
const HOOKS = typeof __hooks === "undefined" ? __dirname : __hooks; // plain Node reads this file too

module.exports = {
  // Declared in events.json: what each may carry and how often it may be asked.
  events: require(`${HOOKS}/../../events.json`).events,
  onTask: (task, a2app) => require(`${__hooks}/agent_requests.js`).follow(task, a2app.app),
  readOnly: { agent_requests: ["status", "fired_by", "claimed_by", "result", "error"] },

  // This app keeps its own people and sign-in page.
  accounts: {
    collection: "users",
    person: (r) => ({ role: r.getString("role") === "admin" ? "owner" : "member", active: true }),
  },

  // What a new machine and a backup job call before they have a sign-in: enrol.pb.js
  // and backups.pb.js check the token each carries, and the rest holds no secret.
  publicRoutes: [
    "/api/netsentry/hb/{token}", "/api/netsentry/join", "/api/netsentry/whoami",
    "/api/netsentry/sensor/files", "/api/netsentry/sensor/install.sh", "/api/netsentry/sensor/install.ps1",
  ],

  handlers: {
    // POST /api/ops/assets-rescan (ops.pb.js)
    "assets.rescan": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'assets.rescan'),

    // POST /api/ops/assets-retire (ops.pb.js)
    "assets.retire": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'assets.retire'),

    // POST /api/ops/assets-reactivate (ops.pb.js)
    "assets.reactivate": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'assets.reactivate'),

    // POST /api/ops/assets-delete (ops.pb.js)
    "assets.delete": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'assets.delete'),

    // GET /api/ops/assets-impact (ops.pb.js)
    "assets.impact": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'assets.impact'),

    // GET /api/ops/assets-timeline (ops.pb.js)
    "assets.timeline": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'assets.timeline'),

    // POST /api/ops/findings-acknowledge (ops.pb.js)
    "findings.acknowledge": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'findings.acknowledge'),

    // POST /api/ops/findings-resolve (ops.pb.js)
    "findings.resolve": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'findings.resolve'),

    // POST /api/ops/findings-suppress (ops.pb.js)
    "findings.suppress": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'findings.suppress'),

    // POST /api/ops/findings-unsuppress (ops.pb.js)
    "findings.unsuppress": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'findings.unsuppress'),

    // GET /api/ops/findings-explain (ops.pb.js)
    "findings.explain": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'findings.explain'),

    // GET /api/ops/posture-overview (ops.pb.js)
    "posture.overview": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'posture.overview'),

    // POST /api/ops/sources-run-now (ops.pb.js)
    "sources.run-now": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'sources.run-now'),

    // POST /api/ops/sources-set-enabled (ops.pb.js)
    "sources.set-enabled": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'sources.set-enabled'),

    // POST /api/ops/rules-configure (ops.pb.js)
    "rules.configure": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'rules.configure'),

    // POST /api/ops/members-set-role (ops.pb.js)
    "members.set-role": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'members.set-role'),

    // POST /api/ops/settings-update (ops.pb.js)
    "settings.update": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'settings.update'),

    // GET /api/ops/audit-verify-chain (ops.pb.js)
    "audit.verify-chain": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'audit.verify-chain'),

    // GET /api/ops/audit-export (ops.pb.js)
    "audit.export": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'audit.export'),

    // POST /api/ops/retention-prune (ops.pb.js)
    "retention.prune": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'retention.prune'),

    // GET /api/ops/incidents-untriaged (ops.pb.js)
    "incidents.untriaged": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'incidents.untriaged'),

    // GET /api/ops/incidents-context (ops.pb.js)
    "incidents.context": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'incidents.context'),

    // POST /api/ops/incidents-triage (ops.pb.js)
    "incidents.triage": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'incidents.triage'),

    // POST /api/ops/incidents-request-triage (ops.pb.js)
    "incidents.request-triage": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'incidents.request-triage'),

    // POST /api/ops/incidents-set-status (ops.pb.js)
    "incidents.set-status": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'incidents.set-status'),

    // POST /api/ops/incidents-assign (ops.pb.js)
    "incidents.assign": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'incidents.assign'),

    // POST /api/ops/incidents-add-note (ops.pb.js)
    "incidents.add-note": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'incidents.add-note'),

    // POST /api/ops/notifiers-create (ops.pb.js)
    "notifiers.create": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'notifiers.create'),

    // POST /api/ops/notifiers-update (ops.pb.js)
    "notifiers.update": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'notifiers.update'),

    // POST /api/ops/notifiers-delete (ops.pb.js)
    "notifiers.delete": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'notifiers.delete'),

    // POST /api/ops/notifiers-test (ops.pb.js)
    "notifiers.test": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'notifiers.test'),

    // GET /api/ops/sensors-install-info (ops.pb.js)
    "sensors.install-info": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'sensors.install-info'),

    // POST /api/ops/sensors-register (ops.pb.js)
    "sensors.register": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'sensors.register'),

    // POST /api/ops/sensors-revoke (ops.pb.js)
    "sensors.revoke": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'sensors.revoke'),

    // POST /api/ops/sensors-checkin (ops.pb.js)
    "sensors.checkin": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'sensors.checkin'),

    // POST /api/ops/sensors-live (ops.pb.js)
    "sensors.live": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'sensors.live'),

    // POST /api/ops/sensors-report (ops.pb.js)
    "sensors.report": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'sensors.report'),

    // POST /api/ops/baselines-accept-listeners (ops.pb.js)
    "baselines.accept-listeners": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'baselines.accept-listeners'),

    // GET /api/ops/remediations-suggest (ops.pb.js)
    "remediations.suggest": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'remediations.suggest'),

    // GET /api/ops/remediations-queue (ops.pb.js)
    "remediations.queue": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'remediations.queue'),

    // POST /api/ops/remediations-request-plan (ops.pb.js)
    "remediations.request-plan": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'remediations.request-plan'),

    // POST /api/ops/remediations-approve (ops.pb.js)
    "remediations.approve": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'remediations.approve'),

    // POST /api/ops/remediations-reject (ops.pb.js)
    "remediations.reject": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'remediations.reject'),

    // POST /api/ops/remediations-mark-manual (ops.pb.js)
    "remediations.mark-manual": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'remediations.mark-manual'),

    // POST /api/ops/remediations-cancel (ops.pb.js)
    "remediations.cancel": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'remediations.cancel'),

    // GET /api/ops/activity-stats (ops.pb.js)
    "activity.stats": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'activity.stats'),

    // GET /api/ops/agent-presence (ops.pb.js)
    "agent.presence": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'agent.presence'),

    // POST /api/ops/fixes-monitor-report (ops.pb.js)
    "fixes.monitor-report": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'fixes.monitor-report'),

    // POST /api/ops/detections-verdict (ops.pb.js)
    "detections.verdict": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'detections.verdict'),

    // GET /api/ops/catalogue-list (ops.pb.js)
    "catalogue.list": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'catalogue.list'),

    // POST /api/ops/apps-set-intent (ops.pb.js)
    "apps.set-intent": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'apps.set-intent'),

    // POST /api/ops/sensors-create-join-token (ops.pb.js)
    "sensors.create-join-token": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'sensors.create-join-token'),

    // POST /api/ops/sensors-revoke-join-token (ops.pb.js)
    "sensors.revoke-join-token": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'sensors.revoke-join-token'),

    // POST /api/ops/accounts-set-access (ops.pb.js)
    "accounts.set-access": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'accounts.set-access'),

    // POST /api/ops/accounts-remove-access (ops.pb.js)
    "accounts.remove-access": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'accounts.remove-access'),

    // POST /api/ops/accounts-review (ops.pb.js)
    "accounts.review": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'accounts.review'),

    // GET /api/ops/accounts-reviews-due (ops.pb.js)
    "accounts.reviews-due": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'accounts.reviews-due'),

    // GET /api/ops/installs-templates (ops.pb.js)
    "installs.templates": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'installs.templates'),

    // POST /api/ops/installs-request (ops.pb.js)
    "installs.request": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'installs.request'),

    // POST /api/ops/backups-run-now (ops.pb.js)
    "backups.run-now": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'backups.run-now'),

    // POST /api/ops/backups-test-now (ops.pb.js)
    "backups.test-now": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'backups.test-now'),

    // POST /api/ops/backups-restore (ops.pb.js)
    "backups.restore": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'backups.restore'),

    // POST /api/ops/updates-request (ops.pb.js)
    "updates.request": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'updates.request'),

    // POST /api/ops/updates-rollback (ops.pb.js)
    "updates.rollback": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'updates.rollback'),

    // POST /api/ops/updates-set-policy (ops.pb.js)
    "updates.set-policy": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'updates.set-policy'),

    // POST /api/ops/updates-check-now (ops.pb.js)
    "updates.check-now": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'updates.check-now'),

    // POST /api/ops/os-request (ops.pb.js)
    "os.request": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'os.request'),

    // POST /api/ops/windows-save (ops.pb.js)
    "windows.save": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'windows.save'),

    // POST /api/ops/windows-delete (ops.pb.js)
    "windows.delete": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'windows.delete'),

    // POST /api/ops/changes-request (ops.pb.js)
    "changes.request": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'changes.request'),

    // POST /api/ops/changes-confirm (ops.pb.js)
    "changes.confirm": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'changes.confirm'),

    // GET /api/ops/changes-list (ops.pb.js)
    "changes.list": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'changes.list'),

    // POST /api/ops/machines-watch (ops.pb.js)
    "machines.watch": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'machines.watch'),

    // POST /api/ops/logs-request (ops.pb.js)
    "logs.request": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'logs.request'),

    // GET /api/ops/logs-result (ops.pb.js)
    "logs.result": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'logs.result'),

    // POST /api/ops/sensors-logs-reply (ops.pb.js)
    "sensors.logs-reply": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'sensors.logs-reply'),

    // GET /api/ops/home-overview (ops.pb.js)
    "home.overview": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'home.overview'),

    // POST /api/ops/help-ask (ops.pb.js)
    "help.ask": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'help.ask'),

    // GET /api/ops/help-pending (ops.pb.js)
    "help.pending": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'help.pending'),

    // POST /api/ops/help-withdraw (ops.pb.js)
    "help.withdraw": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'help.withdraw'),

    // POST /api/ops/help-answer (ops.pb.js)
    "help.answer": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'help.answer'),

    // POST /api/ops/changes-prepare-fix (ops.pb.js)
    "changes.prepare-fix": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'changes.prepare-fix'),

    // GET /api/ops/metrics-series (ops.pb.js)
    "metrics.series": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'metrics.series'),

    // POST /api/ops/apps-update (ops.pb.js)
    "apps.update": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'apps.update'),

    // POST /api/ops/apps-evaluate-now (ops.pb.js)
    "apps.evaluate-now": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'apps.evaluate-now'),

    // POST /api/ops/backups-create-plan (ops.pb.js)
    "backups.create-plan": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'backups.create-plan'),

    // POST /api/ops/backups-new-link (ops.pb.js)
    "backups.new-link": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'backups.new-link'),

    // POST /api/ops/backups-delete-plan (ops.pb.js)
    "backups.delete-plan": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'backups.delete-plan'),

    // GET /api/ops/digest-preview (ops.pb.js)
    "digest.preview": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'digest.preview'),

    // POST /api/ops/digest-send-now (ops.pb.js)
    "digest.send-now": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'digest.send-now'),

    // POST /api/ops/files-stage-upload (ops.pb.js)
    "files.stage-upload": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'files.stage-upload'),

    // POST /api/ops/sensors-transfer-put (ops.pb.js)
    "sensors.transfer-put": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'sensors.transfer-put'),

    // POST /api/ops/changes-undo (ops.pb.js)
    "changes.undo": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'changes.undo'),

    // POST /api/ops/server-read (ops.pb.js)
    "server.read": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'server.read'),

    // GET /api/ops/server-read-result (ops.pb.js)
    "server.read-result": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'server.read-result'),

    // POST /api/ops/sensors-read-reply (ops.pb.js)
    "sensors.read-reply": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'sensors.read-reply'),

    // POST /api/ops/files-save (ops.pb.js)
    "files.save": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'files.save'),

    // POST /api/ops/files-new-folder (ops.pb.js)
    "files.new-folder": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'files.new-folder'),

    // POST /api/ops/files-rename (ops.pb.js)
    "files.rename": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'files.rename'),

    // POST /api/ops/files-delete (ops.pb.js)
    "files.delete": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'files.delete'),

    // POST /api/ops/files-upload (ops.pb.js)
    "files.upload": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'files.upload'),

    // POST /api/ops/apps-settings-save (ops.pb.js)
    "apps.settings-save": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'apps.settings-save'),

    // POST /api/ops/apps-compose-save (ops.pb.js)
    "apps.compose-save": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'apps.compose-save'),

    // POST /api/ops/apps-remove (ops.pb.js)
    "apps.remove": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'apps.remove'),

    // POST /api/ops/installs-request-custom (ops.pb.js)
    "installs.request-custom": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'installs.request-custom'),

    // POST /api/ops/disk-cleanup (ops.pb.js)
    "disk.cleanup": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'disk.cleanup'),

    // POST /api/ops/processes-stop (ops.pb.js)
    "processes.stop": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'processes.stop'),

    // POST /api/ops/firewall-change (ops.pb.js)
    "firewall.change": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'firewall.change'),

    // POST /api/ops/keys-add (ops.pb.js)
    "keys.add": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'keys.add'),

    // POST /api/ops/keys-remove (ops.pb.js)
    "keys.remove": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'keys.remove'),

    // POST /api/ops/schedules-set (ops.pb.js)
    "schedules.set": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'schedules.set'),

    // POST /api/ops/schedules-create (ops.pb.js)
    "schedules.create": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'schedules.create'),

    // POST /api/ops/schedules-delete (ops.pb.js)
    "schedules.delete": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'schedules.delete'),

    // POST /api/ops/remote-tailscale-install (ops.pb.js)
    "remote.tailscale-install": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'remote.tailscale-install'),

    // POST /api/ops/commands-prepare (ops.pb.js)
    "commands.prepare": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'commands.prepare'),

    // POST /api/ops/terminal-open (ops.pb.js)
    "terminal.open": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'terminal.open'),

    // POST /api/netsentry/terminal/input (ops.pb.js)
    "terminal.input": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'terminal.input'),

    // POST /api/ops/terminal-resize (ops.pb.js)
    "terminal.resize": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'terminal.resize'),

    // POST /api/ops/terminal-close (ops.pb.js)
    "terminal.close": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'terminal.close'),

    // GET /api/ops/terminal-sessions (ops.pb.js)
    "terminal.sessions": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'terminal.sessions'),

    // GET /api/ops/terminal-transcript (ops.pb.js)
    "terminal.transcript": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'terminal.transcript'),

    // POST /api/netsentry/terminal/exchange (ops.pb.js)
    "sensors.terminal-exchange": (e) => require(`${__hooks}/lib/ops.js`).handle(e, 'sensors.terminal-exchange'),
  },
};
