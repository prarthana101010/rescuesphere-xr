import React, { createContext, useCallback, useContext, useState } from 'react';

export type WeatherMode = 'storm' | 'rain' | 'sunny' | 'winter' | 'fog' | 'off';

export interface WeatherPreset {
  mode: Exclude<WeatherMode, 'off'>;
  label: string;
  condition: string;
  location: string;
  temperatureC: number;
  humidityPct: number;
  windKmh: number;
  visibilityKm: number;
  pressureHpa: number;
  riskLabel: string;
  forecast: Array<{ label: string; metric: number; wind_kmh: number }>;
}

export const WEATHER_PRESETS: Record<Exclude<WeatherMode, 'off'>, WeatherPreset> = {
  storm: {
    mode: 'storm',
    label: 'Thunderstorm',
    condition: 'Severe Thunderstorm & Squalls',
    location: 'Metro Bay Training Sector (Sim)',
    temperatureC: 24,
    humidityPct: 91,
    windKmh: 54,
    visibilityKm: 2.6,
    pressureHpa: 992,
    riskLabel: 'Flash Flood & Lightning Watch',
    forecast: [
      { label: '+1h', metric: 22, wind_kmh: 56 },
      { label: '+2h', metric: 28, wind_kmh: 62 },
      { label: '+3h', metric: 18, wind_kmh: 44 },
      { label: '+4h', metric: 11, wind_kmh: 32 },
      { label: '+6h', metric: 5, wind_kmh: 22 },
    ],
  },
  rain: {
    mode: 'rain',
    label: 'Monsoon Rain',
    condition: 'Steady Rain & Wet Roads',
    location: 'Riverbend Coastal Sector (Sim)',
    temperatureC: 20,
    humidityPct: 84,
    windKmh: 26,
    visibilityKm: 5.2,
    pressureHpa: 1004,
    riskLabel: 'Slippery Roads & Drainage Watch',
    forecast: [
      { label: '+1h', metric: 12, wind_kmh: 28 },
      { label: '+2h', metric: 14, wind_kmh: 26 },
      { label: '+3h', metric: 10, wind_kmh: 24 },
      { label: '+4h', metric: 7, wind_kmh: 19 },
      { label: '+6h', metric: 4, wind_kmh: 15 },
    ],
  },
  sunny: {
    mode: 'sunny',
    label: 'Sunny / Heatwave',
    condition: 'Clear Sky & High UV Heat',
    location: 'West Plains Sector (Sim)',
    temperatureC: 37,
    humidityPct: 28,
    windKmh: 14,
    visibilityKm: 12.0,
    pressureHpa: 1018,
    riskLabel: 'Heatstroke & Wildfire Advisory',
    forecast: [
      { label: '+1h', metric: 38, wind_kmh: 16 },
      { label: '+2h', metric: 40, wind_kmh: 18 },
      { label: '+3h', metric: 39, wind_kmh: 15 },
      { label: '+4h', metric: 35, wind_kmh: 12 },
      { label: '+6h', metric: 31, wind_kmh: 10 },
    ],
  },
  winter: {
    mode: 'winter',
    label: 'Winter / Snow',
    condition: 'Freezing Snowfall & Frost',
    location: 'Highland Ridge Sector (Sim)',
    temperatureC: 2,
    humidityPct: 76,
    windKmh: 31,
    visibilityKm: 3.1,
    pressureHpa: 1022,
    riskLabel: 'Hypothermia & Black-Ice Alert',
    forecast: [
      { label: '+1h', metric: 2, wind_kmh: 32 },
      { label: '+2h', metric: 0, wind_kmh: 36 },
      { label: '+3h', metric: -1, wind_kmh: 38 },
      { label: '+4h', metric: -2, wind_kmh: 29 },
      { label: '+6h', metric: -3, wind_kmh: 22 },
    ],
  },
  fog: {
    mode: 'fog',
    label: 'Dense Fog',
    condition: 'Low-Visibility Mist & Haze',
    location: 'Harbor Corridor Sector (Sim)',
    temperatureC: 14,
    humidityPct: 95,
    windKmh: 8,
    visibilityKm: 0.7,
    pressureHpa: 1015,
    riskLabel: 'Low-Visibility Transit Warning',
    forecast: [
      { label: '+1h', metric: 14, wind_kmh: 9 },
      { label: '+2h', metric: 15, wind_kmh: 10 },
      { label: '+3h', metric: 16, wind_kmh: 12 },
      { label: '+4h', metric: 18, wind_kmh: 14 },
      { label: '+6h', metric: 19, wind_kmh: 15 },
    ],
  },
};

