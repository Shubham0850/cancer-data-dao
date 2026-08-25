import React from "react";
import Link from "next/link";
import { Container } from "react-bootstrap";

function UseData() {
  return (
    <div className="header">
      <div className="bg"></div>
      <Container fluid className="cont">
        <div className="header__box">
          <h1 className="h2 mb-4">Use research data</h1>
          <p className="p mb-4">
            Listings will appear here after the Medusa contract and Filecoin
            Calibration deployment are configured.
          </p>
          <Link href="/upload-data" className="btns">
            Prepare a donation
          </Link>
        </div>
      </Container>
    </div>
  );
}

export default UseData;
