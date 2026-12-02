type Country = { iso: string; name: string };

const C: Record<string, Country> = {
  FRA: { iso: "fr", name: "France" },
  ARG: { iso: "ar", name: "Argentine" },
  GEO: { iso: "ge", name: "Géorgie" },
  FIJ: { iso: "fj", name: "Fidji" },
  FJI: { iso: "fj", name: "Fidji" },
  SAM: { iso: "ws", name: "Samoa" },
  SCO: { iso: "gb-sct", name: "Écosse" },
  ECO: { iso: "gb-sct", name: "Écosse" },
  ALL: { iso: "de", name: "Allemagne" },
  GER: { iso: "de", name: "Allemagne" },
  RSA: { iso: "za", name: "Afrique du Sud" },
  ITA: { iso: "it", name: "Italie" },
  RDC: { iso: "cd", name: "RD Congo" },
  TGA: { iso: "to", name: "Tonga" },
  TON: { iso: "to", name: "Tonga" },
  ENG: { iso: "gb-eng", name: "Angleterre" },
  POL: { iso: "pl", name: "Pologne" },
  ROM: { iso: "ro", name: "Roumanie" },
  ROU: { iso: "ro", name: "Roumanie" },
  ESP: { iso: "es", name: "Espagne" },
  NZL: { iso: "nz", name: "Nouvelle-Zélande" },
  URU: { iso: "uy", name: "Uruguay" },
  CMR: { iso: "cm", name: "Cameroun" },
  MOL: { iso: "md", name: "Moldavie" },
  AUS: { iso: "au", name: "Australie" },
  RUS: { iso: "ru", name: "Russie" },
  JAP: { iso: "jp", name: "Japon" },
  JPN: { iso: "jp", name: "Japon" },
  SEN: { iso: "sn", name: "Sénégal" },
  WAL: { iso: "gb-wls", name: "Pays de Galles" },
  MAR: { iso: "ma", name: "Maroc" },
  POR: { iso: "pt", name: "Portugal" },
  CHI: { iso: "cl", name: "Chili" },
  ZIM: { iso: "zw", name: "Zimbabwe" },
  USA: { iso: "us", name: "États-Unis" },
  BEL: { iso: "be", name: "Belgique" },
  IRL: { iso: "ie", name: "Irlande" },
  CAN: { iso: "ca", name: "Canada" },
  NAM: { iso: "na", name: "Namibie" },
  CIV: { iso: "ci", name: "Côte d'Ivoire" },
};

export function country(code: string): Country {
  return C[code] ?? { iso: "", name: code };
}

export function countryName(code: string): string {
  return country(code).name;
}
