import { BrowserRouter, Routes, Route } from 'react-router-dom'

// We import the pages we just created
import Home from './pages/Home'
import CustomerList from './pages/CustomerList'
import CustomerDetail from './pages/CustomerDetail'

function App() {
  return (
    // BrowserRouter enables URL-based navigation
    <BrowserRouter>
      {/* Routes looks at the current URL and renders the matching Route */}
      <Routes>
        {/* path="/" means the root URL — shows Home component */}
        <Route path="/" element={<Home />} />

        {/* /customers shows the full customer list */}
        <Route path="/customers" element={<CustomerList />} />

        {/* :id is dynamic — /customers/1, /customers/42, etc */}
        <Route path="/customers/:id" element={<CustomerDetail />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
