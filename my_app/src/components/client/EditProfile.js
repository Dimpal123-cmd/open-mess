import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import MedMenu from "./ClientMenu";
import { Container, Row, Col, Form, Button, Alert } from "react-bootstrap";
import "../css/EditProfileC.css"; // Import your CSS file

function EditProfile() {
    let history = useNavigate();
    const { id } = useParams();
    
    // Add theme state (you can also get this from a context or parent component)
    const [isDark, setIsDark] = useState(true);

    const [name, setName] = useState("");
    const [contact, setContact] = useState("");
    const [result, setResult] = useState("");

    useEffect(
        () => {
            console.log(id);
            displayClient();
        },
        []
    )

    const displayClient = async (e) => {
        //e.preventDefault();
        let clientdata = await axios.get("http://localhost:5000/get_client");
        console.log("clientdata: ", clientdata.data);
        const client = clientdata.data;
        if (client) {
            setName(client.clientname);
            setContact(client.client_contact);
        }
        else {
            setResult("Data Not Found")
        }
    };

    const handleOnSubmit = async (e) => {
        e.preventDefault();
        let result = await fetch(
            'http://localhost:5000/update_client_profile', {
            method: "post",
            body: JSON.stringify({ name, contact }),
            headers: {
                'Content-Type': 'application/json'
            }
        });
        result = await result.json();
        console.log(result);

        if (result) {
            setResult("Data Updated successfully!");
            setName(name);
            setContact(contact);
        }
        else {
            setResult("Data cannot be changed");
        }
    };

    return (
        <>
            <MedMenu />
            <div className={`edit-profile-container ${isDark ? 'dark' : 'light'}`}>
                {/* Background Elements */}
                <div className="profile-bg-element-1"></div>
                <div className="profile-bg-element-2"></div>
                <div className="profile-bg-element-3"></div>
                
                <Container className="profile-content-wrapper">
                    <Row className="justify-content-center">
                        <Col md={8} lg={6}>
                            <h4 className="profile-title">Edit Profile</h4>
                            <Form 
                                onSubmit={handleOnSubmit} 
                                className="profile-form-card p-4"
                            >
                                <Form.Group className="profile-form-group">
                                    <Form.Label className="profile-form-label">Name</Form.Label>
                                    <Form.Control
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Enter your name"
                                        className="profile-form-control"
                                    />
                                </Form.Group>
                                <Form.Group className="profile-form-group">
                                    <Form.Label className="profile-form-label">Contact</Form.Label>
                                    <Form.Control
                                        type="text"
                                        value={contact}
                                        onChange={(e) => setContact(e.target.value)}
                                        placeholder="Enter contact number"
                                        className="profile-form-control"
                                    />
                                </Form.Group>
                                <div className="d-grid">
                                    <Button 
                                        type="submit" 
                                        className="profile-submit-btn"
                                    >
                                        Update Profile
                                    </Button>
                                </div>
                            </Form>
                            {result && (
                                <Alert 
                                    className={`profile-alert mt-4 ${result.includes("successfully") ? "alert-success" : "alert-danger"}`}
                                >
                                    {result}
                                </Alert>
                            )}
                        </Col>
                    </Row>
                </Container>
            </div>
        </>
    );
}

export default EditProfile;