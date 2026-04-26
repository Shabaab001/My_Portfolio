import React from "react";
import { useState } from "react"; 
import { Modal, Button } from "react-bootstrap";

function RecommendationCard(props) {
  const { name, designation, company, message } = props.recommendation;
  
  // Function to truncate the message
  const truncateMessage = (msg, maxLength) => {
    return msg.length > maxLength ? msg.slice(0, maxLength) + "..." : msg;
  };

  const [showModal, setShowModal] = useState(false);

  const handleModal = () => setShowModal(!showModal);


  return (
    <>
    <div className="col-12 col-md-4">
      <a onClick={handleModal} style={{ cursor: 'pointer', textDecoration: 'none' }}>
      <div className="card shadow h-100">
        <div className="card-body">
          <h4 className="card-text">
            {truncateMessage(message, 20)} {/* Adjust the maxLength as needed */}
          </h4>
          <p className="card-text text-secondary mb-0">{name}</p>
          <p className="card-text text-secondary">
            {designation} at {company}
          </p>
        </div>
      </div>
      </a>
    </div>
    
    <Modal show={showModal} onHide={handleModal}>
         <Modal.Header closeButton>
           <Modal.Title>Recommendation Details</Modal.Title>
         </Modal.Header>
         <Modal.Body>
           <p className="text-secondary mb-0">{name}</p>
           <h4>{message}</h4>
           <p className="text-secondary">
             {designation} at {company}
           </p>
         </Modal.Body>
         <Modal.Footer>
           <Button variant="secondary" onClick={handleModal}>
             Close
           </Button>
         </Modal.Footer>
       </Modal>
    </>
  );
}

export default RecommendationCard;


