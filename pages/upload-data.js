import React, { useState } from "react";
import { Alert, Container } from "react-bootstrap";

const ACCEPTED_TYPES = ".csv,.json,.dcm,.pdf";

export default function UploadData() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [status, setStatus] = useState("");

  const changeHandler = event => {
    const file = event.target.files?.[0] || null;
    setSelectedFile(file);
    setStatus(file ? `${file.name} selected. Upload service is not configured yet.` : "");
  };

  const handleSubmission = event => {
    event.preventDefault();
    if (!selectedFile) {
      setStatus("Choose a data file before continuing.");
      return;
    }
    setStatus("The encrypted storage and on-chain listing service must be configured before upload.");
  };

  return (
    <div className="header">
      <div className="bg"></div>
      <Container fluid className="cont">
        <div className="header__box">
          <h1 className="h2 mb-4">Donate data</h1>
          <p className="p mb-4">
            Select a research file. Uploads remain disabled until encrypted storage,
            wallet authorization, and the Filecoin deployment are configured.
          </p>
          <form onSubmit={handleSubmission} aria-describedby="upload-status">
            <label htmlFor="research-file" className="d-block mb-2">
              Research file
            </label>
            <input
              id="research-file"
              type="file"
              accept={ACCEPTED_TYPES}
              onChange={changeHandler}
              className="form-control mb-3"
            />
            <button className="btns" type="submit" disabled={!selectedFile}>
              Prepare upload
            </button>
          </form>
          <Alert id="upload-status" className="mt-4" variant="info" role="status">
            {status || "Supported formats: CSV, JSON, DICOM, and PDF."}
          </Alert>
        </div>
      </Container>
    </div>
  );
}
