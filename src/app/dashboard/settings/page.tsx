'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuthStore } from '@/store/authStore';
import { LANGUAGES } from '@/lib/constants';
import { useLanguageStore } from '@/store/languageStore';
import { useUIStore } from '@/store/uiStore';
import { Save, User, Bell, Shield, Globe, Loader2, Camera, Check, Moon, Sun, Key, Lock, Trash2 } from 'lucide-react';
import api from '@/lib/api';
import { useToast } from '@/components/ui/Toast';

// ── Helper Subcomponents ─────────────────────────────────────
const ToggleSwitch = ({ enabled, onToggle, isDark = false }: { enabled: boolean; onToggle: () => void; isDark?: boolean }) => (
  <button
    type="button"
    onClick={onToggle}
    className={`relative w-12 h-6 rounded-full transition-colors duration-200 ${enabled ? 'bg-green-500' : isDark ? 'bg-gray-600' : 'bg-gray-200'}`}
  >
    <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all duration-200 shadow-sm ${enabled ? 'right-1' : 'left-1'}`} />
  </button>
);

// ── Component Definition ─────────────────────────────────────
export default function SettingsPage() {
  const { user, updateUser } = useAuthStore();
  const { t, locale, setLanguage } = useLanguageStore();
  const { theme, toggleTheme } = useUIStore();
  const isDark = theme === 'dark';
  const [activeTab, setActiveTab] = useState('profile');
  const toast = useToast();

  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Notification toggles
  const [notifWeather, setNotifWeather] = useState(true);
  const [notifPrices, setNotifPrices] = useState(true);
  const [notifCommunity, setNotifCommunity] = useState(false);
  const [notifSchemes, setNotifSchemes] = useState(true);

  const handleProfileSave = async () => {
    if (!name.trim() || !phone.trim()) {
      toast.error('Name and phone are required');
      return;
    }

    try {
      setLoading(true);
      let payload;
      let headers = {};

      if (avatarFile) {
        payload = new FormData();
        payload.append('name', name);
        payload.append('phone', phone);
        payload.append('image', avatarFile);
        headers = { 'Content-Type': 'multipart/form-data' };
      } else {
        payload = { name, phone };
      }

      const res = await api.put('/auth/profile', payload, { headers });

      if (res.data?.data) {
        updateUser(res.data.data);
      }

      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 2500);
      toast.success(t('settings.saveSuccess', 'Profile updated successfully'));
      setIsEditing(false);
    } catch (error: unknown) {
      console.error('Profile update error:', error);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      toast.error((error as any).response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { id: 'profile',       label: 'Profile',       icon: User,   color: 'text-blue-500',   bg: 'bg-blue-50' },
    { id: 'preferences',   label: 'Preferences',   icon: Globe,  color: 'text-green-500',  bg: 'bg-green-50' },
    { id: 'notifications', label: 'Notifications', icon: Bell,   color: 'text-amber-500',  bg: 'bg-amber-50' },
    { id: 'privacy',       label: 'Privacy',        icon: Shield, color: 'text-purple-500', bg: 'bg-purple-50' },
  ];

  const notifSettings = [
    { label: '🌤️ Weather Alerts', desc: 'Rain warnings, storm alerts for your region', enabled: notifWeather, toggle: () => setNotifWeather(v => !v) },
    { label: '📈 Mandi Price Alerts', desc: 'Notify when your crops hit target prices', enabled: notifPrices, toggle: () => setNotifPrices(v => !v) },
    { label: '💬 Community Replies', desc: 'When someone replies to your posts', enabled: notifCommunity, toggle: () => setNotifCommunity(v => !v) },
    { label: '📜 Government Schemes', desc: 'New PM-Kisan, subsidy announcements', enabled: notifSchemes, toggle: () => setNotifSchemes(v => !v) },
  ];

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-1">⚙️ Settings</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Manage your account, preferences, and security.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Sidebar Tabs */}
        <div className="w-full md:w-56 flex-shrink-0">
          <nav className="space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-semibold text-left ${
                    isActive
                      ? (isDark ? 'bg-[rgba(34,197,94,0.15)] text-green-400' : 'bg-green-50 text-green-800')
                      : (isDark ? 'text-gray-400 hover:bg-gray-800 hover:text-white' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900')
                  }`}
                  style={isActive ? {
                    border: isDark ? '1px solid rgba(34,197,94,0.2)' : '1px solid rgba(34,197,94,0.15)',
                  } : { border: '1px solid transparent' }}
                >
                  <span className={`p-1.5 rounded-lg ${isActive ? (isDark ? 'bg-[rgba(34,197,94,0.2)]' : 'bg-green-100') : (isDark ? 'bg-gray-800' : 'bg-gray-100')}`}>
                    <Icon size={15} className={isActive ? (isDark ? 'text-green-400' : 'text-green-700') : 'text-gray-500'} />
                  </span>
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* User card in sidebar */}
          <div className={`mt-6 rounded-xl p-4 text-center ${isDark ? 'bg-[rgba(34,197,94,0.08)] border border-[rgba(34,197,94,0.15)]' : 'bg-green-50 border border-green-100'}`}>
            <div className="w-14 h-14 rounded-full mx-auto mb-2 overflow-hidden border-2 border-green-400">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                src={avatarPreview || (user as any)?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=22c55e&color=fff`}
                alt="Avatar"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>{name || 'Farmer'}</p>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{user?.role || 'Farmer'}</p>
            <div className="mt-2 inline-flex items-center gap-1 px-2 py-1 rounded-full bg-green-500/10 text-green-600 text-xs font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" /> Verified
            </div>
          </div>
        </div>

        {/* Content Panel */}
        <div className="flex-1 min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className="glass-card p-6 space-y-6"
            >

              {/* ── Profile Tab ───────────────────────────────────── */}
              {activeTab === 'profile' && (
                <>
                  <div className="flex items-center justify-between border-b pb-4" style={{ borderColor: 'var(--bg-border)' }}>
                    <h2 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Profile Information</h2>
                    {!isEditing ? (
                      <button
                        onClick={() => setIsEditing(true)}
                        className="px-4 py-2 rounded-xl text-sm font-bold transition-all"
                        style={{ background: isDark ? 'rgba(34,197,94,0.12)' : '#f0fdf4', color: isDark ? '#4ade80' : '#16a34a', border: '1px solid ' + (isDark ? 'rgba(34,197,94,0.2)' : '#bbf7d0') }}
                      >
                        ✏️ Edit Profile
                      </button>
                    ) : (
                      <div className="flex gap-2">
                        <button onClick={() => { setIsEditing(false); setName(user?.name || ''); setPhone(user?.phone || ''); }} disabled={loading} className="px-3 py-2 rounded-xl text-sm font-semibold" style={{ color: 'var(--text-secondary)', background: 'var(--bg-muted)' }}>
                          Cancel
                        </button>
                        <button onClick={handleProfileSave} disabled={loading} className="btn-primary px-4 py-2 text-sm flex items-center gap-2">
                          {loading ? <Loader2 size={15} className="animate-spin" /> : savedSuccess ? <Check size={15} /> : <Save size={15} />}
                          {savedSuccess ? 'Saved!' : 'Save Changes'}
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Avatar section */}
                  <div className="flex items-center gap-5">
                    <div className="relative flex-shrink-0">
                      <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-green-400 shadow-md">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          // eslint-disable-next-line @typescript-eslint/no-explicit-any
                          src={avatarPreview || (user as any)?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=22c55e&color=fff&size=128`}
                          alt="Profile"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      {isEditing && (
                        <label className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center cursor-pointer shadow-md" style={{ background: 'var(--color-primary)' }}>
                          <Camera size={13} className="text-white" />
                          <input
                            type="file"
                            className="hidden"
                            accept="image/*"
                            onChange={(e) => {
                              if (e.target.files?.[0]) {
                                setAvatarFile(e.target.files[0]);
                                setAvatarPreview(URL.createObjectURL(e.target.files[0]));
                              }
                            }}
                          />
                        </label>
                      )}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg" style={{ color: 'var(--text-primary)' }}>{name || 'Farmer'}</h3>
                      <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{user?.role || 'Farmer'} • {user?.phone || phone}</p>
                      {isEditing && <p className="text-xs mt-1 text-green-600">Click the camera icon to change your photo</p>}
                    </div>
                  </div>

                  {/* Form fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { label: '👤 Full Name', value: name, onChange: setName, type: 'text', editable: true },
                      { label: '📱 Phone Number', value: phone, onChange: setPhone, type: 'tel', editable: true },
                      { label: '🏷️ Role', value: user?.role || 'Farmer', onChange: () => {}, type: 'text', editable: false },
                      { label: '📍 Location', value: user?.location ? `${user.location.district || ''}, ${user.location.state || ''}`.replace(/^, |^,$/, '') : 'Not set', onChange: () => {}, type: 'text', editable: false },
                    ].map((field) => (
                      <div key={field.label} className="space-y-1.5">
                        <label className="text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>{field.label}</label>
                        <input
                          type={field.type}
                          value={field.value}
                          onChange={(e) => field.onChange(e.target.value)}
                          disabled={!isEditing || !field.editable}
                          className={`input-field w-full transition-all ${(!isEditing || !field.editable) ? 'opacity-60 cursor-not-allowed' : ''}`}
                        />
                      </div>
                    ))}
                  </div>

                  {/* Farm info card */}
                  <div className="rounded-xl p-4" style={{ background: 'var(--bg-muted)', border: '1px solid var(--bg-border)' }}>
                    <p className="text-xs font-bold uppercase tracking-wide mb-3" style={{ color: 'var(--text-muted)' }}>📊 Farm Statistics</p>
                    <div className="grid grid-cols-3 gap-4">
                      {[
                        { icon: '🌾', label: 'Crops Listed', val: '12' },
                        { icon: '💬', label: 'Posts', val: '5' },
                        { icon: '⭐', label: 'AI Queries', val: '48' },
                      ].map(stat => (
                        <div key={stat.label} className="text-center">
                          <div className="text-2xl mb-1">{stat.icon}</div>
                          <div className="font-extrabold text-lg" style={{ color: 'var(--text-primary)' }}>{stat.val}</div>
                          <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{stat.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* ── Preferences Tab ────────────────────────────────── */}
              {activeTab === 'preferences' && (
                <>
                  <h2 className="text-xl font-bold border-b pb-4" style={{ color: 'var(--text-primary)', borderColor: 'var(--bg-border)' }}>App Preferences</h2>

                  <div className="space-y-5">
                    {/* Language */}
                    <div>
                      <label className="text-xs font-bold uppercase tracking-wide block mb-2" style={{ color: 'var(--text-muted)' }}>🌐 Display Language</label>
                      <select
                        value={locale}
                        onChange={(e) => setLanguage(e.target.value)}
                        className="input-field w-full md:w-80"
                      >
                        {LANGUAGES.map((l) => (
                          <option key={l.code} value={l.code}>{l.flag} {l.englishName} ({l.name})</option>
                        ))}
                      </select>
                      <p className="text-xs mt-1.5" style={{ color: 'var(--text-muted)' }}>Changes the dashboard interface language across all pages.</p>
                    </div>

                    {/* Theme */}
                    <div className="rounded-xl p-4 flex items-center justify-between" style={{ background: 'var(--bg-muted)', border: '1px solid var(--bg-border)' }}>
                      <div className="flex items-center gap-3">
                        <span className={`p-2 rounded-lg ${isDark ? 'bg-gray-700 text-yellow-400' : 'bg-yellow-50 text-yellow-600'}`}>
                          {isDark ? <Moon size={18} /> : <Sun size={18} />}
                        </span>
                        <div>
                          <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>Dark Mode</p>
                          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Currently: {isDark ? 'Dark' : 'Light'} theme</p>
                        </div>
                      </div>
                      <ToggleSwitch enabled={isDark} onToggle={toggleTheme} />
                    </div>

                    {/* Region */}
                    <div>
                      <label className="text-xs font-bold uppercase tracking-wide block mb-2" style={{ color: 'var(--text-muted)' }}>📍 Your Region</label>
                      <input type="text" className="input-field w-full md:w-80" placeholder="e.g. Muzaffarnagar, UP" defaultValue={user?.location ? `${user.location.district || ''}, ${user.location.state || ''}` : ''} />
                      <p className="text-xs mt-1.5" style={{ color: 'var(--text-muted)' }}>Used for local mandi prices, weather forecasts, and advisories.</p>
                    </div>
                  </div>
                </>
              )}

              {/* ── Notifications Tab ─────────────────────────────── */}
              {activeTab === 'notifications' && (
                <>
                  <h2 className="text-xl font-bold border-b pb-4" style={{ color: 'var(--text-primary)', borderColor: 'var(--bg-border)' }}>Notification Preferences</h2>
                  <div className="space-y-3">
                    {notifSettings.map((setting) => (
                      <div key={setting.label} className="flex items-center justify-between p-4 rounded-xl" style={{ background: 'var(--bg-muted)', border: '1px solid var(--bg-border)' }}>
                        <div>
                          <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{setting.label}</p>
                          <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{setting.desc}</p>
                        </div>
                        <ToggleSwitch enabled={setting.enabled} onToggle={setting.toggle} />
                      </div>
                    ))}
                  </div>
                  <div className="rounded-xl p-4" style={{ background: 'rgba(34,197,94,0.05)', border: '1px solid rgba(34,197,94,0.1)' }}>
                    <p className={`text-xs font-medium ${isDark ? 'text-green-400' : 'text-green-700'}`}>📱 WhatsApp alerts are sent to your registered number {user?.phone ? `(+91 ${user.phone})` : ''}.</p>
                  </div>
                </>
              )}

              {/* ── Privacy Tab ───────────────────────────────────── */}
              {activeTab === 'privacy' && (
                <>
                  <h2 className="text-xl font-bold border-b pb-4" style={{ color: 'var(--text-primary)', borderColor: 'var(--bg-border)' }}>Privacy &amp; Security</h2>
                  <div className="space-y-4">
                    <div className="rounded-xl p-4 flex items-center justify-between" style={{ background: 'var(--bg-muted)', border: '1px solid var(--bg-border)' }}>
                      <div className="flex items-center gap-3">
                        <span className={`p-2 rounded-lg ${isDark ? 'bg-blue-950/40 text-blue-400' : 'bg-blue-50 text-blue-600'}`}><Key size={18} /></span>
                        <div>
                          <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>Change Password</p>
                          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Update your account password</p>
                        </div>
                      </div>
                      <button className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors border ${isDark ? 'text-blue-400 hover:bg-blue-950/40 border-blue-900/30' : 'text-blue-600 hover:bg-blue-50 border-blue-100'}`}>
                        Change
                      </button>
                    </div>
                    <div className="rounded-xl p-4 flex items-center justify-between" style={{ background: 'var(--bg-muted)', border: '1px solid var(--bg-border)' }}>
                      <div className="flex items-center gap-3">
                        <span className={`p-2 rounded-lg ${isDark ? 'bg-purple-950/40 text-purple-400' : 'bg-purple-50 text-purple-600'}`}><Lock size={18} /></span>
                        <div>
                          <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>Two-Factor Authentication</p>
                          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Extra security for your account</p>
                        </div>
                      </div>
                      <span className="px-3 py-1 rounded-full text-xs font-bold" style={{ background: 'rgba(234,179,8,0.1)', color: isDark ? '#eab308' : '#a16207', border: isDark ? '1px solid rgba(234,179,8,0.3)' : '1px solid rgba(234,179,8,0.2)' }}>Coming Soon</span>
                    </div>
                    <div className="rounded-xl p-4 flex items-center justify-between" style={{ background: 'rgba(239,68,68,0.04)', border: '1px solid rgba(239,68,68,0.1)' }}>
                      <div className="flex items-center gap-3">
                        <span className={`p-2 rounded-lg ${isDark ? 'bg-red-950/40 text-red-400' : 'bg-red-50 text-red-600'}`}><Trash2 size={18} /></span>
                        <div>
                          <p className="font-semibold text-red-600">Delete Account</p>
                          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Permanently remove your data</p>
                        </div>
                      </div>
                      <button className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors border ${isDark ? 'text-red-400 hover:bg-red-950/40 border-red-900/30' : 'text-red-600 hover:bg-red-50 border-red-100'}`}>
                        Delete
                      </button>
                    </div>
                  </div>
                  <div className="rounded-xl p-4 text-xs" style={{ background: 'var(--bg-muted)', color: 'var(--text-muted)' }}>
                    🔒 Your data is encrypted and stored securely. We never sell or share your personal information with third parties.
                  </div>
                </>
              )}

            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
