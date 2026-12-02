import axios from 'axios';
import ApiError from '../utils/ApiError.js';

const WEATHER_URL = 'https://api.openweathermap.org/data/2.5/weather';

export const isWeatherConfigured = () => {
  const key = process.env.WEATHER_API_KEY?.trim();
  if (!key) return false;
  if (/^https?:\/\//i.test(key)) return false;
  if (/[{}\s]/.test(key)) return false;
  if (/^(your[_ -]?weather[_ -]?api[_ -]?key|replace[_ -]?with[_ -]?.*)$/i.test(key)) return false;
  return true;
};

/**
 * Simple rule-based indicators. These describe conditions that are generally
 * associated with higher crop stress or disease pressure. They do NOT diagnose
 * any disease.
 */
const buildRiskIndicators = ({ temperature, humidity, rainfall, condition }) => {
  const indicators = [];
  let points = 0;

  if (humidity >= 80 && temperature >= 15 && temperature <= 30) {
    indicators.push('High humidity with mild temperatures is often associated with fungal disease pressure.');
    points += 2;
  } else if (humidity >= 70) {
    indicators.push('Elevated humidity: keep an eye on leaf wetness and airflow.');
    points += 1;
  }
  if (rainfall > 0 || /rain|drizzle|thunderstorm/i.test(condition)) {
    indicators.push('Wet conditions can spread splash-borne pathogens between leaves.');
    points += 1;
  }
  if (temperature >= 35) {
    indicators.push('High temperature may cause heat stress in many crops.');
    points += 1;
  }
  if (temperature <= 10) {
    indicators.push('Low temperature may slow growth and cause cold stress.');
    points += 1;
  }
  if (indicators.length === 0) {
    indicators.push('No unusual weather-related stress indicators right now.');
  }

  const level = points >= 3 ? 'High' : points >= 1 ? 'Moderate' : 'Low';
  return { level, indicators };
};

export const getCurrentWeather = async ({ city, lat, lon }) => {
  if (!isWeatherConfigured()) {
    throw new ApiError(503, 'Weather integration is not configured on this server');
  }

  const params = { appid: process.env.WEATHER_API_KEY, units: 'metric' };
  if (lat !== undefined && lon !== undefined) {
    params.lat = lat;
    params.lon = lon;
  } else {
    params.q = city;
  }

  try {
    const { data } = await axios.get(WEATHER_URL, { params, timeout: 8000 });
    const temperature = Math.round(data.main?.temp);
    const humidity = data.main?.humidity;
    const rainfall = data.rain?.['1h'] ?? data.rain?.['3h'] ?? 0;
    const condition = data.weather?.[0]?.description || 'Unknown';

    return {
      location: [data.name, data.sys?.country].filter(Boolean).join(', '),
      temperature, // °C
      humidity, // %
      rainfall, // mm (last 1-3 hours, when reported)
      condition,
      cropRisk: buildRiskIndicators({ temperature, humidity, rainfall, condition }),
      disclaimer:
        'Weather indicators highlight general conditions only. Weather alone cannot diagnose crop diseases.',
    };
  } catch (error) {
    const status = error.response?.status;
    if (status === 404) throw ApiError.notFound('Location not found');
    if (status === 401) throw new ApiError(502, 'Weather provider rejected the server credentials');
    if (status === 429) throw new ApiError(429, 'Weather provider rate limit reached. Try again later.');
    console.error('[Weather] request failed:', error.message);
    throw new ApiError(502, 'Weather service is temporarily unavailable');
  }
};
