import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Alert, Button, Form } from "react-bootstrap";
import { addEvent } from "../service/api";

const AddEvent = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        img: "",
        price: "",
        nbTickets: "",
        nbParticipants: 0,
        like: false,
    });

    const [success, setSuccess] = useState(false);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const eventToAdd = {
            ...formData,
            price: Number(formData.price),
            nbTickets: Number(formData.nbTickets),
            nbParticipants: Number(formData.nbParticipants),
        };

        addEvent(eventToAdd)
            .then(() => {
                setSuccess(true);
                setTimeout(() => navigate("/"), 1500);
            })
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    };

    return (
        <div className="mt-4" style={{ maxWidth: "600px", margin: "0 auto" }}>
            <Button variant="secondary" className="mb-3" onClick={() => navigate("/")}>
                &larr; Back to Events
            </Button>

            <h2>Add New Event</h2>

            {success && (
                <Alert variant="success">Event added successfully! Redirecting...</Alert>
            )}
            {error && <Alert variant="danger">{error}</Alert>}

            <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                    <Form.Label>Name</Form.Label>
                    <Form.Control
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Event name"
                    />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>Description</Form.Label>
                    <Form.Control
                        as="textarea"
                        rows={3}
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                        placeholder="Event description"
                    />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>Image filename</Form.Label>
                    <Form.Control
                        type="text"
                        name="img"
                        value={formData.img}
                        onChange={handleChange}
                        placeholder="e.g. event3.jpg"
                    />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>Price ($)</Form.Label>
                    <Form.Control
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        required
                        min="0"
                        placeholder="0"
                    />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>Number of Tickets</Form.Label>
                    <Form.Control
                        type="number"
                        name="nbTickets"
                        value={formData.nbTickets}
                        onChange={handleChange}
                        required
                        min="0"
                        placeholder="0"
                    />
                </Form.Group>

                <Button type="submit" variant="primary" disabled={loading}>
                    {loading ? "Adding..." : "Add Event"}
                </Button>
            </Form>
        </div>
    );
};

export default AddEvent;
