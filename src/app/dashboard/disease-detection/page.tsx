'use client';
import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { useDiseaseDetection } from '@/hooks/useDiseaseDetection';
import { COMMON_CROPS, SEVERITY_CONFIG, DiseaseReport } from '@/types/disease.types';
import { INDIAN_STATES } from '@/types/crop.types';
import { useLanguageStore } from '@/store/languageStore';
import { useUIStore } from '@/store/uiStore';
import Image from 'next/image';

export default function DiseaseDetectionPage() {
  const { detect, loading, error, result, setResult } = useDiseaseDetection();
  const { t } = useLanguageStore();
  const { theme } = useUIStore();
  const isDark = theme === 'dark';
  const [preview, setPreview] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [cropType, setCropType] = useState('');
  const [state, setState] = useState('');

  const onDrop = useCallback((files: File[]) => {
    const file = files[0];
    if (!file) return;
    setSelectedFile(file);
    setPreview(URL.createObjectURL(file));
    setResult(null);
  }, [setResult]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpeg', '.jpg', '.png', '.webp'] },
    multiple: false,
    maxSize: 10 * 1024 * 1024,
  });

  const handleDetect = async () => {
    if (!selectedFile || !cropType) return;
    await detect(selectedFile, cropType, { state, district: '' });
  };

  const severity = result?.diagnosis?.severity;
  const severityConfig = severity ? SEVERITY_CONFIG[severity] : null;

  return (
    <div className="page-wrapper">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">🔬 {t('disease.title', 'AI Crop Disease Detection')}</h1>
        <p style={{ color: 'var(--text-secondary)' }}>{t('disease.subtitle', 'Upload a photo of your crop for instant AI diagnosis')}</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Upload Section */}
        <div className="glass-card p-6">
          <h2 className="text-xl font-bold mb-6">📸 {t('disease.uploadPhoto', 'Upload Crop Photo')}</h2>

          {/* Dropzone */}
          <div
            {...getRootProps()}
            id="disease-dropzone"
            className="rounded-xl p-8 text-center cursor-pointer transition-all mb-4"
            style={{
              border: `2px dashed ${isDragActive ? 'var(--color-primary)' : 'var(--bg-border)'}`,
              background: isDragActive ? 'rgba(34, 197, 94, 0.05)' : 'var(--bg-muted)',
            }}
          >
            <input {...getInputProps()} />
            {preview ? (
              <div>
                <Image src={preview} alt="Crop preview" width={300} height={200} className="w-full h-48 object-cover rounded-xl mb-3" />
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{t('disease.clickToChange', 'Click to change image')}</p>
              </div>
            ) : (
              <div>
                <div className="text-5xl mb-3">📸</div>
                <p className="font-semibold mb-1">{isDragActive ? t('disease.dropzoneActive', 'Drop image here!') : t('disease.dropzone', 'Drop crop image or click to upload')}</p>
                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{t('disease.fileLimits', 'JPG, PNG, WebP up to 10MB')}</p>
              </div>
            )}
          </div>

          {/* Crop type */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>🌾 {t('disease.cropType', 'Crop Type *')}</label>
              <select id="disease-crop" value={cropType} onChange={(e) => setCropType(e.target.value)} className="input-field">
                <option value="">{t('disease.selectCrop', 'Select crop type')}</option>
                {COMMON_CROPS.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>🗺️ {t('disease.stateOptional', 'State (optional)')}</label>
              <select id="disease-state" value={state} onChange={(e) => setState(e.target.value)} className="input-field">
                <option value="">{t('disease.selectState', 'Select state')}</option>
                {INDIAN_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          {error && <div className="badge badge-red p-3 rounded-xl mt-4 w-full text-sm">⚠️ {error}</div>}

          <button
            id="disease-detect-btn"
            onClick={handleDetect}
            disabled={loading || !selectedFile || !cropType}
            className="btn-primary w-full mt-6"
          >
            {loading ? `🔬 ${t('disease.analyzing', 'Analyzing crop...')}` : `🤖 ${t('disease.detectBtn', 'Detect Disease with AI')}`}
          </button>
        </div>

        {/* Results */}
        <div>
          {loading && (
            <div className="glass-card p-8 text-center">
              <div className="relative w-24 h-24 mx-auto mb-6">
                <div className="absolute inset-0 rounded-full border-4 border-green-200 animate-pulse" />
                <div className="absolute inset-2 rounded-full border-4 border-green-400 border-t-transparent animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center text-4xl">🔬</div>
              </div>
              <h3 className="text-xl font-bold mb-2">{t('disease.analyzing', 'Analyzing crop...')}</h3>
              <p style={{ color: 'var(--text-secondary)' }}>{t('disease.analyzingSub', 'Gemini Vision AI is examining the image')}</p>
              <div className="mt-6 space-y-2">
                {['Scanning leaf patterns...', 'Identifying disease markers...', 'Generating treatment plan...'].map((step, i) => (
                  <div key={i} className="skeleton h-12 rounded-xl flex items-center px-4">
                    <span className="text-xs font-medium opacity-0">{step}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {result && !loading && (
            <div className="glass-card p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-xl font-bold">{result.diagnosis.disease}</h2>
                  {result.diagnosis.diseaseHindi && (
                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{result.diagnosis.diseaseHindi}</p>
                  )}
                </div>
                {severityConfig && (
                  <span className={`badge ${severityConfig.bg} ${severityConfig.color} border-0`}>
                    {result.diagnosis.isHealthy ? `✅ ${t('disease.healthy', 'Healthy')}` : `⚠️ ${t(`disease.severity.${severity}`, severityConfig.label)} ${t('disease.severity', 'Severity')}`}
                  </span>
                )}
              </div>

              <div className="badge badge-blue mb-4">
                🎯 {t('disease.confidence', 'Confidence')}: {result.diagnosis.confidence}%
              </div>

              {!result.diagnosis.isHealthy && (
                <>
                  {result.diagnosis.symptoms?.length > 0 && (
                    <div className="mb-4">
                      <h3 className="font-semibold text-sm mb-2">🔍 {t('disease.symptoms', 'Symptoms')}</h3>
                      <ul className="space-y-1">
                        {result.diagnosis.symptoms.map((s, i) => (
                          <li key={i} className="text-sm" style={{ color: 'var(--text-secondary)' }}>• {s}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {result.diagnosis.treatment?.length > 0 && (
                    <div className="mb-4 p-4 rounded-xl" style={{ background: 'rgba(34, 197, 94, 0.05)', border: '1px solid rgba(34, 197, 94, 0.15)' }}>
                      <h3 className="font-semibold text-sm mb-2 text-green-700">💊 {t('disease.treatment', 'Treatment')}</h3>
                      <ul className="space-y-1">
                        {result.diagnosis.treatment.map((t, i) => (
                          <li key={i} className="text-sm" style={{ color: 'var(--text-secondary)' }}>• {t}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {result.diagnosis.organicRemedies?.length > 0 && (
                    <div className="p-4 rounded-xl" style={{ background: 'rgba(245, 158, 11, 0.05)', border: '1px solid rgba(245, 158, 11, 0.15)' }}>
                      <h3 className="font-semibold text-sm mb-2 text-amber-700">🌿 {t('disease.organicRemedies', 'Organic Remedies')}</h3>
                      <ul className="space-y-1">
                        {result.diagnosis.organicRemedies.map((r, i) => (
                          <li key={i} className="text-sm" style={{ color: 'var(--text-secondary)' }}>• {r}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </>
              )}

              {result.diagnosis.isHealthy && (
                <div className="p-5 rounded-xl text-center" style={{ background: 'linear-gradient(135deg, rgba(34,197,94,0.1), rgba(16,185,129,0.05))', border: '2px solid rgba(34,197,94,0.2)' }}>
                  <div className="text-5xl mb-3 float">🎉</div>
                  <p className="text-green-700 font-extrabold text-lg">{t('disease.healthy', 'Your crop is healthy!')}</p>
                  <p className="text-sm mt-2" style={{ color: 'var(--text-secondary)' }}>
                    {t('disease.healthyDesc', 'No disease detected. Continue your current care routine and monitor regularly.')}
                  </p>
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {['💧 Watered', '🌱 Growing', '☀️ Healthy'].map(tip => (
                      <div key={tip} className={`text-xs font-bold rounded-lg p-2 ${isDark ? 'text-green-400 bg-green-950/20 border border-green-900/30' : 'text-green-700 bg-green-50 border border-green-100'}`}>{tip}</div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {!result && !loading && (
            <div className="glass-card p-8 text-center">
              <div className="text-6xl mb-4 float">🔬</div>
              <h3 className="text-xl font-bold mb-2">{t('disease.readyTitle', 'Disease Detection Ready')}</h3>
              <p className="mb-6" style={{ color: 'var(--text-secondary)' }}>
                {t('disease.readyDesc', 'Upload a clear photo of your crop leaves or affected area')}
              </p>
              <div className="grid grid-cols-1 gap-3 text-left">
                {[
                  { icon: '☀️', tip: t('disease.tipLight', 'Take photo in good lighting'), desc: 'Natural daylight works best' },
                  { icon: '🔍', tip: t('disease.tipFocus', 'Focus on affected leaves or stem'), desc: 'Zoom in to show symptoms clearly' },
                  { icon: '📸', tip: t('disease.tipAngles', 'Capture multiple angles if possible'), desc: 'Front and back of leaves' },
                ].map(({ icon, tip, desc }) => (
                  <div key={tip} className="flex items-start gap-3 p-3 rounded-xl text-left" style={{ background: 'var(--bg-muted)', border: '1px solid var(--bg-border)' }}>
                    <span className="text-xl flex-shrink-0">{icon}</span>
                    <div>
                      <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{tip}</p>
                      <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{desc}</p>
                    </div>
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
