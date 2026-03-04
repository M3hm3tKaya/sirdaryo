export const SITE_NAME = "Sirdaryo";
export const SITE_URL = "https://www.sirdaryo.com";
export const COMPANY_FULL_NAME =
  "Sirdaryo Danışmanlık ve Bilişim Hizmetleri A.Ş.";

export const NAV_ITEMS = [
  { key: "home", href: "/" },
  { key: "services", href: "/services" },
  { key: "about", href: "/about" },
  { key: "career", href: "/career" },
  { key: "contact", href: "/contact" },
] as const;

export const CLIENT_LOGOS = [
  { name: "TechCorp", width: 120 },
  { name: "InnoSoft", width: 110 },
  { name: "DataFlow", width: 130 },
  { name: "CloudNine", width: 120 },
  { name: "SecureNet", width: 115 },
  { name: "SmartSys", width: 125 },
  { name: "DigiWave", width: 120 },
  { name: "NetPrime", width: 110 },
] as const;

export const CONTACT_INFO = {
  mainOffice: {
    address:
      "Poligon Cad., Buyaka 2 Sitesi 3. Blok Apt. No: 8C/1, 34771 Ümraniye/İstanbul",
  },
  contactOffice: {
    address:
      "Barbaros Mh. Mustafa Pehlivan Sk. 1/2, 34662 Üsküdar/İstanbul",
  },
  phones: ["+90 536 451 66 33", "+90 532 657 78 18"],
  email: "bilgi@sirdaryo.com",
  hours: "Pazartesi-Cuma, 8:00-18:00",
} as const;
