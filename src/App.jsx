import React from 'react'
import {Routes,Route} from 'react-router-dom'
import Home from './pages/Home';
import Navbar from './components/Navbar';
import ContactUs from './pages/ContactUs';
import About from './components/About';
import Aboutus from './pages/Aboutus';
import Gallery from './pages/Gallery';
import Tabletoppage from './pages/Tabletoppage';
import Platform from './pages/platform';
import Hanging from './pages/Hanging';
import Crane from './pages/Crane';
import Gold from './pages/Gold';
import Baby from './pages/Baby';
import Pitless from './pages/Pitless';
import Pittype from './pages/Pittype';
import Concrete from './pages/Concrete';
import RoadWeight from './pages/RoadWeight';
import RailWeight from './pages/RailWeight';
import Weighting from './pages/Weighting';
import Land from './pages/Land';
import Indicator from './pages/Indicator';
import Analytical from './pages/Analytical';
import Personal from './pages/Personal';
import TestandMeasurement from './pages/TestandMeasurement';
function App(){
  return <Routes>
          <Route path="/" element={<Home />} />
          {/* All Other Routes */}
      <Route
        path="/about"
        element={
          
        <Aboutus />
        }
      />
      <Route
        path="/contact"
        element={
           < ContactUs />
        }
      />
      <Route
        path="/tabletop"
        element={
        <Tabletoppage />
        }
      />
      <Route
        path="/platform"
        element={
          <Platform />
        }
      />
      <Route
        path="/hanging"
        element={
          <Hanging />
        }
      />
      <Route
        path="/crane"
        element={
          <Crane />
        }
      />
      <Route
        path="/gold"
        element={
         <Gold />
        }
      />
      <Route
        path="/baby"
        element={
          <Baby />
        }
      />
      <Route
        path="/personal"
        element={
          <Personal />
        }
      />
      <Route
        path="/test"
        element={
          <TestandMeasurement />
        }
      />
      <Route
        path="/pitless"
        element={
          <Pitless />
        }
      />
      <Route
        path="/pitType"
        element={
          <Pittype />
        }
      />
      <Route
        path="/concrete"
        element={
          <Concrete />
        }
      />
      <Route
        path="/road"
        element={
        <RoadWeight />
        }
      />
      <Route
        path="/rail"
        element={
          <RailWeight />
        }
      />
      <Route
        path="/weightingSystems"
        element={
          <Weighting />
        }
      />
      <Route
        path="/landCells"
        element={
          <Land />
        }
      />
      <Route
        path="/weightingIndicator"
        element={
         <Indicator />
        }
      />
      <Route
        path="/analytical"
        element={
          <Analytical />
        }
      />
      <Route
        path="/Galleryphoto"
        element={
          <Gallery />
        }
      />
      <Route
        path="/Galleryvideo"
        element={
          <div className="min-h-screen w-screen bg-black">
            <Navbar />
            <h1 className="text-center text-4xl font-bold text-white">
              Galleryvideo
            </h1>
          </div>
        }
      />
  </Routes>
}

export default App;