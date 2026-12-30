"use client";

import { useState } from "react";
import { ChevronDown, SearchX } from "lucide-react";
import { locations, properties, propertyTypes } from "../lib/properties";
import { PropertyCard } from "./property-card";

const priceRanges = [
  { label: "Under AED 15M", min: 0, max: 15000000 },
  { label: "AED 15M–30M", min: 15000000, max: 30000000 },
  { label: "AED 30M and above", min: 30000000, max: Infinity },
];
const initialFilters = { location: "", type: "", price: "", beds: "" };
type Filters = typeof initialFilters;

export function CollectionFilters({ initialLocation }: { initialLocation: string }) {
  const [filters, setFilters] = useState<Filters>({ ...initialFilters, location: initialLocation });
  const range = filters.price === "" ? undefined : priceRanges[Number(filters.price)];
  const matches = properties.filter((property) =>
    (!filters.location || property.location === filters.location) &&
    (!filters.type || property.type === filters.type) &&
    (!range || (property.price >= range.min && property.price < range.max)) &&
    (!filters.beds || property.bedrooms >= Number(filters.beds)),
  );
  const fields: { name: keyof Filters; label: string; all: string; options: { label: string; value: string }[] }[] = [
    { name: "location", label: "Location", all: "All locations", options: locations.map((value) => ({ label: value, value })) },
    { name: "type", label: "Property type", all: "All types", options: propertyTypes.map((value) => ({ label: value, value })) },
    { name: "price", label: "Illustrative price range", all: "Any price", options: priceRanges.map(({ label }, index) => ({ label, value: String(index) })) },
    { name: "beds", label: "Bedrooms", all: "Any bedrooms", options: [3, 4, 5, 6].map((value) => ({ label: `${value}+ bedrooms`, value: String(value) })) },
  ];
  return <>
    <fieldset className="filters">
      <legend className="sr-only">Filter residences</legend>
      {fields.map(({ name, label, all, options }) => <label key={name} className="filter-label">
        {label}<span className="select-shell"><select value={filters[name]} onChange={(event) => setFilters({ ...filters, [name]: event.target.value })}>
          <option value="">{all}</option>
          {options.map(({ label, value }) => <option key={value} value={value}>{label}</option>)}
        </select><ChevronDown size={16} aria-hidden /></span>
      </label>)}
      <button type="button" className="reset-button" onClick={() => setFilters(initialFilters)} disabled={!Object.values(filters).some(Boolean)}>Clear filters</button>
    </fieldset>
    <p className="result-count" aria-live="polite">{matches.length} {matches.length === 1 ? "residence" : "residences"}</p>
    {matches.length ? <div className="property-grid">{matches.map((property) => <PropertyCard key={property.slug} property={property} description />)}</div> :
      <div className="empty-state"><SearchX size={28} aria-hidden /><h2>No residences match</h2><p>Try another location or adjust your price and bedroom filters.</p><button className="action action-solid" type="button" onClick={() => setFilters(initialFilters)}>Show all residences</button></div>}
  </>;
}
