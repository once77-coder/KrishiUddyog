'use client';
import React from 'react';
import { useWeather } from '@/hooks/useWeather';
import { useLanguageStore } from '@/store/languageStore';
import { useUIStore } from '@/store/uiStore';
import { CloudSun, CloudRain, Wind, Droplets, ThermometerSun, AlertTriangle, RefreshCw, Sun, MapPin } from 'lucide-react';

export default function WeatherPage() {
  const { data, loading, error, refetch } = useWeather();
  const { theme } = useUIStore();
  const isDark = theme === 'dark';

  if (loading) {
    return (
      <div className="p-6 max-w-5xl mx-auto min-h-[60vh] flex flex-col items-center justify-center">
        <div className="w-12 h-12 rounded-full border-4 border-green-600 border-t-transparent animate-spin mb-4" />
        <p className="font-medium animate-pulse" style={{ color: 'var(--text-secondary)' }}>Fetching live satellite telemetry...</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="p-6 max-w-5xl mx-auto">
        <div className={`border rounded-2xl p-8 text-center ${isDark ? 'bg-red-950/20 border-red-900/30' : 'bg-red-50 border-red-200'}`}>
          <AlertTriangle className="mx-auto text-red-500 mb-4" size={48} />
          <h2 className={`text-xl font-bold mb-2 ${isDark ? 'text-red-400' : 'text-red-700'}`}>Unable to load weather</h2>
          <p className={`text-sm mb-6 ${isDark ? 'text-red-300/80' : 'text-red-600/80'}`}>{error || 'Something went wrong.'}</p>
          <button onClick={refetch} className="btn-primary inline-flex items-center gap-2">
            <RefreshCw size={18} /> Retry
          </button>
        </div>
      </div>
    );
  }

  const current = data.current;
  const isRainy = current.weather[0]?.main.toLowerCase().includes('rain');
  
  // Get next 5 forecasts for today
  const todayForecasts = data.forecast?.list?.slice(0, 5) || [];

  return (
    <div className="page-wrapper space-y-6">
      <div className="mb-8 text-center">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-4" style={{ background: 'linear-gradient(135deg, #fb923c, #f97316)' }}>
          <CloudSun size={28} className="text-white" />
        </div>
        <h1 className="text-3xl font-bold mb-2 flex items-center justify-center gap-2">
          ⛅ AgriWeather
          {data.isMock && (
            <span className={`text-xs px-2 py-1 rounded-full font-bold border uppercase ${isDark ? 'bg-yellow-950/20 text-yellow-500 border-yellow-900/30' : 'bg-yellow-100 text-yellow-800 border-yellow-200'}`}>
              Demo
            </span>
          )}
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>Live telemetry and hyper-local forecasting</p>
        <div className={`inline-flex items-center gap-2 text-sm px-4 py-2 rounded-full font-bold border mt-3 ${isDark ? 'bg-blue-950/20 text-blue-400 border-blue-900/30' : 'bg-blue-50 text-blue-700 border-blue-100'}`}>
          <MapPin size={14} />
          {current.name || 'Unknown Location'} ({current.sys.country})
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Current Weather Card */}
        <div className="lg:col-span-2 glass-card overflow-hidden relative group">
          <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-700 pointer-events-none">
             {isRainy ? <CloudRain size={160} /> : <Sun size={160} className="text-yellow-500" />}
          </div>
          
          <div className="relative z-10 p-8 text-white" style={{ background: isRainy ? 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)' : 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)' }}>
            <div className="flex justify-between items-start mb-12">
              <div>
                <p className="text-white/80 font-bold uppercase tracking-wider text-sm mb-1">Current Conditions</p>
                <h2 className="text-5xl font-black">{Math.round(current.main.temp)}°C</h2>
                <p className="text-white/90 text-lg capitalize mt-2 flex items-center gap-2">
                  {current.weather[0]?.description}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/20">
                <div className="text-white/70 text-xs font-bold mb-1 flex items-center gap-1"><ThermometerSun size={14}/> Feels Like</div>
                <div className="font-bold text-lg">{Math.round(current.main.feels_like)}°C</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/20">
                <div className="text-white/70 text-xs font-bold mb-1 flex items-center gap-1"><Wind size={14}/> Wind</div>
                <div className="font-bold text-lg">{current.wind.speed} m/s</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/20">
                <div className="text-white/70 text-xs font-bold mb-1 flex items-center gap-1"><Droplets size={14}/> Humidity</div>
                <div className="font-bold text-lg">{current.main.humidity}%</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/20">
                <div className="text-white/70 text-xs font-bold mb-1 flex items-center gap-1"><CloudSun size={14}/> Cloud Cover</div>
                <div className="font-bold text-lg">{current.clouds.all}%</div>
              </div>
            </div>
          </div>
        </div>

        {/* Actionable Insights */}
        <div className="glass-card p-6 flex flex-col justify-between">
           <div>
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                <AlertTriangle size={18} className="text-orange-500" /> Farming Insights
              </h3>
              <div className="space-y-3">
                {current.main.humidity < 50 ? (
                  <div className={`p-3 rounded-xl border text-sm font-medium flex items-start gap-2 ${isDark ? 'bg-blue-950/20 text-blue-300 border-blue-900/30' : 'bg-blue-50 text-blue-800 border-blue-100'}`}>
                    <span>💧</span>
                    <span>Low humidity ({current.main.humidity}%). Consider irrigation – soil may be drying faster than usual.</span>
                  </div>
                ) : (
                  <div className={`p-3 rounded-xl border text-sm font-medium flex items-start gap-2 ${isDark ? 'bg-green-950/20 text-green-300 border-green-900/30' : 'bg-green-50 text-green-800 border-green-100'}`}>
                    <span>✅</span>
                    <span>Humidity at {current.main.humidity}%. Good conditions for crop growth.</span>
                  </div>
                )}
                {(current.main.temp > 38) ? (
                  <div className={`p-3 rounded-xl border text-sm font-medium flex items-start gap-2 ${isDark ? 'bg-red-950/20 text-red-300 border-red-900/30' : 'bg-red-50 text-red-800 border-red-100'}`}>
                    <span>🌡️</span>
                    <span>Heat warning: {Math.round(current.main.temp)}°C. Avoid midday irrigation and protect heat-sensitive crops.</span>
                  </div>
                ) : isRainy ? (
                  <div className={`p-3 rounded-xl border text-sm font-medium flex items-start gap-2 ${isDark ? 'bg-yellow-950/20 text-yellow-300 border-yellow-900/30' : 'bg-yellow-50 text-yellow-800 border-yellow-100'}`}>
                    <span>🌧️</span>
                    <span>Rain detected. Delay pesticide/fertilizer spray to avoid wash-off. Good for soil moisture.</span>
                  </div>
                ) : (
                  <div className={`p-3 rounded-xl border text-sm font-medium flex items-start gap-2 ${isDark ? 'bg-green-950/20 text-green-300 border-green-900/30' : 'bg-green-50 text-green-800 border-green-100'}`}>
                    <span>🌿</span>
                    <span>Good time for fertilizer application. Low chance of rain wash-off in the next 12 hours.</span>
                  </div>
                )}
              </div>
           </div>
           <button className="btn-secondary w-full mt-6">View Full Advisory</button>
        </div>
      </div>

      {/* Hourly Forecast */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-bold mb-6" style={{ color: 'var(--text-primary)' }}>Today&apos;s Forecast</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {todayForecasts.map((forecast, idx) => {
            const timeStr = new Date(forecast.dt * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            return (
              <div key={idx} className="rounded-xl p-4 flex flex-col items-center text-center hover:shadow-md transition-shadow" style={{ background: 'var(--bg-muted)', border: '1px solid var(--bg-border)' }}>
                <span className="text-sm font-bold mb-2" style={{ color: 'var(--text-muted)' }}>{timeStr}</span>
                <div className="text-blue-500 mb-2">
                  {forecast.weather[0]?.main.includes('Rain') ? <CloudRain size={24} /> : <Sun size={24} className="text-orange-400" />}
                </div>
                <span className="text-xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>{Math.round(forecast.main.temp)}°C</span>
                <span className="text-xs text-blue-600 font-bold bg-blue-100 px-2 py-0.5 rounded flex items-center gap-1">
                  <Droplets size={10} /> {Math.round((forecast.pop || 0) * 100)}%
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
