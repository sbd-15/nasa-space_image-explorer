import React from "react";

const Modal = ({ item, setShowModal }) => {
  if (!item) return null;

  return (
    <div className="modal-overlay" onClick={() => setShowModal(false)}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        
        <button className="close-btn" onClick={() => setShowModal(false)}>
          ✕
        </button>

        <img src={item.img} alt={item.title} className="modal-image" />

        <h2 className="modal-title">{item.title}</h2>

        <p className="modal-description">{item.desc}</p>

      </div>
    </div>
  );
};

export default Modal;
