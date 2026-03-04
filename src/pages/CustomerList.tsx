import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

// TypeScript interface — defines the shape of a customer object
interface Customer {
  id: number
  name: string
  address: string
  city: string
  phone: string
  contact: string
}

// Mock data — later comes from the database
const MOCK_CUSTOMERS: Customer[] = [
  {
    id: 1,
    name: "Brasserie 't Kelderke",
    address: 'Grote Markt 15',
    city: 'Brussel',
    phone: '02 513 73 44',
    contact: 'Marc Devos',
  },
  {
    id: 2,
    name: 'Restaurant De Karmeliet',
    address: 'Langestraat 19',
    city: 'Brugge',
    phone: '050 33 82 59',
    contact: 'Lieve Claeys',
  },
  {
    id: 3,
    name: "Frituur 't Hoekje",
    address: 'Stationsstraat 42',
    city: 'Gent',
    phone: '09 225 43 10',
    contact: 'Johan Peeters',
  },
  {
    id: 4,
    name: 'Hotel Leopold',
    address: 'Wetstraat 35',
    city: 'Etterbeek',
    phone: '02 511 18 28',
    contact: 'Sophie Maes',
  },
  {
    id: 5,
    name: 'Bakkerij Van Damme',
    address: 'Kerkstraat 8',
    city: 'Antwerpen',
    phone: '03 226 14 55',
    contact: 'Dirk Van Damme',
  },
]

function CustomerList() {
  const navigate = useNavigate()

  // useState stores the current search text
  // When it changes, React re-renders the component automatically
  // searchText starts as an empty string ''
  const [searchText, setSearchText] = useState('')

  // Filter customers based on searchText
  // .filter() keeps only items where the function returns true
  // .toLowerCase() makes the search case-insensitive
  const filteredCustomers = MOCK_CUSTOMERS.filter((customer) =>
    customer.name.toLowerCase().includes(searchText.toLowerCase()) ||
    customer.city.toLowerCase().includes(searchText.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Header */}
      <header className="bg-[#3d4449] px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <text x="0" y="10" fill="#f5a623" fontSize="10" fontWeight="bold">×</text>
            <text x="12" y="10" fill="#f5a623" fontSize="10" fontWeight="bold">×</text>
            <text x="0" y="22" fill="#f5a623" fontSize="10" fontWeight="bold">×</text>
            <text x="12" y="22" fill="#f5a623" fontSize="10" fontWeight="bold">×</text>
          </svg>
          <span className="text-white font-semibold text-lg">bossuyt</span>
        </div>
        <span className="text-gray-400 text-sm">Klanten</span>
      </header>

      <main className="px-4 py-4">

        {/* Search bar */}
        {/* onChange fires every time the user types a character */}
        <input
          type="text"
          placeholder="Zoek klant (naam, stad...)"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="w-full bg-white rounded-xl px-4 py-3 text-gray-800 shadow-sm mb-4 outline-none border border-gray-200"
        />

        {/* Customer cards */}
        <div className="flex flex-col gap-3">
          {filteredCustomers.map((customer) => (
            <div
              key={customer.id}
              onClick={() => navigate(`/customers/${customer.id}`)}
              className="bg-white rounded-xl p-4 shadow-sm cursor-pointer active:opacity-70"
            >
              <p className="font-bold text-gray-900">{customer.name}</p>
              <p className="text-gray-500 text-sm">{customer.address}, {customer.city}</p>
              <div className="flex items-center justify-between mt-2">
                <p className="text-gray-400 text-sm">{customer.phone}</p>
                <p className="text-gray-400 text-sm">{customer.contact}</p>
              </div>
            </div>
          ))}

          {/* Show a message if no results found */}
          {filteredCustomers.length === 0 && (
            <p className="text-center text-gray-400 mt-8">Geen klanten gevonden</p>
          )}
        </div>
      </main>
    </div>
  )
}

export default CustomerList
