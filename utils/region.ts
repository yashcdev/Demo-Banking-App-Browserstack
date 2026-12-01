// Country-derived region data, keyed by ISO 3166-1 alpha-2 code.
// Used when the IP-geolocation provider returns only a country code.
export interface CountryMeta {
  currency: string;
  callingCode: string;
  languages: string;
  continent: string; // AF, AN, AS, EU, NA, OC, SA
}

export const CONTINENT_LABEL: Record<string, string> = {
  AF: "Africa",
  AN: "Antarctica",
  AS: "Asia",
  EU: "Europe",
  NA: "North America",
  OC: "Oceania",
  SA: "South America",
};

export const COUNTRY_META: Record<string, CountryMeta> = {
  IN: {
    currency: "INR",
    callingCode: "+91",
    languages: "Hindi, English",
    continent: "AS",
  },
  US: {
    currency: "USD",
    callingCode: "+1",
    languages: "English",
    continent: "NA",
  },
  GB: {
    currency: "GBP",
    callingCode: "+44",
    languages: "English",
    continent: "EU",
  },
  CA: {
    currency: "CAD",
    callingCode: "+1",
    languages: "English, French",
    continent: "NA",
  },
  AU: {
    currency: "AUD",
    callingCode: "+61",
    languages: "English",
    continent: "OC",
  },
  NZ: {
    currency: "NZD",
    callingCode: "+64",
    languages: "English, Maori",
    continent: "OC",
  },
  DE: {
    currency: "EUR",
    callingCode: "+49",
    languages: "German",
    continent: "EU",
  },
  FR: {
    currency: "EUR",
    callingCode: "+33",
    languages: "French",
    continent: "EU",
  },
  ES: {
    currency: "EUR",
    callingCode: "+34",
    languages: "Spanish",
    continent: "EU",
  },
  IT: {
    currency: "EUR",
    callingCode: "+39",
    languages: "Italian",
    continent: "EU",
  },
  NL: {
    currency: "EUR",
    callingCode: "+31",
    languages: "Dutch",
    continent: "EU",
  },
  IE: {
    currency: "EUR",
    callingCode: "+353",
    languages: "Irish, English",
    continent: "EU",
  },
  PT: {
    currency: "EUR",
    callingCode: "+351",
    languages: "Portuguese",
    continent: "EU",
  },
  CH: {
    currency: "CHF",
    callingCode: "+41",
    languages: "German, French, Italian",
    continent: "EU",
  },
  SE: {
    currency: "SEK",
    callingCode: "+46",
    languages: "Swedish",
    continent: "EU",
  },
  NO: {
    currency: "NOK",
    callingCode: "+47",
    languages: "Norwegian",
    continent: "EU",
  },
  RU: {
    currency: "RUB",
    callingCode: "+7",
    languages: "Russian",
    continent: "EU",
  },
  JP: {
    currency: "JPY",
    callingCode: "+81",
    languages: "Japanese",
    continent: "AS",
  },
  CN: {
    currency: "CNY",
    callingCode: "+86",
    languages: "Chinese",
    continent: "AS",
  },
  KR: {
    currency: "KRW",
    callingCode: "+82",
    languages: "Korean",
    continent: "AS",
  },
  SG: {
    currency: "SGD",
    callingCode: "+65",
    languages: "English, Malay, Mandarin, Tamil",
    continent: "AS",
  },
  AE: {
    currency: "AED",
    callingCode: "+971",
    languages: "Arabic, English",
    continent: "AS",
  },
  SA: {
    currency: "SAR",
    callingCode: "+966",
    languages: "Arabic",
    continent: "AS",
  },
  PK: {
    currency: "PKR",
    callingCode: "+92",
    languages: "Urdu, English",
    continent: "AS",
  },
  BD: {
    currency: "BDT",
    callingCode: "+880",
    languages: "Bengali",
    continent: "AS",
  },
  LK: {
    currency: "LKR",
    callingCode: "+94",
    languages: "Sinhala, Tamil",
    continent: "AS",
  },
  NP: {
    currency: "NPR",
    callingCode: "+977",
    languages: "Nepali",
    continent: "AS",
  },
  ID: {
    currency: "IDR",
    callingCode: "+62",
    languages: "Indonesian",
    continent: "AS",
  },
  MY: {
    currency: "MYR",
    callingCode: "+60",
    languages: "Malay, English",
    continent: "AS",
  },
  TH: {
    currency: "THB",
    callingCode: "+66",
    languages: "Thai",
    continent: "AS",
  },
  PH: {
    currency: "PHP",
    callingCode: "+63",
    languages: "Filipino, English",
    continent: "AS",
  },
  VN: {
    currency: "VND",
    callingCode: "+84",
    languages: "Vietnamese",
    continent: "AS",
  },
  BR: {
    currency: "BRL",
    callingCode: "+55",
    languages: "Portuguese",
    continent: "SA",
  },
  AR: {
    currency: "ARS",
    callingCode: "+54",
    languages: "Spanish",
    continent: "SA",
  },
  MX: {
    currency: "MXN",
    callingCode: "+52",
    languages: "Spanish",
    continent: "NA",
  },
  ZA: {
    currency: "ZAR",
    callingCode: "+27",
    languages: "Zulu, Xhosa, Afrikaans, English",
    continent: "AF",
  },
  NG: {
    currency: "NGN",
    callingCode: "+234",
    languages: "English",
    continent: "AF",
  },
  KE: {
    currency: "KES",
    callingCode: "+254",
    languages: "Swahili, English",
    continent: "AF",
  },
  EG: {
    currency: "EGP",
    callingCode: "+20",
    languages: "Arabic",
    continent: "AF",
  },
};

