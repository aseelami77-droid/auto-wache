import { getSettings } from '@/actions/settings'
import { SettingsForm } from './settings-form'

export default async function SettingsPage() {
  const settings = await getSettings()

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white dark:bg-brand-black-soft rounded-xl border border-gray-100 dark:border-white/5 p-8">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Business Settings</h2>
        <SettingsForm defaultValues={settings} />
      </div>
    </div>
  )
}
