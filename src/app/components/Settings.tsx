import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Switch } from "./ui/switch";
import { User, Lock, Bell, CreditCard, Shield, Globe } from "lucide-react";

export function Settings() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl mb-1 dark:text-white">Settings</h1>
        <p className="text-slate-600 dark:text-slate-400">Manage your account preferences and security settings.</p>
      </div>

      {/* Profile Settings */}
      <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
        <div className="flex items-center gap-3 mb-6">
          <User className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          <h2 className="text-xl dark:text-white">Profile Information</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="firstName">First Name</Label>
            <Input id="firstName" defaultValue="John" />
          </div>
          <div>
            <Label htmlFor="lastName">Last Name</Label>
            <Input id="lastName" defaultValue="Doe" />
          </div>
          <div>
            <Label htmlFor="email">Email Address</Label>
            <Input id="email" type="email" defaultValue="john.doe@email.com" />
          </div>
          <div>
            <Label htmlFor="phone">Phone Number</Label>
            <Input id="phone" type="tel" defaultValue="+1 (555) 123-4567" />
          </div>
        </div>

        <Button className="mt-4">Save Changes</Button>
      </Card>

      {/* Security Settings */}
      <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
        <div className="flex items-center gap-3 mb-6">
          <Lock className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          <h2 className="text-xl dark:text-white">Security</h2>
        </div>

        <div className="space-y-4">
          <div>
            <Label htmlFor="currentPassword">Current Password</Label>
            <Input id="currentPassword" type="password" placeholder="••••••••" />
          </div>
          <div>
            <Label htmlFor="newPassword">New Password</Label>
            <Input id="newPassword" type="password" placeholder="••••••••" />
          </div>
          <div>
            <Label htmlFor="confirmPassword">Confirm New Password</Label>
            <Input id="confirmPassword" type="password" placeholder="••••••••" />
          </div>
        </div>

        <Button className="mt-4">Update Password</Button>
      </Card>

      {/* Notification Settings */}
      <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
        <div className="flex items-center gap-3 mb-6">
          <Bell className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          <h2 className="text-xl dark:text-white">Notifications</h2>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="dark:text-white">Email Notifications</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">Receive email updates about your account</p>
            </div>
            <Switch defaultChecked />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="dark:text-white">Transaction Alerts</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">Get notified for every transaction</p>
            </div>
            <Switch defaultChecked />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="dark:text-white">Marketing Emails</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">Receive promotional offers and news</p>
            </div>
            <Switch />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="dark:text-white">Security Alerts</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">Important security notifications</p>
            </div>
            <Switch defaultChecked />
          </div>
        </div>
      </Card>

      {/* Payment Methods */}
      <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
        <div className="flex items-center gap-3 mb-6">
          <CreditCard className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          <h2 className="text-xl dark:text-white">Payment Methods</h2>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between p-4 border border-slate-200 dark:border-slate-700 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-12 h-8 bg-slate-900 dark:bg-slate-700 rounded flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="dark:text-white">Visa ending in 4532</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">Expires 12/27</p>
              </div>
            </div>
            <Button variant="outline" size="sm">Remove</Button>
          </div>

          <div className="flex items-center justify-between p-4 border border-slate-200 dark:border-slate-700 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-12 h-8 bg-blue-600 rounded flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="dark:text-white">Mastercard ending in 7821</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">Expires 08/28</p>
              </div>
            </div>
            <Button variant="outline" size="sm">Remove</Button>
          </div>
        </div>

        <Button variant="outline" className="mt-4">Add Payment Method</Button>
      </Card>

      {/* Privacy & Security */}
      <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
        <div className="flex items-center gap-3 mb-6">
          <Shield className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          <h2 className="text-xl dark:text-white">Privacy & Security</h2>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="dark:text-white">Two-Factor Authentication</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">Add an extra layer of security</p>
            </div>
            <Switch defaultChecked />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="dark:text-white">Biometric Login</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">Use fingerprint or face recognition</p>
            </div>
            <Switch defaultChecked />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="dark:text-white">Session Timeout</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">Auto logout after 15 minutes of inactivity</p>
            </div>
            <Switch defaultChecked />
          </div>
        </div>
      </Card>

      {/* Preferences */}
      <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
        <div className="flex items-center gap-3 mb-6">
          <Globe className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          <h2 className="text-xl dark:text-white">Preferences</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="language">Language</Label>
            <Input id="language" defaultValue="English (US)" />
          </div>
          <div>
            <Label htmlFor="timezone">Timezone</Label>
            <Input id="timezone" defaultValue="Pacific Time (PT)" />
          </div>
          <div>
            <Label htmlFor="currency">Currency</Label>
            <Input id="currency" defaultValue="USD ($)" />
          </div>
          <div>
            <Label htmlFor="dateFormat">Date Format</Label>
            <Input id="dateFormat" defaultValue="MM/DD/YYYY" />
          </div>
        </div>

        <Button className="mt-4">Save Preferences</Button>
      </Card>
    </div>
  );
}