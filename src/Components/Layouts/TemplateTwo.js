import { Outlet } from "react-router-dom";
import { Container, Row } from "react-bootstrap";

//import Col from "react-bootstrap/Col";
const TemplateTwo = () => {
  return (
    <Container className="p-3">
      <Row>
        <Outlet></Outlet>
      </Row>
    </Container>
  );
};

export default TemplateTwo;
