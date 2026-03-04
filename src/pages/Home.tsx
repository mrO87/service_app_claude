// We need useNavigate to go to another page when a card is clicked
import { useNavigate } from 'react-router-dom'

// This is the shape of one intervention card
// TypeScript uses 'interface' to define what properties an object must have
interface Intervention {
  id: number
  customer: string
  city: string
  equipment: string
  problem: string
  type: 'Warm' | 'Montage' | 'Preventief'
  estimatedTime: string
  technicianInitials: string
}

// Mock data — later this comes from the database
// For now we hardcode it so we can build the UI first
const MOCK_INTERVENTIONS: Intervention[] = [
  {
    id: 1,
    customer: 'Rustoord Ennea',
    city: 'Sint Niklaas',
    equipment: 'Glazenwasser',
    problem: 'Vaat wordt niet proper',
    type: 'Warm',
    estimatedTime: '02:00',
    technicianInitials: 'OP',
  },
  {
    id: 2,
    customer: 'WZC Helianthus',
    city: 'Melle',
    equipment: 'Waterontharder combi oven',
    problem: 'Installatie waterontharder',
    type: 'Montage',
    estimatedTime: '01:00',
    technicianInitials: 'OP',
  },
  {
    id: 3,
    customer: 'WZC Helianthus',
    city: 'Melle',
    equipment: 'Combi oven',
    problem: 'Stoomt opnieuw niet',
    type: 'Warm',
    estimatedTime: '03:00',
    technicianInitials: 'JO',
  },
]

// Formats today's date in Dutch — "04 mrt. 2026"
// Intl.DateTimeFormat is built into JavaScript, no library needed
function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('nl-BE', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date)
}

// The tag color depends on the intervention type
function getTypeStyle(type: Intervention['type']): string {
  if (type === 'Warm') return 'bg-orange-400 text-white'
  if (type === 'Montage') return 'bg-gray-200 text-gray-700'
  return 'bg-blue-100 text-blue-700'
}

function Home() {
  // useNavigate gives us a function to navigate programmatically
  const navigate = useNavigate()

  // new Date() gets the current date and time
  const today = new Date()

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Header bar — dark background with logo */}
      <header className="bg-[#3d4449] px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* Logo: 4 x's in a 2x2 grid using CSS grid */}
          <svg width="26" height="26" viewBox="0 0 22 26" fill="none">
            <text x="0" y="13" fill="#f5a623" fontSize="14" fontWeight="bold">×</text>
            <text x="10" y="13" fill="#f5a623" fontSize="14" fontWeight="bold">×</text>
            <text x="0" y="25" fill="#f5a623" fontSize="14" fontWeight="bold">×</text>
            <text x="10" y="25" fill="#f5a623" fontSize="14" fontWeight="bold">×</text>
          </svg>
          <span className="text-white font-semibold text-lg">bossuyt</span>
        </div>

        {/* Technician avatar — orange circle with initials */}
        <div className="w-8 h-8 rounded-full bg-[#f5a623] flex items-center justify-center">
          <span className="text-white text-xs font-bold">OP</span>
        </div>
      </header>

      {/* Main content */}
      <main className="px-4 py-4">

        {/* Date + job count */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-gray-800 font-semibold text-lg">
            {formatDate(today)}
          </span>
          <span className="text-gray-500 text-sm">
            {MOCK_INTERVENTIONS.length}
          </span>
        </div>

        {/* List of intervention cards */}
        <div className="flex flex-col gap-3">
          {/* .map() loops over the array and returns a card for each item */}
          {MOCK_INTERVENTIONS.map((intervention) => (
            // key is required by React when rendering lists — it helps React track changes
            <div
              key={intervention.id}
              onClick={() => navigate(`/intervention/${intervention.id}`)}
              className="bg-white rounded-xl p-4 shadow-sm cursor-pointer active:opacity-70"
            >
              {/* Customer + city */}
              <div className="flex items-start justify-between mb-1">
                <div>
                  <span className="font-bold text-gray-900">
                    {intervention.customer}
                  </span>
                  <span className="text-gray-400"> · </span>
                  <span className="text-gray-500 text-sm">{intervention.city}</span>
                </div>
              </div>

              {/* Equipment + problem */}
              <p className="font-semibold text-gray-800 text-sm">{intervention.equipment}</p>
              <p className="text-gray-400 text-sm mb-3">{intervention.problem}</p>

              {/* Bottom row: type tag + time + avatar */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {/* Type badge */}
                  <span className={`text-xs px-3 py-1 rounded-full font-medium ${getTypeStyle(intervention.type)}`}>
                    {intervention.type}
                  </span>
                  {/* Estimated time */}
                  <span className="text-xs border border-gray-300 rounded px-2 py-1 text-gray-600">
                    {intervention.estimatedTime}
                  </span>
                </div>

                {/* Technician initials */}
                <div className="w-7 h-7 rounded-full bg-[#f5a623] flex items-center justify-center">
                  <span className="text-white text-xs font-bold">
                    {intervention.technicianInitials}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}

export default Home
