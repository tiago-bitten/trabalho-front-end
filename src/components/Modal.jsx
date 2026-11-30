import Button from './Button';
import '../styles/Modal.css';

const Modal = ({ show, onClose, children }) => {
    if (!show) {
        return null;
    }

    return (
        <div className="modal">
            <div className="modal-content">
                <Button variant="modal-close" onClick={onClose}>
                    X
                </Button>
                {children}
            </div>
        </div>
    );
};

export default Modal;
