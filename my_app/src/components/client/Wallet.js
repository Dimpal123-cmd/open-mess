import { useState } from "react";
import { Container, Row, Col, Form, Button, Card, Alert } from "react-bootstrap";
import AdmMenu from "./ClientMenu";

function Wallet() {
  const [balance, setBalance] = useState(0);
  const [result, setResult] = useState("");

  const handleOnSubmit = async (e) => {
    e.preventDefault();
    let r = await fetch('http://localhost:5000/get_wallet', {
      method: "post",
      body: JSON.stringify({ balance }),
      headers: { 'Content-Type': 'application/json' }
    });
    r = await r.json();
    if (r) {
      setResult("Data saved successfully!");
      setBalance("");
    }
  };

  return (
    <>
      <AdmMenu />
      <Container className="py-5">
        <Row className="justify-content-center">
          <Col md={6}>
            <Card className="shadow-lg border-0 rounded-4">
              <Card.Body>
                <Card.Title className="text-center text-success mb-4 fw-bold">
                  Wallet
                </Card.Title>
                <Form onSubmit={handleOnSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label>Enter Balance</Form.Label>
                    <Form.Control
                      type="text"
                      value={balance}
                      onChange={(e) => setBalance(e.target.value)}
                      placeholder="Enter the amount"
                      required
                    />
                  </Form.Group>

                  <div className="d-grid">
                    <Button variant="success" type="submit" className="rounded-pill">
                      Submit
                    </Button>
                  </div>
                </Form>

                {result && (
                  <Alert variant="success" className="mt-4 text-center">
                    {result}
                  </Alert>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
}

export default Wallet;