export function inferModeFromTemperature(_tempC: number, wmoCode?: number): Exclude<WeatherMode, 'off'> {
  if (typeof wmoCode === 'number' && wmoCode >= 95) return 'storm';
  return 'rain';
}

interface WeatherState extends WeatherPreset {
  activeMode: WeatherMode;
  isLive: boolean;
  locating: boolean;
  errorMsg: string;
}

interface WeatherContextValue {
  weather: WeatherState;
  setMode: (mode: WeatherMode) => void;
  setTemperatureAuto: (tempC: number) => void;
  detectLiveWeather: () => void;
}

const WeatherContext = createContext<WeatherContextValue | undefined>(undefined);

const DEFAULT_STATE: WeatherState = {
  ...WEATHER_PRESETS.storm,
  activeMode: 'storm',
  isLive: false,
  locating: false,
  errorMsg: '',
};

export const WeatherProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [weather, setWeather] = useState<WeatherState>(() => {
    try {
      const saved = localStorage.getItem('rescuesphere_weather_mode') as WeatherMode | null;
      if (saved === 'off') return { ...DEFAULT_STATE, activeMode: 'off' };
      if (saved === 'rain' || saved === 'storm') {
        return { ...WEATHER_PRESETS[saved], activeMode: saved, isLive: false, locating: false, errorMsg: '' };
      }
    } catch {
      // ignore storage issues
    }
    return DEFAULT_STATE;
  });

  const setMode = useCallback((mode: WeatherMode) => {
    try {
      localStorage.setItem('rescuesphere_weather_mode', mode);
    } catch {
      // ignore
    }
    if (mode === 'off') {
      setWeather((prev) => ({ ...prev, activeMode: 'off', errorMsg: '' }));
      return;
    }
    const preset = WEATHER_PRESETS[mode];
    setWeather({ ...preset, activeMode: mode, isLive: false, locating: false, errorMsg: '' });
  }, []);

  const setTemperatureAuto = useCallback((tempC: number) => {
    const inferred = inferModeFromTemperature(tempC);
    const preset = WEATHER_PRESETS[inferred];
    try {
      localStorage.setItem('rescuesphere_weather_mode', inferred);
    } catch {
      // ignore
    }
    setWeather({
      ...preset,
      temperatureC: tempC,
      activeMode: inferred,
      condition: `${preset.label} (Auto from ${tempC}°C)`,
      isLive: false,
      locating: false,
      errorMsg: '',
    });
  }, []);

  const detectLiveWeather = useCallback(() => {
    if (!navigator.geolocation) {
      setWeather((prev) => ({ ...prev, errorMsg: 'Geolocation not supported — using simulated weather.' }));
      return;
    }
    setWeather((prev) => ({ ...prev, locating: true, errorMsg: '' }));
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const lat = pos.coords.latitude.toFixed(3);
          const lon = pos.coords.longitude.toFixed(3);
          const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code,surface_pressure&timezone=auto`;
          const res = await fetch(url);
          if (!res.ok) throw new Error('Weather API unavailable');
          const data = await res.json();
          const cur = data?.current || {};
          const tempC = Math.round(Number(cur.temperature_2m ?? 24));
          const wmo = Number(cur.weather_code ?? 0);
          const inferred = inferModeFromTemperature(tempC, wmo);
          const base = WEATHER_PRESETS[inferred];
          setWeather({
            ...base,
            activeMode: inferred,
            temperatureC: tempC,
            humidityPct: Math.round(Number(cur.relative_humidity_2m ?? base.humidityPct)),
            windKmh: Math.round(Number(cur.wind_speed_10m ?? base.windKmh)),
            pressureHpa: Math.round(Number(cur.surface_pressure ?? base.pressureHpa)),
            location: `Your Location (${lat}, ${lon})`,
            condition: `${base.label} — Live Reading`,
            isLive: true,
            locating: false,
            errorMsg: '',
          });
        } catch {
          setWeather((prev) => ({
            ...prev,
            locating: false,
            errorMsg: 'Live weather unreachable — staying on simulated preset.',
          }));
        }
      },
      () => {
        setWeather((prev) => ({
          ...prev,
          locating: false,
          errorMsg: 'Location permission denied — pick a temperature or preset.',
        }));
      },
      { timeout: 10000 }
    );
  }, []);

  return (
    <WeatherContext.Provider value={{ weather, setMode, setTemperatureAuto, detectLiveWeather }}>
      {children}
    </WeatherContext.Provider>
  );
};

export function useWeather(): WeatherContextValue {
  const ctx = useContext(WeatherContext);
  if (!ctx) throw new Error('useWeather must be used inside WeatherProvider');
  return ctx;
}
