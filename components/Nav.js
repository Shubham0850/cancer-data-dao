import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";

export default function Nav() {
  const previousScrollPosition = useRef(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPosition = window.pageYOffset;
      const previous = previousScrollPosition.current;
      setVisible(
        (previous > currentScrollPosition && previous - currentScrollPosition > 70) ||
          currentScrollPosition < 10
      );
      previousScrollPosition.current = currentScrollPosition;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`nav ${visible ? "nav-blured-bg" : ""}`} aria-label="Primary navigation">
      <Container fluid className="cont">
        <Row className="nav__row align-items-center">
          <Col md={3} className="nav__logo">
            <Link href="/" aria-label="Cure DAO home">
              <h3 className="h3">Cure DAO</h3>
            </Link>
          </Col>
          <Col md={6} className="nav__links hide-on-phone">
            <span className="nav__link">
              <Link href="/about-us">About us</Link>
            </span>
            <span className="nav__link">
              <Link href="/upload-data">Data donation</Link>
            </span>
            <span className="nav__link">
              <Link href="/use-data">Use data</Link>
            </span>
          </Col>
          <Col md={3} className="nav__cta text-md-end">
            <button className="btns" type="button" disabled title="Wallet connection is not configured yet">
              Connect wallet
            </button>
          </Col>
        </Row>
      </Container>
    </nav>
  );
}
