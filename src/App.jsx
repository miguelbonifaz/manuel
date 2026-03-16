import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import Metrics from './components/Metrics'
import SalesChart from './components/SalesChart'
import TopProducts from './components/TopProducts'
import Transactions from './components/Transactions'
import FooterInfo from './components/FooterInfo'

export default function App() {
  const [active, setActive] = useState('Panel general')

  return (
    <div className="app">
      <Sidebar active={active} onNav={setActive} />
      <div className="main">
        <Topbar />
        <div className="content">
          <Metrics />
          <div className="panels-row">
            <SalesChart />
            <TopProducts />
          </div>
          <Transactions />
          <FooterInfo />
        </div>
      </div>
    </div>
  )
}
