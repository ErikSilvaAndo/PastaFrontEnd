import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

export default function CompRB() {
  return (
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="holder.js/100px180" />
      <Card.Body>
        <Card.Title>O melhor</Card.Title>
        <Card.Text>
            Eu sou um cartão que informa que Black Clover é o melhor anime de todos
        </Card.Text>
        <Button variant="primary">É verdade</Button>
      </Card.Body>
    </Card>
  );
}
