"use client"

import { useState } from "react"

type Selections = {
  years: string[]
  months: string[]
  countries: string[]
  cities: string[]
  mediums: string[]
  tags: string[]
}

type SearchResult = {
  id: number
  title: string
  date: string
  location: string
  medium: string
}

export default function ArchiveFilter() {
  const [activeMode, setActiveMode] = useState<"FILTERS" | "SEARCH" | "MAP" | "TIMELINE">("FILTERS")
  const [isYearExpanded, setIsYearExpanded] = useState(false)
  const [isMonthExpanded, setIsMonthExpanded] = useState(false)
  const [isCountryExpanded, setIsCountryExpanded] = useState(false)
  const [isCityExpanded, setIsCityExpanded] = useState(false)
  const [isMediumExpanded, setIsMediumExpanded] = useState(true)
  const [isTagsExpanded, setIsTagsExpanded] = useState(false)
  const [viewMode, setViewMode] = useState<"GRID" | "SLIDESHOW" | "MAP" | "GRAPH" | "TIMELINE">("GRID")

  const [searchQuery, setSearchQuery] = useState("")

  const searchResults: SearchResult[] = searchQuery
    ? [
        { id: 1, title: "Mirrorsharpns Watching", date: "2022-2023", location: "New York", medium: "photography" },
        { id: 2, title: "Temporal Fragments", date: "2023-2024", location: "London", medium: "video" },
        { id: 3, title: "Memory Traces", date: "2024-2025", location: "Berlin", medium: "mixed media" },
      ]
    : []

  const [selections, setSelections] = useState<Selections>({
    years: [],
    months: [],
    countries: [],
    cities: [],
    mediums: ["photography"],
    tags: [],
  })

  const years = ["2025", "2024", "2023", "2022"]
  const countries = ["United States", "United Kingdom", "Germany", "France", "Japan"]
  const cities = ["New York", "London", "Berlin", "Paris", "Tokyo"]
  const mediums = [
    "mixed media",
    "new media",
    "performance",
    "photography",
    "sculpture",
    "social practice",
    "time based",
    "video",
  ]
  const tags = ["attention", "emmory", "idlness", "memory", "consciousness"]

  const toggleSelection = (category: keyof Selections, item: string) => {
    setSelections((prev) => {
      const current = prev[category]
      if (current.includes(item)) {
        return { ...prev, [category]: current.filter((i) => i !== item) }
      } else {
        return { ...prev, [category]: [...current, item] }
      }
    })
  }

  const totalSelections = Object.values(selections).flat().length
  const hasSelections = totalSelections > 0

  const generateDescription = () => {
    const parts: string[] = []

    if (selections.years.length > 0) {
      const sortedYears = [...selections.years].sort()
      if (sortedYears.length === 1) {
        parts.push(`from ${sortedYears[0]}`)
      } else {
        parts.push(`ranging from ${sortedYears[0]} to ${sortedYears[sortedYears.length - 1]}`)
      }
    }

    if (selections.tags.length > 0) {
      const tagsList = selections.tags.join(", ")
      parts.push(`covering various tags such as ${tagsList}`)
    }

    if (selections.countries.length > 0 || selections.cities.length > 0) {
      const locations = [...selections.countries, ...selections.cities]
      if (locations.length === 1) {
        parts.push(`in ${locations[0]}`)
      } else {
        parts.push(`across locations including ${locations.join(", ")}`)
      }
    }

    if (selections.mediums.length > 0) {
      if (selections.mediums.length === 1) {
        parts.push(`featuring ${selections.mediums[0]}`)
      } else {
        parts.push(`featuring ${selections.mediums.join(", ")}`)
      }
    }

    if (parts.length === 0) {
      return "Select filters to refine your archive search"
    }

    return "A selection " + parts.join(" ")
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-20">
      {/* Container with fixed width that always reserves space for both boxes */}
      <div className="relative" style={{ width: "1008px" }}>
        {/* Left box - always stays at left: 0 */}
        <div className="absolute left-0 top-0" style={{ width: "580px" }}>
          <nav className="mb-2 bg-white px-3 py-1.5 w-fit">
            <div className="flex gap-2 text-xs font-mono">
              <a href="#" className="hover:underline" onClick={() => setActiveMode("FILTERS")}>
                FILTERS
              </a>
              <span>|</span>
              <a href="#" className="hover:underline" onClick={() => setActiveMode("SEARCH")}>
                SEARCH
              </a>
              <span>|</span>
              <a href="#" className="hover:underline" onClick={() => setActiveMode("MAP")}>
                MAP
              </a>
              <span>|</span>
              <a href="#" className="hover:underline" onClick={() => setActiveMode("TIMELINE")}>
                TIMELINE
              </a>
              <span>|</span>
              <a href="#" className="hover:underline">
                GRAPH
              </a>
            </div>
          </nav>

          {activeMode === "FILTERS" ? (
            <div className="border border-black bg-white">
              {/* First Row: YEAR, COUNTRY, MEDIUM, TAGS, CONTEXT */}
              <div className="grid grid-cols-5 border-b border-black">
                <div
                  className="border-r border-black px-3 py-2 font-mono text-xs cursor-pointer hover:bg-gray-50"
                  onClick={() => setIsYearExpanded(!isYearExpanded)}
                >
                  YEAR{selections.years.length > 0 ? ` (${selections.years.length})` : ""}
                </div>
                <div
                  className="border-r border-black px-3 py-2 font-mono text-xs cursor-pointer hover:bg-gray-50"
                  onClick={() => setIsCountryExpanded(!isCountryExpanded)}
                >
                  COUNTRY{selections.countries.length > 0 ? ` (${selections.countries.length})` : ""}
                </div>
                <div
                  className="border-r border-black px-3 py-2 font-mono text-xs cursor-pointer hover:bg-gray-50"
                  onClick={() => setIsMediumExpanded(!isMediumExpanded)}
                >
                  MEDIUM{selections.mediums.length > 0 ? ` (${selections.mediums.length})` : ""}
                </div>
                <div
                  className="border-r border-black px-3 py-2 font-mono text-xs cursor-pointer hover:bg-gray-50"
                  onClick={() => setIsTagsExpanded(!isTagsExpanded)}
                >
                  TAGS{selections.tags.length > 0 ? ` (${selections.tags.length})` : ""}
                </div>
                <div className="px-3 py-2 font-mono text-xs">CONTEXT</div>
              </div>

              {/* Second Row: MONTH, CITY, empty cells */}
              <div className="grid grid-cols-5">
                <div
                  className="border-r border-black px-3 py-2 font-mono text-xs cursor-pointer hover:bg-gray-50"
                  onClick={() => setIsMonthExpanded(!isMonthExpanded)}
                >
                  MONTH{selections.months.length > 0 ? ` (${selections.months.length})` : ""}
                </div>
                <div
                  className="border-r border-black px-3 py-2 font-mono text-xs cursor-pointer hover:bg-gray-50"
                  onClick={() => setIsCityExpanded(!isCityExpanded)}
                >
                  CITY{selections.cities.length > 0 ? ` (${selections.cities.length})` : ""}
                </div>
                <div className="border-r border-black"></div>
                <div className="border-r border-black"></div>
                <div></div>
              </div>

              {/* Expanded Content */}
              {(isYearExpanded ||
                isMonthExpanded ||
                isCountryExpanded ||
                isCityExpanded ||
                isMediumExpanded ||
                isTagsExpanded) && (
                <div className="grid grid-cols-5">
                  {/* Year/Month Column */}
                  <div className="border-r border-black">
                    {isYearExpanded && (
                      <div className="border-t border-black">
                        {years.map((year) => (
                          <div
                            key={year}
                            onClick={() => toggleSelection("years", year)}
                            className={`px-3 py-1 text-xs font-mono cursor-pointer ${
                              selections.years.includes(year) ? "bg-black text-white" : "hover:bg-gray-100"
                            }`}
                          >
                            {year}
                          </div>
                        ))}
                      </div>
                    )}
                    {isMonthExpanded && (
                      <div className="border-t border-black">
                        {Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, "0")).map((month) => (
                          <div
                            key={month}
                            onClick={() => toggleSelection("months", month)}
                            className={`px-3 py-1 text-xs font-mono cursor-pointer ${
                              selections.months.includes(month) ? "bg-black text-white" : "hover:bg-gray-100"
                            }`}
                          >
                            {month}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Country/City Column */}
                  <div className="border-r border-black">
                    {isCountryExpanded && (
                      <div className="border-t border-black">
                        {countries.map((country) => (
                          <div
                            key={country}
                            onClick={() => toggleSelection("countries", country)}
                            className={`px-3 py-1 text-xs font-mono cursor-pointer ${
                              selections.countries.includes(country) ? "bg-black text-white" : "hover:bg-gray-100"
                            }`}
                          >
                            {country}
                          </div>
                        ))}
                      </div>
                    )}
                    {isCityExpanded && (
                      <div className="border-t border-black">
                        {cities.map((city) => (
                          <div
                            key={city}
                            onClick={() => toggleSelection("cities", city)}
                            className={`px-3 py-1 text-xs font-mono cursor-pointer ${
                              selections.cities.includes(city) ? "bg-black text-white" : "hover:bg-gray-100"
                            }`}
                          >
                            {city}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Medium Column */}
                  <div className="border-r border-black">
                    {isMediumExpanded && (
                      <div className="border-t border-black">
                        {mediums.map((medium) => (
                          <div
                            key={medium}
                            onClick={() => toggleSelection("mediums", medium)}
                            className={`px-3 py-1 text-xs font-mono cursor-pointer ${
                              selections.mediums.includes(medium) ? "bg-black text-white" : "hover:bg-gray-100"
                            }`}
                          >
                            {medium}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Tags Column */}
                  <div className="border-r border-black">
                    {isTagsExpanded && (
                      <div className="border-t border-black">
                        {tags.map((tag) => (
                          <div
                            key={tag}
                            onClick={() => toggleSelection("tags", tag)}
                            className={`px-3 py-1 text-xs font-mono cursor-pointer ${
                              selections.tags.includes(tag) ? "bg-black text-white" : "hover:bg-gray-100"
                            }`}
                          >
                            {tag}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* CONTEXT Column */}
                  <div></div>
                </div>
              )}
            </div>
          ) : activeMode === "SEARCH" ? (
            <div className="border border-black bg-white w-[580px] flex flex-col">
              <div className="border-b border-black p-3">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full text-xs font-mono focus:outline-none"
                  placeholder="Search archive..."
                />
              </div>
              {searchResults.length > 0 && (
                <div className="overflow-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b border-black">
                        <th className="text-left px-3 py-2 font-mono font-normal">TITLE</th>
                        <th className="text-left px-3 py-2 font-mono font-normal">DATE</th>
                        <th className="text-left px-3 py-2 font-mono font-normal">LOCATION</th>
                        <th className="text-left px-3 py-2 font-mono font-normal">MEDIUM</th>
                      </tr>
                    </thead>
                    <tbody>
                      {searchResults.map((result) => (
                        <tr key={result.id} className="border-b border-gray-300 hover:bg-gray-50 cursor-pointer">
                          <td className="px-3 py-2">{result.title}</td>
                          <td className="px-3 py-2">{result.date}</td>
                          <td className="px-3 py-2">{result.location}</td>
                          <td className="px-3 py-2">{result.medium}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ) : (
            <div className="border border-black bg-white w-[580px] h-[400px] flex items-center justify-center">
              <div className="text-xs font-mono text-gray-400">{activeMode} VIEW</div>
            </div>
          )}
        </div>

        {/* Right sidebar - appears at right side when there are selections */}
        {hasSelections && (
          <div className="absolute top-0" style={{ left: "628px", width: "380px" }}>
            <div className="h-[400px] border border-black flex flex-col bg-white overflow-hidden">
              {/* Thumbnail Grid */}
              <div className="p-6 flex-shrink-0 overflow-auto">
                <div className="grid grid-cols-4 gap-2 mb-6">
                  {Array.from({ length: 16 }).map((_, i) => (
                    <div key={i} className="w-12 h-12 border border-gray-400" />
                  ))}
                </div>

                <div className="space-y-3 text-xs text-gray-700">
                  <p className="leading-relaxed">{generateDescription()}</p>

                  <div className="space-y-0.5">
                    {(selections.years.length > 0 || selections.months.length > 0) && (
                      <div>
                        Dates:{" "}
                        {selections.years.length > 0
                          ? selections.years.sort().join(", ")
                          : selections.months.map((m) => `Month ${m}`).join(", ")}
                      </div>
                    )}
                    {selections.tags.length > 0 && <div>Tags: {selections.tags.join(", ")}</div>}
                    {(selections.countries.length > 0 || selections.cities.length > 0) && (
                      <div>Locations: {[...selections.countries, ...selections.cities].join(", ")}</div>
                    )}
                    {selections.mediums.length > 0 && <div>Mediums: {selections.mediums.join(", ")}</div>}
                  </div>
                </div>
              </div>

              {/* Grid Link */}
              <div className="mt-auto p-4 text-right flex-shrink-0">
                <button
                  onClick={() => {
                    const modes: Array<"GRID" | "SLIDESHOW" | "MAP" | "GRAPH" | "TIMELINE"> = [
                      "GRID",
                      "SLIDESHOW",
                      "MAP",
                      "GRAPH",
                      "TIMELINE",
                    ]
                    const currentIndex = modes.indexOf(viewMode)
                    const nextIndex = (currentIndex + 1) % modes.length
                    setViewMode(modes[nextIndex])
                  }}
                  className="font-mono text-xs hover:underline"
                >
                  {viewMode} →
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
