import React from "react";
import { Container, Card } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import ProductName from "./components/Name";
import ProductPrice from "./components/Price";
import ProductDescription from "./components/Description";
import ProductImage from "./components/Image";

// Main App component
function App() {
  const firstName = "Peter"; // Replace with your first name or leave empty to test "Hello, there!"

  return (
    <>
      <Container className="mt-5">
        <Card className="shadow-lg product-card center">
          <Card.Body>
            <ProductImage />
            <Card.Title>
              <ProductName />
            </Card.Title>
            <Card.Text>
              <ProductPrice />
            </Card.Text>
            <Card.Text>
              <ProductDescription />
            </Card.Text>
          </Card.Body>
        </Card>
        <div className="mt-4 text-center">
          <h4>{firstName ? `Hello, ${firstName}!` : "Hello, there!"}</h4>
          {firstName && (
            <img
              src="https://via.placeholder.com/150/00f/fff.png?text=Welcome"
              alt="Welcome"
              className="welcome-image mt-2"
            />
          )}
        </div>
      </Container>
    </>
  );
}

export default App;
