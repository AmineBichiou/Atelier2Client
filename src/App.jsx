import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Events from './components/Events';
import EventDetails from './components/EventDetails';
import AddEvent from './components/AddEvent';
import UpdateEvent from './components/UpdateEvent';
import 'bootstrap/dist/css/bootstrap.min.css';

function App(props) {
  return (
    <BrowserRouter>
      <div className="container">
        <Routes>
          <Route path="/" element={<Events />} />
          <Route path="/events/:id" element={<EventDetails />} />
          <Route path="/add-event" element={<AddEvent />} />
          <Route path="/update-event/:id" element={<UpdateEvent />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
