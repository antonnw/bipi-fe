
import Modal from 'react-bootstrap/Modal';

import './style.css'

export default function ModalComponent(props) {
  const { showModal, handleClose, title, children, centered = false, isCustomWidth = false } = props;

  return (
    <>
      <Modal show={showModal} onHide={handleClose} backdrop="static" keyboard={false} centered={centered} contentClassName={`modal-general-content ${isCustomWidth ? 'w-full' : ''}`} dialogClassName={isCustomWidth ? 'w-full' : ''}>
        <Modal.Header closeButton>
          <Modal.Title>{title}</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          {children}
        </Modal.Body>
      </Modal>
    </>
  )
}