import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { WeatherData } from "../types/weather";
import { WeatherCard } from "./WeatherCard";

const weather: WeatherData = {
  location: {
    id: 1,
    name: "São Paulo",
    latitude: -23.55,
    longitude: -46.63,
    country: "Brasil",
    country_code: "BR",
    admin1: "São Paulo",
  },
  current: {
    temperature_2m: 24,
    apparent_temperature: 25,
    weather_code: 1,
    wind_speed_10m: 10,
    relative_humidity_2m: 62,
  },
  daily: {
    time: [
      "2026-12-02",
      "2026-12-03",
      "2026-12-04",
      "2026-12-05",
      "2026-12-06",
      "2026-12-07",
      "2026-12-08",
    ],
    temperature_2m_max: [21, 22, 23, 24, 25, 26, 27],
    temperature_2m_min: [11, 12, 13, 14, 15, 16, 17],
    weather_code: [0, 1, 2, 3, 45, 48, 51],
  },
};

describe("WeatherCard", () => {
  it("CA2.1-CA2.4: apresenta os dados observáveis do clima atual", () => {
    render(<WeatherCard data={weather} />);

    const card = screen.getByLabelText("Clima atual para São Paulo");
    expect(card).toHaveTextContent("24°C");
    expect(card).toHaveTextContent("Sensação: 25°C");
    expect(card).toHaveTextContent("Principalmente limpo");
    expect(
      within(card).getByRole("img", { name: "Principalmente limpo" }),
    ).toHaveTextContent("🌤️");
    expect(card).toHaveTextContent("Vento: 10 km/h");
    expect(card).toHaveTextContent("Umidade: 62%");
  });

  it("CA5.1-CA5.3: apresenta os dados e a condição de cada dia", () => {
    render(<WeatherCard data={weather} />);

    const forecast = screen.getByRole("region", {
      name: "Previsão de 7 dias para São Paulo",
    });
    const days = within(forecast).getAllByRole("listitem");
    expect(days).toHaveLength(7);

    const expected = [
      ["02/12/2026", "21°C", "11°C", "Céu limpo", "☀️"],
      ["03/12/2026", "22°C", "12°C", "Principalmente limpo", "🌤️"],
      ["04/12/2026", "23°C", "13°C", "Parcialmente nublado", "⛅"],
      ["05/12/2026", "24°C", "14°C", "Encoberto", "☁️"],
      ["06/12/2026", "25°C", "15°C", "Névoa", "🌫️"],
      ["07/12/2026", "26°C", "16°C", "Névoa com geada", "🌫️"],
      ["08/12/2026", "27°C", "17°C", "Chuvisco leve", "🌦️"],
    ];

    expected.forEach(([date, max, min, description, emoji], index) => {
      expect(days[index]).toHaveTextContent(date);
      expect(days[index]).toHaveTextContent(`Máxima: ${max}`);
      expect(days[index]).toHaveTextContent(`Mínima: ${min}`);
      expect(days[index]).toHaveTextContent(description);
      expect(
        within(days[index]).getByRole("img", { name: description }),
      ).toHaveTextContent(emoji);
    });
  });
});
