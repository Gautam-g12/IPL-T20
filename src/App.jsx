import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/navabar';
import Teams from './components/navPages/Teams';
import Home from './components/navPages/Home';
import PointsTable from './components/navPages/PointsTable'; 
import Playoffs from './components/connectors/Playoffs';
import Tickets from './components/navPages/Tickets';
import Schedule from './components/more/Schedule';
import Poll from './components/navPages/Poll';
import BatStats from './components/stats/BatStats';
import BowlStats from './components/stats/BowlStats';
import TeamStats from './components/stats/TeamStats';
import ATR from './components/stats/ATR';
import Auction from './components/more/Auction';
import Results from './components/more/Results';
import FAQs from './components/more/FAQs';
import Fantasy from './components/more/Fantasy';
import Shop from './components/more/Shop';
import LatestNews from './components/news/LatestNews';
import MatchReport from './components/news/MatchReport';
import PressRelease from './components/news/PressRelease';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <div>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/teams" element={<Teams />} />
          <Route path="/PointsTable" element={<PointsTable />} />
          <Route path="/Playoffs" element={<Playoffs />} />
          <Route path='/Tickets' element={<Tickets />} />
          <Route path="/Schedule" element={<Schedule />} />
          <Route path="/Poll" element={<Poll />} />
          <Route path="/BatStats" element={<BatStats />} />
          <Route path="/BowlStats" element={<BowlStats />} />
          <Route path="/TeamStats" element={<TeamStats />} />
          <Route path="/ATR" element={<ATR />} />
          <Route path="/Auction" element={<Auction />} />
          <Route path="/Results" element={<Results />} />
          <Route path="/FAQs" element={<FAQs />} />
          <Route path="/Fantasy" element={<Fantasy />} />
          <Route path="/Shop" element={<Shop />} />
          <Route path="/LatestNews" element={<LatestNews />} />
          <Route path="/MatchReport" element={<MatchReport />} />
          <Route path="/PressRelease" element={<PressRelease />} />
          <Route path="*" element={<h2 style={{ textAlign: 'center', marginTop: '50px' }}>404 - Page Not Found</h2>} />
          {/* Add more routes as needed */}
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;