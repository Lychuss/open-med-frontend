// src/app/[services]/search/SearchContent.tsx
"use client";

import { useState, useEffect } from "react";

import Carousel from "../layout/carousel";
import Input  from "@/components/ui/input";

let services = [
  "Cardiology",
  "Dermatology",
  "Endocrinology",
  "Gastroenterology",
  "Hematology",
  "Infectious Disease",
  "Nephrology",
  "Neurology",
  "Oncology",
  "Ophthalmology",
  "Orthopedics",
  "Otolaryngology (ENT)",
  "Pediatrics",
  "Psychiatry",
  "Pulmonology",
  "Rheumatology",
  "Urology"
]

export default function SearchContent() {

  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const filteredServices = services.filter((s) =>
    s.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section className="flex flex-col w-full min-h-screen px-[1rem] py-[3rem] space-y-3 mt-[2rem]">
      <div className="relative inline-block items-center gap-1 mb-[2rem]">
        <Input className="w-full border rounded-lg px-[1rem] py-[0.5rem] text-black" placeholder={`Search for services...`} value={searchQuery}
          id="search" name="search" type="text" onChange={(e) => setSearchQuery(e.target.value)} />
        {searchQuery && <button className="absolute text-black right-0 top-1/5 px-[1rem] transparent cursor-pointer" onClick={() => {
          setSearchQuery("")
          setSelectedService(null)
        }}>x</button>}
        { /* Display filtered services in a dropdown */ }
        {filteredServices.length > 0 && searchQuery !== "" && (
          <ul className="absolute bg-white border rounded-lg mt-[0.5rem] w-full h-autoz-10 z-10">
            {filteredServices.map((s) => (
              <li key={s} className={`px-[1rem] py-[0.5rem] cursor-pointer text-black ${selectedService === s ? "bg-blue-100" : ""}`}
                onClick={() => setSelectedService(s)}>
                {s}
              </li>
            ))}
          </ul>
        )}
      </div>

      <Carousel className="flex flex-col items-center justify-center snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" 
        size="w-[300px]" height="h-[180px]" hidden="hidden" search={selectedService || undefined}/>

    </section>
  );
}