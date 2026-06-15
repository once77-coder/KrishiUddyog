'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useCropRecommendation } from '@/hooks/useCropRecommendation';
import { cropRecommendSchema, CropRecommendFormData } from '@/lib/validators';
import { SOIL_TYPES, IRRIGATION_TYPES, INDIAN_STATES, CropRecommendation } from '@/types/crop.types';
import { useLanguageStore } from '@/store/languageStore';
import { useUIStore } from '@/store/uiStore';

export default function CropRecommendationPage() {
  const { recommend, loading, error } = useCropRecommendation();
  const [result, setResult] = useState<CropRecommendation | null>(null);
  const { t } = useLanguageStore();
  const { theme } = useUIStore();
  const isDark = theme === 'dark';

  const { register, handleSubmit, formState: { errors } } = useForm<CropRecommendFormData>({
    resolver: zodResolver(cropRecommendSchema),
    defaultValues: { season: 'kharif', rainfall: 600, temperature: 28, budget: 25000 },
  });

  const onSubmit = async (data: CropRecommendFormData) => {
    const rec = await recommend(data);
    if (rec) setResult(rec);
  };

  return (
    <div className="page-wrapper">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">🌾 {t('crop.title', 'AI Crop Recommendation')}</h1>
        <p style={{ color: 'var(--text-secondary)' }}>{t('crop.subtitle', 'Get personalized crop suggestions powered by Gemini AI')}</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Form */}
        <div className="glass-card p-6">
          <h2 className="text-xl font-bold mb-6">📝 {t('crop.enterDetails', 'Enter Farm Details')}</h2>
          {error && <div className="badge badge-red p-3 rounded-xl mb-4 w-full text-sm">⚠️ {error}</div>}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>🗺️ {t('crop.state', 'State')}</label>
                <select id="crop-state" {...register('state')} className="input-field">
                  <option value="">{t('crop.selectState', 'Select state')}</option>
                  {INDIAN_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                {errors.state && <p className="text-red-400 text-xs mt-1">{errors.state.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>📍 {t('crop.district', 'District')}</label>
                <input id="crop-district" {...register('district')} type="text" placeholder={t('crop.district', 'District')} className="input-field" />
                {errors.district && <p className="text-red-400 text-xs mt-1">{errors.district.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>🌱 {t('crop.soilType', 'Soil Type')}</label>
                <select id="crop-soil" {...register('soilType')} className="input-field">
                  <option value="">{t('crop.selectSoil', 'Select soil')}</option>
                  {SOIL_TYPES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                {errors.soilType && <p className="text-red-400 text-xs mt-1">{errors.soilType.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>📅 {t('crop.season', 'Season')}</label>
                <select id="crop-season" {...register('season')} className="input-field">
                  <option value="kharif">🌧️ {t('crop.kharif', 'Kharif (June-November)')}</option>
                  <option value="rabi">❄️ {t('crop.rabi', 'Rabi (November-April)')}</option>
                  <option value="zaid">☀️ {t('crop.zaid', 'Zaid (March-June)')}</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>💧 {t('crop.irrigationType', 'Irrigation Type')}</label>
              <select id="crop-irrigation" {...register('irrigationType')} className="input-field">
                <option value="">{t('crop.selectIrrigation', 'Select irrigation')}</option>
                {IRRIGATION_TYPES.map((i) => <option key={i} value={i}>{i}</option>)}
              </select>
              {errors.irrigationType && <p className="text-red-400 text-xs mt-1">{errors.irrigationType.message}</p>}
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>🌧️ {t('crop.rainfall', 'Rainfall (mm)')}</label>
                <input id="crop-rainfall" {...register('rainfall', { valueAsNumber: true })} type="number" className="input-field" placeholder="600" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>🌡️ {t('crop.temperature', 'Temp (°C)')}</label>
                <input id="crop-temp" {...register('temperature', { valueAsNumber: true })} type="number" className="input-field" placeholder="28" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>💰 {t('crop.budget', 'Budget (₹/acre)')}</label>
                <input id="crop-budget" {...register('budget', { valueAsNumber: true })} type="number" className="input-field" placeholder="25000" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>🌾 {t('crop.previousCrop', 'Previous Crop')}</label>
                <input id="crop-previous" {...register('previousCrop')} type="text" placeholder={t('crop.previousCrop', 'Previous Crop')} className="input-field" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>📏 {t('crop.landSize', 'Land Size (acres)')}</label>
                <input id="crop-land" {...register('landSize', { valueAsNumber: true })} type="number" placeholder={t('crop.landSize', 'Land Size (acres)')} className="input-field" />
              </div>
            </div>

            <button id="crop-recommend-btn" type="submit" disabled={loading} className="btn-primary w-full">
              {loading ? `🤖 ${t('crop.loading', 'AI is analyzing...')}` : `🌾 ${t('crop.submit', 'Get AI Recommendations')}`}
            </button>
          </form>
        </div>

        {/* Results */}
        <div>
          {loading && (
            <div className="glass-card p-8 text-center">
              <div className="text-5xl mb-4 float">🤖</div>
              <h3 className="text-xl font-bold mb-2">{t('crop.loading', 'AI is analyzing...')}</h3>
              <p style={{ color: 'var(--text-secondary)' }}>{t('crop.subtitle', 'Get personalized crop suggestions powered by Gemini AI')}</p>
              <div className="mt-4 space-y-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="skeleton h-16 rounded-xl" />
                ))}
              </div>
            </div>
          )}

          {result && !loading && (
            <div>
              <h2 className="text-xl font-bold mb-4">✅ {t('crop.resultsTitle', 'Top Crop Recommendations')}</h2>
              <div className="space-y-4">
                {result.recommendations.map((rec, idx) => {
                  const medals = ['🥇', '🥈', '🥉'];
                  const medalColors = [
                    'from-yellow-50 to-amber-50 border-amber-200',
                    'from-gray-50 to-slate-50 border-slate-200',
                    'from-orange-50 to-red-50 border-orange-200',
                  ];
                  const medalColorsDark = [
                    'from-yellow-900/20 to-amber-900/20 border-amber-700/40',
                    'from-gray-800/50 to-slate-800/50 border-slate-600/40',
                    'from-orange-900/20 to-red-900/20 border-orange-700/40',
                  ];
                  const accentColors = ['text-amber-700', 'text-slate-600', 'text-orange-700'];
                  const accentColorsDark = ['text-yellow-400', 'text-slate-300', 'text-orange-400'];

                  return (
                    <div
                      key={idx}
                      className={`rounded-2xl border p-5 bg-gradient-to-br transition-shadow hover:shadow-md`}
                      style={{
                        background: idx === 0 ? 'linear-gradient(135deg, rgba(251,191,36,0.08) 0%, rgba(245,158,11,0.05) 100%)' :
                                    idx === 1 ? 'var(--bg-surface)' :
                                    'linear-gradient(135deg, rgba(249,115,22,0.06) 0%, rgba(239,68,68,0.04) 100%)',
                        borderColor: idx === 0 ? 'rgba(245,158,11,0.3)' : idx === 1 ? 'var(--bg-border)' : 'rgba(249,115,22,0.2)',
                      }}
                    >
                      {/* Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <span className="text-4xl">{medals[idx] || `#${idx + 1}`}</span>
                          <div>
                            <h3 className="text-xl font-extrabold" style={{ color: 'var(--text-primary)' }}>{rec.crop}</h3>
                            <p className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>{rec.cropHindi}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-xs font-bold mb-1" style={{ color: 'var(--text-muted)' }}>Market Price</div>
                          <div className="text-lg font-extrabold gradient-text">₹{rec.marketPrice?.toLocaleString()}/qtl</div>
                        </div>
                      </div>

                      {/* Confidence Bar */}
                      <div className="mb-4">
                        <div className="flex justify-between text-xs font-semibold mb-1.5">
                          <span style={{ color: 'var(--text-secondary)' }}>AI Confidence</span>
                          <span className="text-green-600">{rec.confidence}%</span>
                        </div>
                        <div className="h-2.5 rounded-full overflow-hidden" style={{ background: 'var(--bg-border)' }}>
                          <div
                            className="h-full rounded-full transition-all duration-700"
                            style={{
                              width: `${rec.confidence}%`,
                              background: rec.confidence >= 85
                                ? 'linear-gradient(90deg, #22c55e, #16a34a)'
                                : rec.confidence >= 70
                                ? 'linear-gradient(90deg, #f59e0b, #d97706)'
                                : 'linear-gradient(90deg, #ef4444, #dc2626)',
                            }}
                          />
                        </div>
                      </div>

                      {/* Stats Grid */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                        {[
                          { 
                            icon: '🌾', 
                            label: 'Expected Yield', 
                            value: rec.expectedYield, 
                            color: isDark 
                              ? 'bg-green-950/20 border-green-900/30 text-green-300' 
                              : 'bg-green-50 border-green-100 text-green-800' 
                          },
                          { 
                            icon: '📅', 
                            label: 'Duration', 
                            value: rec.growthDuration, 
                            color: isDark 
                              ? 'bg-blue-950/20 border-blue-900/30 text-blue-300' 
                              : 'bg-blue-50 border-blue-100 text-blue-800' 
                          },
                          { 
                            icon: '💧', 
                            label: 'Water Need', 
                            value: rec.waterRequirement, 
                            color: isDark 
                              ? 'bg-cyan-950/20 border-cyan-900/30 text-cyan-300' 
                              : 'bg-cyan-50 border-cyan-100 text-cyan-800' 
                          },
                          { 
                            icon: '💰', 
                            label: 'Profit/Acre', 
                            value: rec.profitEstimate ? `₹${rec.profitEstimate.toLocaleString()}` : 'N/A', 
                            color: isDark 
                              ? 'bg-emerald-950/20 border-emerald-900/30 text-emerald-300' 
                              : 'bg-emerald-50 border-emerald-100 text-emerald-800' 
                          },
                        ].map((stat) => (
                          <div key={stat.label} className={`rounded-xl p-3 border text-center ${stat.color}`} style={{ opacity: 1 }}>
                            <div className="text-lg mb-1">{stat.icon}</div>
                            <div className="font-bold text-sm leading-tight">{stat.value}</div>
                            <div className="text-[10px] font-medium opacity-70 mt-0.5">{stat.label}</div>
                          </div>
                        ))}
                      </div>

                      {/* Tips */}
                      {rec.tips?.length > 0 && (
                        <div className="rounded-xl p-3" style={{ background: isDark ? 'rgba(34,197,94,0.1)' : 'rgba(34,197,94,0.05)', border: isDark ? '1px solid rgba(34,197,94,0.2)' : '1px solid rgba(34,197,94,0.12)' }}>
                          <p className={`text-xs font-bold mb-2 ${isDark ? 'text-green-400' : 'text-green-700'}`}>💡 Farming Tips</p>
                          <ul className="space-y-1">
                            {rec.tips.slice(0, 3).map((tip, i) => (
                              <li key={i} className="text-xs flex items-start gap-1.5" style={{ color: 'var(--text-secondary)' }}>
                                <span className="text-green-500 mt-0.5 flex-shrink-0">•</span>
                                {tip}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {!result && !loading && (
            <div className="glass-card p-8 text-center">
              <div className="text-6xl mb-4 float">🌾</div>
              <h3 className="text-xl font-bold mb-2">{t('crop.title', 'AI Crop Recommendation')}</h3>
              <p className="mb-6" style={{ color: 'var(--text-secondary)' }}>
                {t('crop.subtitle', 'Get personalized crop suggestions powered by Gemini AI')}
              </p>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { icon: '🌱', label: 'Soil Analysis', desc: 'Type & quality' },
                  { icon: '🌦️', label: 'Weather Match', desc: 'Season & rainfall' },
                  { icon: '💹', label: 'Market Insight', desc: 'Profitability' },
                ].map((item) => (
                  <div key={item.label} className="rounded-xl p-3 text-center" style={{ background: 'var(--bg-muted)', border: '1px solid var(--bg-border)' }}>
                    <div className="text-2xl mb-1">{item.icon}</div>
                    <div className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>{item.label}</div>
                    <div className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
