import { createClient } from '@/lib/supabase/server'
import { ProfileForm } from './profile-form'

export default async function ProfilePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const { data: profile } = await supabase.from('profiles').select('*').eq('id', user!.id).single()

  return (
    <div className="max-w-lg mx-auto space-y-6">
      <div className="bg-white dark:bg-brand-black-soft rounded-xl border border-gray-100 dark:border-white/5 p-8">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-16 h-16 rounded-full bg-brand-yellow flex items-center justify-center text-brand-black font-black text-2xl">
            {(profile?.full_name ?? user?.email ?? 'A').charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">{profile?.full_name ?? 'Admin'}</h2>
            <p className="text-sm text-gray-500">{user?.email}</p>
          </div>
        </div>
        <ProfileForm fullName={profile?.full_name ?? ''} email={user?.email ?? ''} />
      </div>
    </div>
  )
}