const present = (v: unknown): v is string =>
  typeof v === "string" && v.trim() !== "" && v !== "—";

export interface RegionFields {
  currency: string;
  callingCode: string;
  languages: string;
  continent: string;
}

/** Merge provider values with the lookup table; '—' only if both are unavailable. */
export function resolveRegionFields(
  countryCode: string | undefined,
  provided: Partial<Record<keyof RegionFields, unknown>>,
): RegionFields {
  const meta = countryCode
    ? COUNTRY_META[countryCode.toUpperCase()]
    : undefined;
  const pick = (k: keyof RegionFields) =>
    present(provided[k]) ? (provided[k] as string) : (meta?.[k] ?? "—");
  return {
    currency: pick("currency"),
    callingCode: pick("callingCode"),
    languages: pick("languages"),
    continent: pick("continent"),
  };
}

export interface DetectedRegion {
  countryCode: string;
  country: string;
  city: string;
  currency: string;
}

/** Single IP-based region source shared by Home and Region Info. */
export async function fetchDetectedRegion(): Promise<DetectedRegion> {
  const attempts: (() => Promise<DetectedRegion | null>)[] = [
    async () => {
      const res = await fetch("https://ipapi.co/json/", {
        headers: { Accept: "application/json" },
      });
      if (!res.ok) return null;
      const j = await res.json();
      if (!j || j.error || !j.country_code) return null;
      return {
        countryCode: j.country_code,
        country: j.country_name ?? "",
        city: j.city ?? "",
        currency: j.currency ?? "",
      };
    },
    async () => {
      const res = await fetch("https://ipwho.is/", {
        headers: { Accept: "application/json" },
      });
      if (!res.ok) return null;
      const j = await res.json();
      if (!j || j.success === false || !j.country_code) return null;
      return {
        countryCode: j.country_code,
        country: j.country ?? "",
        city: j.city ?? "",
        currency: j.currency?.code ?? "",
      };
    },
  ];
  for (const attempt of attempts) {
    try {
      const r = await attempt();
      if (r) {
        const f = resolveRegionFields(r.countryCode, { currency: r.currency });
        return { ...r, currency: f.currency };
      }
    } catch {
      /* try next provider */
    }
  }
  throw new Error("Network request failed");
}
