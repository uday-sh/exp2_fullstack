import { useMemo, useState } from "react";
import {
  Alert,
  Badge,
  Button,
  Card,
  Col,
  Container,
  Form,
  Nav,
  Navbar,
  NavDropdown,
  ProgressBar,
  Row,
} from "react-bootstrap";

const products = [
  {
    title: "Analytics Panel",
    category: "Dashboard",
    description: "Compact metrics, status badges, and daily progress in a responsive card.",
    accent: "#256f7a",
  },
  {
    title: "Course Library",
    category: "Education",
    description: "Reusable card layout for catalog pages with consistent spacing.",
    accent: "#c05f3c",
  },
  {
    title: "Team Workspace",
    category: "Collaboration",
    description: "Action-ready content block for teams, tools, and quick links.",
    accent: "#686d3f",
  },
  {
    title: "Support Desk",
    category: "Service",
    description: "Readable card pattern for operational screens and request queues.",
    accent: "#7d5a9c",
  },
];

const navItems = ["components", "cards", "forms", "material"];

export default function App() {
  const [activeSection, setActiveSection] = useState("components");
  const [selectedPlan, setSelectedPlan] = useState("student");
  const [completion, setCompletion] = useState(62);

  const activeLabel = useMemo(
    () => navItems.find((item) => item === activeSection) || "components",
    [activeSection]
  );

  return (
    <div className="app-shell">
        <Navbar expand="lg" className="top-nav" sticky="top">
          <Container>
            <Navbar.Brand href="#top" className="brand-mark">
              EXP2 UI Lab
            </Navbar.Brand>
            <Navbar.Toggle aria-controls="exp2-nav" />
            <Navbar.Collapse id="exp2-nav">
              <Nav className="ms-auto align-items-lg-center">
                {navItems.map((item) => (
                  <Nav.Link
                    key={item}
                    href={`#${item}`}
                    active={activeSection === item}
                    onClick={() => setActiveSection(item)}
                  >
                    {item[0].toUpperCase() + item.slice(1)}
                  </Nav.Link>
                ))}
                <NavDropdown title="Labs" id="lab-dropdown">
                  <NavDropdown.Item href="#components">Bootstrap</NavDropdown.Item>
                  <NavDropdown.Item href="#cards">Cards</NavDropdown.Item>
                  <NavDropdown.Item href="#material">Dashboard</NavDropdown.Item>
                </NavDropdown>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        <main id="top">
          <section className="hero-band">
            <Container className="hero-grid">
              <div>
                <Badge bg="light" text="dark" className="mb-3">
                  Experiment 2
                </Badge>
                <h1>UI Design Using Component Libraries</h1>
                <p>
                  A single React project showing Bootstrap and React Bootstrap
                  patterns for responsive application screens.
                </p>
                <div className="hero-actions">
                  <Button href="#components" variant="light">
                    View components
                  </Button>
                  <Button href="#material" variant="outline-light">
                    Dashboard panel
                  </Button>
                </div>
              </div>
              <div className="hero-preview" aria-label="Component preview">
                <div className="preview-bar">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="preview-row">
                  <div className="preview-card tall" />
                  <div className="preview-stack">
                    <div className="preview-card" />
                    <div className="preview-card warm" />
                  </div>
                </div>
              </div>
            </Container>
          </section>

          <Container className="content-space">
            <section id="components" className="section-block">
              <div className="section-heading">
                <span>Bootstrap Components</span>
                <Badge bg="success">Active: {activeLabel}</Badge>
              </div>
              <Row className="g-4">
                <Col lg={6}>
                  <Card className="lab-card h-100">
                    <Card.Header>Buttons and status</Card.Header>
                    <Card.Body>
                      <div className="button-row">
                        <Button variant="primary">Primary</Button>
                        <Button variant="secondary">Secondary</Button>
                        <Button variant="success">Success</Button>
                        <Button variant="outline-dark">Outline</Button>
                      </div>
                      <Alert variant="info" className="mt-4 mb-0">
                        React Bootstrap components keep markup compact while
                        preserving Bootstrap behavior.
                      </Alert>
                    </Card.Body>
                  </Card>
                </Col>
                <Col lg={6}>
                  <Card className="lab-card h-100">
                    <Card.Header>Progress and choices</Card.Header>
                    <Card.Body>
                      <Form.Label>Interface completion</Form.Label>
                      <ProgressBar now={completion} label={`${completion}%`} />
                      <Form.Range
                        className="mt-3"
                        value={completion}
                        min={10}
                        max={100}
                        onChange={(event) => setCompletion(Number(event.target.value))}
                      />
                      <div className="button-row mt-3">
                        {["student", "team", "enterprise"].map((plan) => (
                          <Button
                            key={plan}
                            variant={selectedPlan === plan ? "dark" : "outline-dark"}
                            onClick={() => setSelectedPlan(plan)}
                          >
                            {plan[0].toUpperCase() + plan.slice(1)}
                          </Button>
                        ))}
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
            </section>

            <section id="cards" className="section-block">
              <div className="section-heading">
                <span>Responsive Card Layout</span>
                <Badge bg="dark">{products.length} cards</Badge>
              </div>
              <Row className="g-4">
                {products.map((product) => (
                  <Col key={product.title} sm={6} lg={3}>
                    <Card className="product-card h-100">
                      <div
                        className="product-swatch"
                        style={{ backgroundColor: product.accent }}
                      />
                      <Card.Body>
                        <Badge bg="light" text="dark" className="mb-2">
                          {product.category}
                        </Badge>
                        <Card.Title>{product.title}</Card.Title>
                        <Card.Text>{product.description}</Card.Text>
                        <Button variant="outline-primary" size="sm">
                          Open
                        </Button>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            </section>

            <section id="forms" className="section-block">
              <div className="section-heading">
                <span>Bootstrap Form</span>
                <Badge bg="warning" text="dark">
                  Controlled inputs
                </Badge>
              </div>
              <Card className="lab-card">
                <Card.Body>
                  <Form className="form-grid">
                    <Form.Group>
                      <Form.Label>Name</Form.Label>
                      <Form.Control placeholder="Aarav Sharma" />
                    </Form.Group>
                    <Form.Group>
                      <Form.Label>Email</Form.Label>
                      <Form.Control type="email" placeholder="aarav@example.com" />
                    </Form.Group>
                    <Form.Group>
                      <Form.Label>Plan</Form.Label>
                      <Form.Select
                        value={selectedPlan}
                        onChange={(event) => setSelectedPlan(event.target.value)}
                      >
                        <option value="student">Student</option>
                        <option value="team">Team</option>
                        <option value="enterprise">Enterprise</option>
                      </Form.Select>
                    </Form.Group>
                    <Form.Group className="check-field">
                      <Form.Check type="switch" label="Send project updates" />
                    </Form.Group>
                    <Button className="submit-btn" variant="primary">
                      Submit
                    </Button>
                  </Form>
                </Card.Body>
              </Card>
            </section>

            <section id="material" className="section-block">
              <div className="section-heading">
                <span>Material-Inspired Panel</span>
                <Badge bg="primary">Dashboard</Badge>
              </div>
              <div className="mui-panel">
                <div className="mui-title-row">
                  <span className="panel-icon">D</span>
                  <h3>Dashboard Overview</h3>
                </div>
                <div className="chip-row">
                  <span>Responsive</span>
                  <span>Reusable</span>
                  <span>Plan: {selectedPlan}</span>
                </div>
                <div className="mui-metrics">
                  <div className="metric-card">
                    <small>Quality</small>
                    <div className="rating" aria-label="4 out of 5 rating">
                      <span />
                      <span />
                      <span />
                      <span />
                      <span className="muted-star" />
                    </div>
                  </div>
                  <div className="metric-card">
                    <small>Completion</small>
                    <div className="mini-meter">
                      <span style={{ width: `${completion}%` }} />
                    </div>
                    <strong>{completion}%</strong>
                  </div>
                </div>
              </div>
            </section>
          </Container>
        </main>
      </div>
  );
}
