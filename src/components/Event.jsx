import { Alert, Card, Col, Button } from "react-bootstrap";
import { useState, useEffect } from "react";


const Event = ({ event }) => {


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

                        <div className="d-flex gap-2">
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
                        </div>
                    </Card.Body>



                </Card>
            </Col>
        </>
    );
};

export default Event;