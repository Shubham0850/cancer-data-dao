import Link from "next/link";
import { Container, Row, Col } from "react-bootstrap";

export default function Header() {
  return (
    <div className="header">
      <div className="bg"></div>
      <Container fluid className="cont">
        <div className="header__container">
          <Row className="header__row">
            <Col sm={12} md={6} className="header__col">
              <div>
                <h1 className="h1">Cancer data, shared responsibly</h1>
                <p className="p mb-5">
                  Cure DAO is a Filecoin research-data prototype. Access controls,
                  encrypted storage, and the live Medusa deployment are required before
                  real data can be uploaded.
                </p>
                <Row>
                  <Col>
                    <Link href="/upload-data" className="btns">
                      Donate data
                    </Link>
                    <Link href="/use-data" className="btns btns--border ml-3">
                      View data
                    </Link>
                  </Col>
                </Row>
              </div>
            </Col>
            <Col sm={12} md={6} className="header__col sm-mb-5">
              <img
                src="https://www.pngkey.com/png/full/407-4079860_cancer-cell-png-cancer-cell-no-background.png"
                alt="Illustration of a cancer cell"
                width="540"
                height="540"
                loading="lazy"
              />
            </Col>
          </Row>
        </div>
      </Container>
    </div>
  );
}
