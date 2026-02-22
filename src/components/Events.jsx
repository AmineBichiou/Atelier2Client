import { useEffect } from "react";
import { useState } from "react";
import { Alert, Row } from "react-bootstrap";
import eventsData from "../data/events.json";
import Event from "./Event";

const Events = () => {
    const [events, setEvents] = useState([]);
    const [showWelcome, setShowWelcome] = useState(false);
    
    useEffect(() => {
        setEvents(eventsData);
        setShowWelcome(true);
        
        // Faire disparaître le message après 3 secondes
        const timer = setTimeout(() => {
            setShowWelcome(false);
        }, 3000);
        
        // Nettoyage au démontage
        return () => {
        clearTimeout(timer);
        };
    }, []);

   
    


  return (
    <div>
      {showWelcome && (
        <Alert variant="info" className="my-3">
          <Alert.Heading>Bienvenue !</Alert.Heading>
        </Alert>
      )}
    <h1>Events</h1>
    <Row className="g-3">
      {events.map((event, index) => (
        <Event key={index} event={event} />
      ))}
    </Row>
    </div>
  );
};

export default Events;