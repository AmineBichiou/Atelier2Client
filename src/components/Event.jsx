import { Alert, Card, Col, Button } from "react-bootstrap";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { deleteEvent } from "../service/api";


const Event = ({ event, onDelete }) => {


    const navigate = useNavigate();
    const [like, setLike] = useState(event.like);
    const [showAlert, setShowAlert] = useState(false);
    const [nbTickets, setNbTickets] = useState(event.nbTickets);
    const [nbParticipants, setNbParticipants] = useState(event.nbParticipants);

    useEffect(() => {
        if (showAlert) {
            const timer = setTimeout(() => {
                setShowAlert(false);
            }, 2000);
            
            return () => clearTimeout(timer);
        }
    }, [showAlert]);

    const handleLike = () => {
        setLike(!like);
    }

    const buy = () => {
        if (nbTickets > 0) {
            setShowAlert(true);
            setNbTickets(nbTickets - 1);
            setNbParticipants(nbParticipants + 1);
        }
    }

    const handleDelete = () => {
        if (window.confirm(`Delete "${event.name}"?`)) {
            deleteEvent(event.id)
                .then(() => onDelete && onDelete(event.id))
                .catch((err) => alert("Delete failed: " + err.message));
        }
    }


    return (
        <>

            <Alert show={showAlert} variant="success" onClose={() => setShowAlert(false)} dismissible>
                You have booked an event
            </Alert>

            <Col>
                <Card style={{ width: '350px' }}>
                    <Card.Img
                        variant="top"
                        src={`/images/${event.img}`}
                        style={{ height: '320px' }}
                    />

                    <Card.Body >
                        <Card.Title>{event.name}</Card.Title>
                        <Card.Text>
                            {event.description}
                        </Card.Text>

                        <Card.Text>
                            Price: ${event.price}
                        </Card.Text>

                        <Card.Text>
                            nbTickets: {nbTickets}
                        </Card.Text>

                        <Card.Text>
                            nbParticipants: {nbParticipants}
                        </Card.Text>

                        <div className="d-flex flex-wrap gap-2">
                            <Button
                                variant={like ? "danger" : "primary"}
                                onClick={handleLike}
                            >
                                {like ? "Dislike" : "Like"}
                            </Button>

                            <Button 
                                variant="success"
                                onClick={buy}
                                disabled={nbTickets === 0}
                            >
                                {nbTickets === 0 ? "Sold Out" : "Book an event"}
                            </Button>

                            <Link
                                to={`/events/${event.id}`}
                                className="btn btn-outline-secondary"
                            >
                                Details
                            </Link>

                            <Button
                                variant="warning"
                                onClick={() => navigate(`/update-event/${event.id}`)}
                            >
                                Update Event
                            </Button>

                            <Button
                                variant="danger"
                                onClick={handleDelete}
                            >
                                Delete Event
                            </Button>
                        </div>
                    </Card.Body>



                </Card>
            </Col>
        </>
    );
};

export default Event;