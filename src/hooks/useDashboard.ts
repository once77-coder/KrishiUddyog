'use client';

import { useEffect, useState } from 'react';
import { cropApi, diseaseApi, logisticsApi, mandiApi, weatherApi } from '@/lib/services';
import { useAuthStore } from '@/store/authStore';
import { MandiPrice } from '@/types/mandi.types';
import { DiseaseReport } from '@/types/disease.types';
import { SeasonalCalendar } from '@/types/crop.types';
import { WeatherData } from '@/types/weather.types';
import { TransportRoute } from '@/lib/services/logistics.service';

function getCurrentSeason(): keyof SeasonalCalendar {
  const month = new Date().getMonth() + 1;
  if (month >= 6 && month <= 10) return 'kharif';
  if (month >= 11 || month <= 3) return 'rabi';
  return 'zaid';
}

export function useDashboard() {
  const { user } = useAuthStore();
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [mandiPrices, setMandiPrices] = useState<MandiPrice[]>([]);
  const [diseaseReports, setDiseaseReports] = useState<DiseaseReport[]>([]);
  const [logistics, setLogistics] = useState<TransportRoute[]>([]);
  const [seasonalCrops, setSeasonalCrops] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setLoading(true);
      const state = user?.location?.state;

      const [weatherRes, mandiRes, diseaseRes, logisticsRes, calendarRes] = await Promise.allSettled([
        weatherApi.get(),
        mandiApi.getPrices(state ? { state } : {}),
        diseaseApi.getReports(1, 3),
        logisticsApi.getRoutes(state || ''),
        cropApi.getCalendar(state),
      ]);

      if (cancelled) return;

      if (weatherRes.status === 'fulfilled') {
        setWeather(weatherRes.value.data.data);
      }
      if (mandiRes.status === 'fulfilled') {
        setMandiPrices((mandiRes.value.data.data || []).slice(0, 4));
      }
      if (diseaseRes.status === 'fulfilled') {
        const reports = diseaseRes.value.data.data;
        setDiseaseReports(Array.isArray(reports) ? reports.slice(0, 2) : []);
      }
      if (logisticsRes.status === 'fulfilled') {
        setLogistics((logisticsRes.value.data.data || []).slice(0, 1));
      }
      if (calendarRes.status === 'fulfilled') {
        const calendar = calendarRes.value.data.data;
        const season = getCurrentSeason();
        setSeasonalCrops(calendar?.[season]?.slice(0, 3) || []);
      }

      setLoading(false);
    };

    void load();
    return () => { cancelled = true; };
  }, [user?.location?.state]);

  const rainAlert = weather?.forecast?.list?.[0]?.pop;
  const topMandi = mandiPrices[0];

  const alerts = [
    rainAlert != null && rainAlert > 0.4
      ? { icon: 'weather', text: `Rain chance ${Math.round(rainAlert * 100)}% in the next forecast window`, time: 'Just now' }
      : null,
    topMandi
      ? { icon: 'mandi', text: `${topMandi.commodity} trading at ₹${topMandi.modalPrice}/${topMandi.unit} in ${topMandi.district}`, time: 'Today' }
      : null,
  ].filter(Boolean) as { icon: 'weather' | 'mandi'; text: string; time: string }[];

  return { weather, mandiPrices, diseaseReports, logistics, seasonalCrops, alerts, loading };
}
