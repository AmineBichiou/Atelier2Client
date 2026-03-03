import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Alert, Button, Card, Spinner } from "react-bootstrap";
import { getallEvents } from "../service/api";

const EventDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [notFound, setNotFound] = useState(false);

    useEffect(() => {
        getallEvents(id)
            .then((res) => {
                if (!res.data || Object.keys(res.data).length === 0) {
                    setNotFound(true);
                } else {
                    setEvent(res.data);
                }
            })
            .catch(() => setNotFound(true))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) {
        return (
            <div className="d-flex justify-content-center mt-5">
                <Spinner animation="border" />
            </div>
        );
    }

    if (notFound) {
        return (
            <div className="mt-4">
                <Alert variant="danger">Event does not exist</Alert>
                <Button variant="secondary" onClick={() => navigate("/")}>
                    Back to Events
                </Button>
            </div>
        );
    }

    return (
        <div className="mt-4">
            <Button variant="secondary" className="mb-3" onClick={() => navigate("/")}>
                &larr; Back to Events
            </Button>
            <Card>
                <Card.Img
                    variant="top"
                    src={`/images/${event.img}`}
                    style={{ maxHeight: "400px", objectFit: "cover" }}
                />
                <Card.Body>
                    <Card.Title>{event.name}</Card.Title>
                    <Card.Text>{event.description}</Card.Text>
                    <Card.Text>
                        <strong>Price:</strong> ${event.price}
                    </Card.Text>
                    <Card.Text>
                        <strong>Tickets available:</strong> {event.nbTickets}
                    </Card.Text>
                    <Card.Text>
                        <strong>Participants:</strong> {event.nbParticipants}
                    </Card.Text>
                </Card.Body>
            </Card>
        </div>
    );
};

export default EventDetails;
