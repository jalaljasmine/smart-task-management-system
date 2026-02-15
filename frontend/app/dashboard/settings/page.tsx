import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your account preferences
        </p>
      </div>

      <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-foreground">Profile</h2>
        <p className="mb-5 text-sm text-muted-foreground">
          Update your personal information
        </p>

        <div className="grid max-w-lg grid-cols-1 gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="settings-name">Full name</Label>
            <Input id="settings-name" defaultValue="John Doe" />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="settings-email">Email address</Label>
            <Input id="settings-email" defaultValue="john@taskflow.com" />
          </div>
        </div>

        <Separator className="my-6" />

        <h2 className="text-lg font-semibold text-foreground">Password</h2>
        <p className="mb-5 text-sm text-muted-foreground">
          Change your account password
        </p>

        <div className="grid max-w-lg grid-cols-1 gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="current-pw">Current password</Label>
            <Input id="current-pw" type="password" />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="new-pw">New password</Label>
            <Input id="new-pw" type="password" />
          </div>
        </div>

        <div className="mt-6">
          <Button>Save Changes</Button>
        </div>
      </div>
    </div>
  )
}
