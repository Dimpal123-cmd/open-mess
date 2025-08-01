import React, { useEffect, useState } from "react";
import axios from "axios";
import { Container, Row, Col, Card, Image, Alert } from "react-bootstrap";
import { Link } from "react-router-dom";
import ClientMenu from "./ClientMenu";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://localhost:5000/show_orders");

      if (res.data.data === "Failed") {
        setIsLoggedIn(false);
        setOrders([]);
      } else {
        setOrders(res.data);
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <ClientMenu />
      <Container className="mt-5">
        <h2 className="mb-4">Your Orders</h2>

        {!isLoggedIn ? (
          <Alert variant="warning" className="text-center">
            Please <Link to="/login">log in</Link> to view your orders.
          </Alert>
        ) : orders.length === 0 ? (
          <div className="text-center py-5">
            <h5>You haven't placed any orders yet.</h5>
            <Link to="/client" className="btn btn-primary mt-3">
              Browse Food Items
            </Link>
          </div>
        ) : (
          orders.map((order, index) => (
            <Card className="mb-3 shadow-sm" key={order._id}>
              <Card.Body>
                <Row>
                  <Col md={2} className="text-center">
                    <Image
                      src={`http://localhost:5000/public/images/${order.image}`}
                      height="70"
                      width="70"
                      rounded
                    />
                  </Col>
                  <Col md={3}>
                    <h5>{order.foodname}</h5>
                    <small className="text-muted">{order.des}</small>
                  </Col>
                  <Col md={2} className="text-center">
                    <strong>Qty:</strong> {order.quantity}
                  </Col>
                  <Col md={2} className="text-center">
                    <strong>Price:</strong> ₹{parseFloat(order.price).toFixed(2)}
                  </Col>
                  <Col md={2} className="text-center">
                    <strong>Total:</strong>{" "}
                    ₹{(order.quantity * parseFloat(order.price)).toFixed(2)}
                  </Col>
                  <Col md={1} className="text-center">
                    <span className="badge bg-info">{order.status}</span>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          ))
        )}
      </Container>
    </>
  );
};

export default Orders;
