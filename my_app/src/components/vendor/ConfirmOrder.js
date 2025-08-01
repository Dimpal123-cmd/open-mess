import React, { useEffect, useState } from "react";
import axios from "axios";
import { Container, Row, Col, Card, Button, Image, Alert } from "react-bootstrap";
import VendorMenu from "./VendorMenu";

function ConfirmOrder() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://localhost:5000/show_orders_vendor");
      if (res.data.data === "Failed") {
        setError("Please log in to view orders.");
        setOrders([]);
      } else {
        setOrders(res.data);
      }
    } catch (err) {
      console.log(err);
      setError("Something went wrong while fetching orders.");
    }
  };

  const confirmOrder = async (orderId) => {
    try {
      await axios.put("http://localhost:5000/confirm_order_status", {
        id: orderId,
      });
      fetchOrders(); // refresh list after confirmation
    } catch (err) {
      console.log(err);
      setError("Failed to confirm order.");
    }
  };

  return (
    <>
    <VendorMenu/>
    <Container className="mt-5">
      <h2 className="mb-4">Pending Orders</h2>
      {error && <Alert variant="danger">{error}</Alert>}
      {orders.filter((order) => order.status === "Pending").length === 0 ? (
        <p>No pending orders found.</p>
      ) : (
        <Row>
          {orders
            .filter((order) => order.status === "Pending")
            .map((order) => (
              <Col md={6} lg={4} className="mb-4" key={order._id}>
                <Card className="shadow-sm">
                  <Card.Body>
                    <div className="d-flex align-items-center">
                      <Image
                        src={`http://localhost:5000/public/images/${order.image}`}
                        height="70"
                        width="70"
                        rounded
                      />
                      <div className="ms-3">
                        <h5 className="mb-0">{order.foodname}</h5>
                        <p className="small text-muted mb-1">
                          {order.des}
                        </p>
                        <p className="mb-1">
                          Price: ₹{order.price} x {order.quantity}
                        </p>
                        <p className="mb-1">Client: {order.client_email}</p>
                        <p className="text-warning">Status: {order.status}</p>
                      </div>
                    </div>
                    <Button
                      variant="success"
                      size="sm"
                      className="mt-3"
                      onClick={() => confirmOrder(order._id)}
                    >
                      Confirm Order
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
        </Row>
      )}
    </Container>
    </>
  );
}

export default ConfirmOrder;
