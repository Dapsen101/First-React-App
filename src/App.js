import React from "react";
import { Navbar, Container, Nav, Card, Button } from "react-bootstrap";

function App() {
  return (
    <>
      <div className="App">

        <Navbar bg="dark" variant="dark" expand="lg">
          <Container>
            <Navbar.Brand href="#">My React App</Navbar.Brand>
            <Nav className="me-auto">
              <Nav.Link href="#">Home</Nav.Link>
              <Nav.Link href="#">About</Nav.Link>
              <Nav.Link href="#">Contact</Nav.Link>
            </Nav>
          </Container>
        </Navbar>

        <Container className="mt-4">
          
          <h1 className="text-center mb-4">Welcome to My First Project</h1>

          <div className="d-flex justify-content-around">

            <Card style={{ width: "18rem" }}>
              <Card.Body>
                <Card.Title>Card 1</Card.Title>
                <Card.Text>
                  This is the first card example.
                </Card.Text>
                <Button variant="primary">Learn More</Button>
              </Card.Body>
            </Card>

            <Card style={{ width: "18rem" }}>
              <Card.Body>
                <Card.Title>Card 2</Card.Title>
                <Card.Text>
                  This is the second card example.
                </Card.Text>
                <Button variant="success">Learn More</Button>
              </Card.Body>
            </Card>

            <Card style={{ width: "18rem" }}>
              <Card.Body>
                <Card.Title>Card 3</Card.Title>
                <Card.Text>
                  This is the third card example.
                </Card.Text>
                <Button variant="danger">Learn More</Button>
              </Card.Body>
            </Card>

          </div>
        </Container>

      </div>
    </>
  );
}

export default App;