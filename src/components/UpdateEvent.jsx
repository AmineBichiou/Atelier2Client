import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Alert, Button, Form, Spinner } from "react-bootstrap";
import { getallEvents, editEvent } from "../service/api";

const UpdateEvent = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        img: "",
        price: "",
        nbTickets: "",
        nbParticipants: "",
        like: false,
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [notFound, setNotFound] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        getallEvents(id)
            .then((res) => {
                if (!res.data || Object.keys(res.data).length === 0) {
                    setNotFound(true);
                } else {
                    setFormData(res.data);
                }
            })
            .catch(() => setNotFound(true))
            .finally(() => setLoading(false));
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSaving(true);
        setError(null);

        const updatedEvent = {
            ...formData,
            price: Number(formData.price),
            nbTickets: Number(formData.nbTickets),
            nbParticipants: Number(formData.nbParticipants),
        };

        editEvent(id, updatedEvent)
            .then(() => {
                setSuccess(true);
                setTimeout(() => navigate("/"), 1500);
            })
            .catch((err) => setError(err.message))
            .finally(() => setSaving(false));
    };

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
        <div className="mt-4" style={{ maxWidth: "600px", margin: "0 auto" }}>
            <Button variant="secondary" className="mb-3" onClick={() => navigate("/")}>
                &larr; Back to Events
            </Button>

            <h2>Update Event</h2>

            {success && (
                <Alert variant="success">Event updated successfully! Redirecting...</Alert>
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
                    />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>Image filename</Form.Label>
                    <Form.Control
                        type="text"
                        name="img"
                        value={formData.img}
                        onChange={handleChange}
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
                    />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>Number of Participants</Form.Label>
                    <Form.Control
                        type="number"
                        name="nbParticipants"
                        value={formData.nbParticipants}
                        onChange={handleChange}
                        required
                        min="0"
                    />
                </Form.Group>

                <Button type="submit" variant="warning" disabled={saving}>
                    {saving ? "Saving..." : "Update Event"}
                </Button>
            </Form>
        </div>
    );
};

export default UpdateEvent;
