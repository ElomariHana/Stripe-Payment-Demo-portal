'use client';
import { useState } from 'react';
import { User, Lock, Bell, Globe, Palette, Key, ChevronRight, Camera } from 'lucide-react';
import { currentUser } from '@/lib/data';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Avatar } from '@/components/ui/Avatar';

type Tab = 'profile' | 'security' | 'notifications' | 'appearance' | 'api';

const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: 'profile',       label: 'Profile',       icon: <User    className="w-4 h-4" /> },
  { id: 'security',      label: 'Security',      icon: <Lock    className="w-4 h-4" /> },
  { id: 'notifications', label: 'Notifications', icon: <Bell    className="w-4 h-4" /> },
  { id: 'appearance',    label: 'Appearance',    icon: <Palette className="w-4 h-4" /> },
  { id: 'api',           label: 'API Keys',      icon: <Key     className="w-4 h-4" /> },
];

function Toggle({ defaultChecked = false }: { defaultChecked?: boolean }) {
  const [on, setOn] = useState(defaultChecked);
  return (
    <button
      onClick={() => setOn(!on)}
      className={`relative w-10 h-6 rounded-full transition-colors duration-200 ${on ? 'bg-brand-600' : 'bg-white/10'}`}
    >
      <span
        className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 ${on ? 'translate-x-5' : 'translate-x-1'}`}
      />
    </button>
  );
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<Tab>('profile');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSaving(false);
  };

  return (
    <div className="animate-fade-in max-w-5xl">
      <div className="flex gap-5">
        {/* Sidebar tabs */}
        <div className="w-52 shrink-0">
          <nav className="card p-2 space-y-0.5">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  activeTab === t.id
                    ? 'bg-brand-600/15 text-white border border-brand-500/20'
                    : 'text-white/50 hover:text-white hover:bg-white/5'
                }`}
              >
                <span className={activeTab === t.id ? 'text-brand-400' : 'text-white/30'}>{t.icon}</span>
                {t.label}
                {activeTab === t.id && <ChevronRight className="ml-auto w-3.5 h-3.5 text-brand-400" />}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1 space-y-5">
          {activeTab === 'profile' && (
            <div className="card p-6 space-y-6">
              <h2 className="section-title">Profile Information</h2>

              {/* Avatar */}
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Avatar name={currentUser.name} size="lg" />
                  <button className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-brand-600 flex items-center justify-center border-2 border-[#111827]">
                    <Camera className="w-3 h-3 text-white" />
                  </button>
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{currentUser.name}</p>
                  <p className="text-xs text-white/40">{currentUser.plan} Plan · Member since Jan 2024</p>
                  <button className="text-xs text-brand-400 hover:text-brand-300 mt-1 transition-colors">
                    Change avatar
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input label="Full Name"    defaultValue={currentUser.name}  placeholder="Your name"  />
                <Input label="Email"        defaultValue={currentUser.email} placeholder="Your email" type="email" />
                <Input label="Company"      defaultValue="PayFlow Inc."      placeholder="Company" />
                <Input label="Website"      defaultValue="payflow.dev"       placeholder="yoursite.com" icon={<Globe className="w-4 h-4" />} />
                <div className="sm:col-span-2">
                  <label className="label block">Bio</label>
                  <textarea
                    className="input resize-none h-24"
                    defaultValue="Building the future of payments."
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <Button loading={saving} onClick={handleSave}>Save Changes</Button>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-4">
              <div className="card p-6 space-y-4">
                <h2 className="section-title">Change Password</h2>
                <Input label="Current Password"  type="password" placeholder="••••••••" />
                <Input label="New Password"       type="password" placeholder="••••••••" />
                <Input label="Confirm Password"   type="password" placeholder="••••••••" />
                <Button loading={saving} onClick={handleSave}>Update Password</Button>
              </div>

              <div className="card p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-white">Two-Factor Authentication</h3>
                    <p className="text-xs text-white/40 mt-1">Add an extra layer of security to your account</p>
                  </div>
                  <Toggle defaultChecked />
                </div>
              </div>

              <div className="card p-6">
                <h3 className="text-sm font-semibold text-white mb-4">Active Sessions</h3>
                {[
                  { device: 'Chrome on MacOS', ip: '192.168.1.42', time: 'Current session',   active: true  },
                  { device: 'Safari on iPhone', ip: '192.168.1.43', time: '2 hours ago',        active: false },
                  { device: 'Firefox on Ubuntu', ip: '10.0.0.5',    time: '3 days ago',          active: false },
                ].map((s) => (
                  <div key={s.device} className="flex items-center gap-3 py-3 border-b border-white/[0.04] last:border-0">
                    <div className={`w-2 h-2 rounded-full ${s.active ? 'bg-emerald-400 animate-pulse' : 'bg-white/20'}`} />
                    <div className="flex-1">
                      <p className="text-sm text-white">{s.device}</p>
                      <p className="text-xs text-white/30 font-num">{s.ip} · {s.time}</p>
                    </div>
                    {!s.active && (
                      <button className="text-xs text-red-400 hover:text-red-300 transition-colors">Revoke</button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="card p-6 space-y-1">
              <h2 className="section-title mb-5">Notification Preferences</h2>
              {[
                { label: 'Payment received',      desc: 'When a payment is successfully processed',   on: true  },
                { label: 'Payment failed',         desc: 'When a payment attempt fails',               on: true  },
                { label: 'New subscription',       desc: 'When a customer starts a new subscription',  on: true  },
                { label: 'Subscription cancelled', desc: 'When a customer cancels their plan',         on: true  },
                { label: 'Weekly revenue digest',  desc: 'Weekly summary of your revenue',             on: false },
                { label: 'Security alerts',        desc: 'Login from a new device or location',        on: true  },
                { label: 'Product updates',        desc: 'New features and product announcements',     on: false },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between py-3.5 border-b border-white/[0.04] last:border-0">
                  <div>
                    <p className="text-sm font-medium text-white">{item.label}</p>
                    <p className="text-xs text-white/35 mt-0.5">{item.desc}</p>
                  </div>
                  <Toggle defaultChecked={item.on} />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'appearance' && (
            <div className="card p-6 space-y-5">
              <h2 className="section-title">Appearance</h2>
              <div>
                <p className="label">Theme</p>
                <div className="flex gap-3 mt-2">
                  {['Dark', 'Light', 'System'].map((t) => (
                    <button
                      key={t}
                      className={`flex-1 py-3 rounded-xl border text-sm font-medium transition-all ${
                        t === 'Dark'
                          ? 'border-brand-500/40 bg-brand-500/10 text-brand-400'
                          : 'border-white/10 text-white/40 hover:border-white/20'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="label">Accent Color</p>
                <div className="flex gap-2 mt-2">
                  {['#6272f0', '#22d3a5', '#a78bfa', '#f59e0b', '#f43f5e'].map((color) => (
                    <button
                      key={color}
                      className="w-8 h-8 rounded-full border-2 border-transparent hover:border-white/30 transition-all"
                      style={{ background: color }}
                    />
                  ))}
                </div>
              </div>

              <div>
                <p className="label">Date Format</p>
                <div className="mt-2 flex gap-3">
                  {['MM/DD/YYYY', 'DD/MM/YYYY', 'YYYY-MM-DD'].map((fmt) => (
                    <button
                      key={fmt}
                      className={`px-3 py-2 rounded-xl border text-xs font-mono transition-all ${
                        fmt === 'MM/DD/YYYY'
                          ? 'border-brand-500/40 bg-brand-500/10 text-brand-400'
                          : 'border-white/10 text-white/40 hover:border-white/20'
                      }`}
                    >
                      {fmt}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'api' && (
            <div className="card p-6 space-y-5">
              <h2 className="section-title">API Keys</h2>
              <p className="text-sm text-white/40">Use these keys to authenticate API requests. Keep them secret!</p>

              {[
                { name: 'Production Key', key: 'pk_live_••••••••••••••••••••••4a2f', created: 'Jan 15, 2024', type: 'live' },
                { name: 'Test Key',       key: 'pk_test_••••••••••••••••••••••8b3c', created: 'Jan 15, 2024', type: 'test' },
              ].map((k) => (
                <div key={k.name} className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-semibold text-white">{k.name}</p>
                    <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                      k.type === 'live' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                    }`}>
                      {k.type}
                    </span>
                  </div>
                  <code className="block font-mono text-xs text-white/50 bg-black/20 px-3 py-2 rounded-lg mb-3">
                    {k.key}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-white/25">Created {k.created}</p>
                    <div className="flex gap-2">
                      <Button variant="secondary" size="sm">Copy</Button>
                      <Button variant="danger"    size="sm">Revoke</Button>
                    </div>
                  </div>
                </div>
              ))}

              <Button variant="secondary" icon={<Key className="w-4 h-4" />}>
                Generate New Key
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
