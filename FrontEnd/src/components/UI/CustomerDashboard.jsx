import React from "react";

import { Container, Row, Col } from "reactstrap";
import Routers from "../../routers/Routers";

const CustomerDashboard = () => {
  return (
    <div>
      <Container className="dashboard">
        <Row>
          <Col>
            <h1>Welcome to the Customer Dashboard</h1>
            <div>
              <Routers />
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default CustomerDashboard;
