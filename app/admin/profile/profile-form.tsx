'use client'

import * as React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Loader2, Save } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { updateProfile, updatePassword } from '@/actions/auth'
import { useToast } from '@/hooks/use-toast'

const profileSchema = z.object({ full_name: z.string().min(2) })
const passwordSchema = z.object({
  current_password: z.string().min(6),
  new_password: z.string().min(6),
  confirm_password: z.string().min(6),
}).refine(d => d.new_password === d.confirm_password, {
  message: 'Passwords do not match',
  path: ['confirm_password'],
})

type ProfileData = z.infer<typeof profileSchema>
type PasswordData = z.infer<typeof passwordSchema>

export function ProfileForm({ fullName, email }: { fullName: string; email: string }) {
  const { toast } = useToast()

  const { register: rp, handleSubmit: hp, formState: { isSubmitting: ps } } = useForm<ProfileData>({
    resolver: zodResolver(profileSchema),
    defaultValues: { full_name: fullName },
  })

  const { register: rpw, handleSubmit: hpw, reset: rpwReset, formState: { errors: epw, isSubmitting: pws } } = useForm<PasswordData>({
    resolver: zodResolver(passwordSchema),
  })

  const onProfileSubmit = async (data: ProfileData) => {
    const result = await updateProfile(data.full_name)
    if (result?.error) toast({ title: 'Error', description: result.error, variant: 'destructive' })
    else toast({ title: 'Profile updated', variant: 'success' })
  }

  const onPasswordSubmit = async (data: PasswordData) => {
    const result = await updatePassword(data.current_password, data.new_password)
    if (result?.error) toast({ title: 'Error', description: result.error, variant: 'destructive' })
    else { toast({ title: 'Password updated', variant: 'success' }); rpwReset() }
  }

  return (
    <div className="space-y-8">
      {/* Profile */}
      <form onSubmit={hp(onProfileSubmit)} className="space-y-4">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Profile</h3>
        <div>
          <label className="block text-sm font-semibold mb-1.5">Email</label>
          <Input value={email} disabled className="opacity-60" />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1.5">Full Name</label>
          <Input {...rp('full_name')} />
        </div>
        <Button type="submit" disabled={ps} size="sm">
          {ps ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          Save Profile
        </Button>
      </form>

      <div className="border-t border-gray-100 dark:border-white/10" />

      {/* Password */}
      <form onSubmit={hpw(onPasswordSubmit)} className="space-y-4">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Change Password</h3>
        <div>
          <label className="block text-sm font-semibold mb-1.5">Current Password</label>
          <Input type="password" {...rpw('current_password')} />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1.5">New Password</label>
          <Input type="password" {...rpw('new_password')} />
          {epw.new_password && <p className="text-destructive text-xs mt-1">{epw.new_password.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1.5">Confirm New Password</label>
          <Input type="password" {...rpw('confirm_password')} />
          {epw.confirm_password && <p className="text-destructive text-xs mt-1">{epw.confirm_password.message}</p>}
        </div>
        <Button type="submit" disabled={pws} size="sm" variant="secondary">
          {pws ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
          Update Password
        </Button>
      </form>
    </div>
  )
}
