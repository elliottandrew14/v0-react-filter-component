"use client"

import { useState, useEffect } from "react"

type Selections = {
  years: string[]
  months: string[]
  countries: string[]
  states: string[]
  cities: string[]
  mediums: string[]
  formats: string[]
  tags: string[]
  contexts: string[]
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
  const [isStateExpanded, setIsStateExpanded] = useState(false)
  const [isCityExpanded, setIsCityExpanded] = useState(false)
  const [isMediumExpanded, setIsMediumExpanded] = useState(false)
  const [isFormatExpanded, setIsFormatExpanded] = useState(false)
  const [isTagsExpanded, setIsTagsExpanded] = useState(false)
  const [isContextExpanded, setIsContextExpanded] = useState(false)
  const [viewMode, setViewMode] = useState<"GRID" | "SLIDESHOW" | "MAP" | "GRAPH" | "TIMELINE">("GRID")

  const [searchQuery, setSearchQuery] = useState("")
  const [visibleBoxes, setVisibleBoxes] = useState(0)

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
    states: [],
    cities: [],
    mediums: [],
    formats: [],
    tags: [],
    contexts: [],
  })

  const years = ["2025", "2024", "2023", "2022"]
  const countries = ["United States", "United Kingdom", "Germany", "France", "Japan"]
  const states = ["New York", "California", "Texas", "Florida"]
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
  const formats = ["digital", "print", "installation", "projection"]
  const tags = ["attention", "emmory", "idlness", "memory", "consciousness"]
  const contexts = ["context1", "context2", "context3"]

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

  useEffect(() => {
    if (hasSelections && viewMode === "GRID") {
      setVisibleBoxes(0)
      const interval = setInterval(() => {
        setVisibleBoxes((prev) => {
          if (prev >= 16) {
            clearInterval(interval)
            return 16
          }
          return prev + 1
        })
      }, 50)
      return () => clearInterval(interval)
    }
  }, [hasSelections, viewMode])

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

    if (selections.contexts.length > 0) {
      if (selections.contexts.length === 1) {
        parts.push(`with context ${selections.contexts[0]}`)
      } else {
        parts.push(`with contexts ${selections.contexts.join(", ")}`)
      }
    }

    if (parts.length === 0) {
      return "Select filters to refine your archive search"
    }

    return "A selection " + parts.join(" ")
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-20">
      <div className="flex items-start gap-12">
        {/* Left box */}
        <div style={{ width: "580px", maxHeight: "400px" }}>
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

          {/* FILTERS MODE */}
          {activeMode === "FILTERS" && (
            <div className="flex overflow-auto" style={{ maxHeight: "400px" }}>
              {/* Column 1: YEAR / MONTH */}
              <div className="flex flex-col -mr-px" style={{ width: "20%" }}>
                <div
                  className="border border-black -mb-px px-3 py-2 font-mono text-xs cursor-pointer hover:bg-gray-50"
                  style={{ fontSize: "10px" }}
                  onClick={() => setIsYearExpanded(!isYearExpanded)}
                >
                  YEAR{selections.years.length > 0 ? ` (${selections.years.length})` : ""}
                </div>
                {isYearExpanded && (
                  <>
                    {years.map((year, index) => (
                      <div
                        key={year}
                        onClick={() => toggleSelection("years", year)}
                        className={`px-3 py-1 font-mono cursor-pointer ${
                          index === years.length - 1 ? "border-b border-black" : ""
                        } ${selections.years.includes(year) ? "bg-black text-white" : "hover:bg-gray-100"}`}
                        style={{ fontSize: "10px" }}
                      >
                        {year}
                      </div>
                    ))}
                  </>
                )}
                <div
                  className="border border-black -mb-px px-3 py-2 font-mono text-xs cursor-pointer hover:bg-gray-50"
                  style={{ fontSize: "10px" }}
                  onClick={() => setIsMonthExpanded(!isMonthExpanded)}
                >
                  MONTH{selections.months.length > 0 ? ` (${selections.months.length})` : ""}
                </div>
                {isMonthExpanded && (
                  <>
                    {Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, "0")).map((month, index) => (
                      <div
                        key={month}
                        onClick={() => toggleSelection("months", month)}
                        className={`px-3 py-1 font-mono cursor-pointer ${index === 11 ? "border-b border-black" : ""} ${
                          selections.months.includes(month) ? "bg-black text-white" : "hover:bg-gray-100"
                        }`}
                        style={{ fontSize: "10px" }}
                      >
                        {month}
                      </div>
                    ))}
                  </>
                )}
              </div>

              {/* Column 2: COUNTRY / STATE */}
              <div className="flex flex-col -ml-px -mr-px" style={{ width: "20%" }}>
                <div
                  className="border border-black -mb-px px-3 py-2 font-mono text-xs cursor-pointer hover:bg-gray-50"
                  style={{ fontSize: "10px" }}
                  onClick={() => setIsCountryExpanded(!isCountryExpanded)}
                >
                  COUNTRY{selections.countries.length > 0 ? ` (${selections.countries.length})` : ""}
                </div>
                {isCountryExpanded && (
                  <>
                    {countries.map((country, index) => (
                      <div
                        key={country}
                        onClick={() => toggleSelection("countries", country)}
                        className={`px-3 py-1 font-mono cursor-pointer ${
                          index === countries.length - 1 ? "border-b border-black" : ""
                        } ${selections.countries.includes(country) ? "bg-black text-white" : "hover:bg-gray-100"}`}
                        style={{ fontSize: "10px" }}
                      >
                        {country}
                      </div>
                    ))}
                  </>
                )}
                <div
                  className="border border-black -mb-px px-3 py-2 font-mono text-xs cursor-pointer hover:bg-gray-50"
                  style={{ fontSize: "10px" }}
                  onClick={() => setIsStateExpanded(!isStateExpanded)}
                >
                  STATE{selections.states.length > 0 ? ` (${selections.states.length})` : ""}
                </div>
                {isStateExpanded && (
                  <>
                    {states.map((state, index) => (
                      <div
                        key={state}
                        onClick={() => toggleSelection("states", state)}
                        className={`px-3 py-1 font-mono cursor-pointer ${
                          index === states.length - 1 ? "border-b border-black" : ""
                        } ${selections.states.includes(state) ? "bg-black text-white" : "hover:bg-gray-100"}`}
                        style={{ fontSize: "10px" }}
                      >
                        {state}
                      </div>
                    ))}
                  </>
                )}
              </div>

              {/* Column 3: MEDIUM / CITY */}
              <div className="flex flex-col -ml-px -mr-px" style={{ width: "20%" }}>
                <div
                  className="border border-black -mb-px px-3 py-2 font-mono text-xs cursor-pointer hover:bg-gray-50"
                  style={{ fontSize: "10px" }}
                  onClick={() => setIsMediumExpanded(!isMediumExpanded)}
                >
                  MEDIUM{selections.mediums.length > 0 ? ` (${selections.mediums.length})` : ""}
                </div>
                {isMediumExpanded && (
                  <>
                    {mediums.map((medium, index) => (
                      <div
                        key={medium}
                        onClick={() => toggleSelection("mediums", medium)}
                        className={`px-3 py-1 font-mono cursor-pointer ${
                          index === mediums.length - 1 ? "border-b border-black" : ""
                        } ${selections.mediums.includes(medium) ? "bg-black text-white" : "hover:bg-gray-100"}`}
                        style={{ fontSize: "10px" }}
                      >
                        {medium}
                      </div>
                    ))}
                  </>
                )}
                <div
                  className="border border-black -mb-px px-3 py-2 font-mono text-xs cursor-pointer hover:bg-gray-50"
                  style={{ fontSize: "10px" }}
                  onClick={() => setIsCityExpanded(!isCityExpanded)}
                >
                  CITY{selections.cities.length > 0 ? ` (${selections.cities.length})` : ""}
                </div>
                {isCityExpanded && (
                  <>
                    {cities.map((city, index) => (
                      <div
                        key={city}
                        onClick={() => toggleSelection("cities", city)}
                        className={`px-3 py-1 font-mono cursor-pointer ${
                          index === cities.length - 1 ? "border-b border-black" : ""
                        } ${selections.cities.includes(city) ? "bg-black text-white" : "hover:bg-gray-100"}`}
                        style={{ fontSize: "10px" }}
                      >
                        {city}
                      </div>
                    ))}
                  </>
                )}
              </div>

              {/* Column 4: TAGS / FORMAT */}
              <div className="flex flex-col -ml-px -mr-px" style={{ width: "20%" }}>
                <div
                  className="border border-black -mb-px px-3 py-2 font-mono text-xs cursor-pointer hover:bg-gray-50"
                  style={{ fontSize: "10px" }}
                  onClick={() => setIsTagsExpanded(!isTagsExpanded)}
                >
                  TAGS{selections.tags.length > 0 ? ` (${selections.tags.length})` : ""}
                </div>
                {isTagsExpanded && (
                  <>
                    {tags.map((tag, index) => (
                      <div
                        key={tag}
                        onClick={() => toggleSelection("tags", tag)}
                        className={`px-3 py-1 font-mono cursor-pointer ${
                          index === tags.length - 1 ? "border-b border-black" : ""
                        } ${selections.tags.includes(tag) ? "bg-black text-white" : "hover:bg-gray-100"}`}
                        style={{ fontSize: "10px" }}
                      >
                        {tag}
                      </div>
                    ))}
                  </>
                )}
                <div
                  className="border border-black -mb-px px-3 py-2 font-mono text-xs cursor-pointer hover:bg-gray-50"
                  style={{ fontSize: "10px" }}
                  onClick={() => setIsFormatExpanded(!isFormatExpanded)}
                >
                  FORMAT{selections.formats.length > 0 ? ` (${selections.formats.length})` : ""}
                </div>
                {isFormatExpanded && (
                  <>
                    {formats.map((format, index) => (
                      <div
                        key={format}
                        onClick={() => toggleSelection("formats", format)}
                        className={`px-3 py-1 font-mono cursor-pointer ${
                          index === formats.length - 1 ? "border-b border-black" : ""
                        } ${selections.formats.includes(format) ? "bg-black text-white" : "hover:bg-gray-100"}`}
                        style={{ fontSize: "10px" }}
                      >
                        {format}
                      </div>
                    ))}
                  </>
                )}
              </div>

              {/* Column 5: CONTEXT */}
              <div className="flex flex-col -ml-px" style={{ width: "20%" }}>
                <div
                  className="border border-black -mb-px px-3 py-2 font-mono text-xs cursor-pointer hover:bg-gray-50"
                  style={{ fontSize: "10px" }}
                  onClick={() => setIsContextExpanded(!isContextExpanded)}
                >
                  CONTEXT{selections.contexts.length > 0 ? ` (${selections.contexts.length})` : ""}
                </div>
                {isContextExpanded && (
                  <>
                    {contexts.map((context, index) => (
                      <div
                        key={context}
                        onClick={() => toggleSelection("contexts", context)}
                        className={`px-3 py-1 font-mono cursor-pointer ${
                          index === contexts.length - 1 ? "border-b border-black" : ""
                        } ${selections.contexts.includes(context) ? "bg-black text-white" : "hover:bg-gray-100"}`}
                        style={{ fontSize: "10px" }}
                      >
                        {context}
                      </div>
                    ))}
                  </>
                )}
              </div>
            </div>
          )}

          {activeMode === "SEARCH" && (
            <div className="border border-black bg-white w-[580px] flex flex-col" style={{ maxHeight: "400px" }}>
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
          )}

          {(activeMode === "MAP" || activeMode === "TIMELINE" || activeMode === "GRAPH") && (
            <div className="border border-black bg-white w-[580px] h-[400px] flex items-center justify-center">
              <div className="text-xs font-mono text-gray-400">{activeMode} VIEW</div>
            </div>
          )}
        </div>

        {/* Right box */}
        <div className="mt-9" style={{ width: "280px" }}>
          <div
            className={`h-[400px] flex flex-col bg-white overflow-hidden transition-opacity ${
              hasSelections ? "border border-black opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            <div className="h-1/2 border-b border-gray-300 flex items-center justify-center p-4">
              {viewMode === "GRID" && (
                <div className="grid grid-cols-4 gap-1">
                  {Array.from({ length: 16 }).map((_, i) => (
                    <div
                      key={i}
                      className={`w-8 h-8 border border-gray-400 transition-opacity duration-200 ${
                        i < visibleBoxes ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  ))}
                </div>
              )}
              {viewMode === "SLIDESHOW" && (
                <div className="relative w-full h-full border border-gray-400 flex items-center justify-center">
                  <div className="absolute left-2 text-xl cursor-pointer">←</div>
                  <div className="text-xs text-gray-400">SLIDE</div>
                  <div className="absolute right-2 text-xl cursor-pointer">→</div>
                </div>
              )}
              {viewMode === "MAP" && (
                <div className="w-full h-full border border-gray-400 flex items-center justify-center">
                  <div className="text-xs text-gray-400">MAP VIEW</div>
                </div>
              )}
              {viewMode === "GRAPH" && (
                <div className="w-full h-full border border-gray-400 flex items-center justify-center">
                  <div className="text-xs text-gray-400">GRAPH VIEW</div>
                </div>
              )}
              {viewMode === "TIMELINE" && (
                <div className="w-full h-full border border-gray-400 flex items-center justify-center p-4">
                  <div className="w-full h-1 bg-gray-300 relative">
                    <div className="absolute left-0 top-0 w-2 h-2 bg-black rounded-full -mt-0.5"></div>
                    <div className="absolute left-1/3 top-0 w-2 h-2 bg-black rounded-full -mt-0.5"></div>
                    <div className="absolute left-2/3 top-0 w-2 h-2 bg-black rounded-full -mt-0.5"></div>
                    <div className="absolute right-0 top-0 w-2 h-2 bg-black rounded-full -mt-0.5"></div>
                  </div>
                </div>
              )}
            </div>

            {/* Middle section with description and metadata */}
            <div className="flex-1 p-4 text-xs overflow-auto">
              <div className="space-y-3 text-gray-700">
                <p className="leading-relaxed">{generateDescription()}</p>

                <div className="space-y-0.5 font-mono" style={{ fontSize: "10px" }}>
                  {(selections.years.length > 0 || selections.months.length > 0) && (
                    <div>
                      Dates:{" "}
                      {selections.years.length > 0
                        ? selections.years.sort().join(", ")
                        : selections.months.map((m) => `Month ${m}`).join(", ")}
                    </div>
                  )}
                  {(selections.countries.length > 0 ||
                    selections.cities.length > 0 ||
                    selections.states.length > 0) && (
                    <div>
                      Location: {[...selections.countries, ...selections.states, ...selections.cities].join(", ")}
                    </div>
                  )}
                  {selections.tags.length > 0 && <div>Context: {selections.tags.join(", ")}</div>}
                  {selections.mediums.length > 0 && <div>Mediums: {selections.mediums.join(", ")}</div>}
                  {selections.formats.length > 0 && <div>Formats: {selections.formats.join(", ")}</div>}
                  {selections.contexts.length > 0 && <div>Contexts: {selections.contexts.join(", ")}</div>}
                </div>
              </div>
            </div>

            {/* Bottom section with view mode toggle and arrow */}
            <div className="border-t border-gray-300 p-3 flex items-center justify-between">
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
                {viewMode}
              </button>
              <button className="font-mono text-xs text-red-600 hover:underline">→</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
