import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Row, Col, Form, Button, Card, Alert } from 'react-bootstrap';
import GenMenu from './GenMenu';
import './Login.css'; // Import the new CSS file

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const navigate = useNavigate();

  const handleOnSubmit = async (e) => {
    e.preventDefault();

    try {
      let result = await fetch('http://localhost:5000/check_login', {
        method: "POST",
        body: JSON.stringify({ email, password }),
        headers: { 'Content-Type': 'application/json' }
      });

      result = await result.json();
      console.log(result);

      if (result == null) {
        setMsg("Invalid Email and/or Password");
      } else {
        let ut = result.usertype;
        if (ut === "admin") {
          navigate('/admin/adminhome', { replace: true });
        } else if (ut === "vendor") {
          navigate('/vendor/vendorhome', { replace: true });
        } else if(ut === "client") {
          navigate('/client/clienthome', {replace: true});
        } else {
          setMsg("Contact admin for access");
        }
      }
    } catch (error) {
      console.error(error);
      setMsg("Server error");
    }
  };

  return (
    <>
      
      <div className="login-container">
        {/* Background rotating element */}
        <div className="background-element"></div>
        
        <Container>
          <Row className="justify-content-center">
            <Col md={6}>
              <Card className="shadow-lg border-0">
                <Card.Body>
                  <div className="text-center mb-4">
                    <h2>Welcome Back</h2>
                    <p>Login to NightMess and order your favorites</p>
                  </div>

                  <Form onSubmit={handleOnSubmit}>
                    <Form.Group className="mb-3">
                      <Form.Label>Email address</Form.Label>
                      <Form.Control
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </Form.Group>

                    <Form.Group className="mb-4">
                      <Form.Label>Password</Form.Label>
                      <Form.Control
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                    </Form.Group>

                    <div className="d-grid">
                      <Button type="submit" variant="primary">
                        Login
                      </Button>
                    </div>
                  </Form>

                  {msg && (
                    <Alert
                      variant={msg.includes("Invalid") ? "danger" : "warning"}
                      className="mt-4 text-center"
                    >
                      {msg}
                    </Alert>
                  )}
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
}

export default Login;