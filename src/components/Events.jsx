import { useEffect } from "react";
import { useState } from "react";
import { Alert, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import { getallEvents } from "../service/api";
import Event from "./Event";

const Events = () => {
    const [events, setEvents] = useState([]);
    const [showWelcome, setShowWelcome] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        setShowWelcome(true);

        const timer = setTimeout(() => {
            setShowWelcome(false);
        }, 3000);

        getallEvents()
            .then((res) => setEvents(res.data))
            .catch((err) => setError(err.message));

        return () => {
            clearTimeout(timer);
        };
    }, []);

    const handleDelete = (id) => {
        setEvents((prev) => prev.filter((e) => e.id !== id));
    };

   
    


  return (
    <div>
      {showWelcome && (
        <Alert variant="info" className="my-3">
          <Alert.Heading>Bienvenue !</Alert.Heading>
        </Alert>
      )}
      {error && <Alert variant="danger">{error}</Alert>}
      <div className="d-flex justify-content-between align-items-center my-3">
        <h1>Events</h1>
        <Link to="/add-event" className="btn btn-primary">Add Event</Link>
      </div>
      <Row className="g-3">
        {events.map((event) => (
          <Event key={event.id} event={event} onDelete={handleDelete} />
        ))}
      </Row>
    </div>
  );
};

export default Events;