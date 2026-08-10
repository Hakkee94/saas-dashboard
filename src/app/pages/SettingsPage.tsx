import { useState } from "react";
import { AlertTriangle, Camera, ShieldCheck } from "lucide-react";
import { Panel } from "../components/dashboard/Panel";
import { currentUser, notificationPreferences, profileFields } from "../data/flowtrack";

function Toggle({ defaultValue }: { defaultValue: boolean }) {
  const [enabled, setEnabled] = useState(defaultValue);

  return (
    <button
      className={`relative inline-flex h-7 w-12 items-center rounded-full transition ${
        enabled ? "bg-violet-600" : "bg-slate-300"
      }`}
      onClick={() => setEnabled((value) => !value)}
      aria-pressed={enabled}
    >
      <span
        className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition ${
          enabled ? "translate-x-6" : "translate-x-1"
        }`}
      />
    </button>
  );
}

export function SettingsPage() {
  return (
    <div className="ft-page space-y-8">
      <section>
        <p className="ft-eyebrow">Preferences</p>
        <h2 className="mt-3 max-w-2xl break-words text-3xl font-semibold leading-[1.22] tracking-tight text-slate-950 [overflow-wrap:anywhere] sm:text-4xl">
          Personalize your workspace.
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
          Keep profile details current, control notifications, and manage account safety from one clean settings surface.
        </p>
      </section>

      <div className="grid gap-5 xl:grid-cols-[1.25fr_0.75fr]">
        <Panel
          header={
            <div>
              <h3 className="ft-section-title">Profile</h3>
              <p className="ft-section-copy mt-1">Visible across shared workspaces and reports.</p>
            </div>
          }
        >
          <div className="flex flex-col gap-5 rounded-[24px] border border-slate-200/80 bg-slate-50/70 p-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex min-w-0 items-start gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-[22px] bg-gradient-to-br from-violet-500 to-indigo-500 text-lg font-semibold text-white shadow-[0_16px_32px_rgba(99,102,241,0.22)]">
                {currentUser.initials}
              </div>
              <div className="min-w-0">
                <p className="break-words text-lg font-semibold leading-[1.3] text-slate-950 [overflow-wrap:anywhere]">
                  {currentUser.name}
                </p>
                <p className="mt-2 break-words text-sm leading-6 text-slate-500 [overflow-wrap:anywhere]">
                  {currentUser.email}
                </p>
                <p className="mt-1 text-sm leading-6 text-slate-400">
                  {currentUser.role} · {currentUser.plan}
                </p>
              </div>
            </div>
            <button className="ft-secondary-button gap-2 self-start">
              <Camera className="h-4 w-4" />
              Change photo
            </button>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {profileFields.map((field) => (
              <label key={field.label} className="block">
                <span className="mb-2 block text-sm font-medium text-slate-600">{field.label}</span>
                <input className="ft-input w-full" defaultValue={field.value} />
              </label>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button className="ft-primary-button">Save Changes</button>
            <button className="ft-secondary-button">Cancel</button>
          </div>
        </Panel>

        <div className="space-y-5">
          <Panel
            header={
              <div>
                <h3 className="ft-section-title">Security</h3>
                <p className="ft-section-copy mt-1">Basic protection and account controls.</p>
              </div>
            }
          >
            <div className="rounded-[24px] border border-emerald-200/70 bg-emerald-50/70 p-5">
              <div className="flex items-start gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-emerald-600 shadow-sm">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold leading-6 text-slate-900">Two-step verification recommended</p>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Add an authenticator app to protect your projects and teammate invites.
                  </p>
                  <button className="mt-4 text-sm font-semibold text-emerald-700 transition hover:text-emerald-800">
                    Enable security settings
                  </button>
                </div>
              </div>
            </div>
          </Panel>

          <Panel
            header={
              <div>
                <h3 className="ft-section-title">Notifications</h3>
                <p className="ft-section-copy mt-1">Choose what deserves your attention.</p>
              </div>
            }
          >
            <div className="space-y-4">
              {notificationPreferences.map((preference, index) => (
                <div key={preference.id}>
                  <div className="flex items-start justify-between gap-4 py-1">
                    <div className="min-w-0 flex-1">
                      <p className="break-words text-sm font-semibold leading-6 text-slate-900 [overflow-wrap:anywhere]">
                        {preference.label}
                      </p>
                      <p className="mt-2 break-words text-sm leading-6 text-slate-500 [overflow-wrap:anywhere]">
                        {preference.description}
                      </p>
                    </div>
                    <Toggle defaultValue={preference.enabled} />
                  </div>
                  {index < notificationPreferences.length - 1 ? (
                    <div className="mt-4 border-b border-slate-200/80" />
                  ) : null}
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </div>

      <Panel className="border-rose-200/80 bg-rose-50/60">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex min-w-0 items-start gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-rose-600 shadow-sm">
              <AlertTriangle className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h3 className="text-lg font-semibold leading-[1.3] text-slate-950">Danger zone</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Deleting your account removes your workspaces, analytics history, and team access permanently.
              </p>
            </div>
          </div>
          <button className="inline-flex items-center justify-center rounded-2xl border border-rose-200 bg-white px-4 py-2.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-100">
            Delete Account
          </button>
        </div>
      </Panel>
    </div>
  );
}