import { Check } from "lucide-react";

export type CountryOption = {
  value: string;
  label: string;
  dialCode: string;
  cca2?: string;
};


type CountryAPIResponse = {
  name?: { common?: string };
  cca2?: string;
  idd?: { root?: string; suffixes?: string[] };
};

export async function fetchCountries(): Promise<CountryOption[]> {
  const res = await fetch(
    "https://restcountries.com/v3.1/all?fields=name,cca2,idd"
  );
  if (!res.ok) throw new Error("Failed to fetch countries");

           const data: CountryAPIResponse[] = await res.json();

  const options: CountryOption[] = data
    .map((c) => ({
      value: c.name?.common ?? c.cca2 ?? "",

             label: c.name?.common ?? c.cca2 ?? "",
      dialCode: (c.idd?.root ?? "") + (c.idd?.suffixes?.[0] ?? ""),
      cca2: c.cca2 ?? "",
    }))
    .filter((c) => c.label); 


  options.sort((a: CountryOption, b: CountryOption) => a.label.localeCompare(b.label));

  return options;
}
