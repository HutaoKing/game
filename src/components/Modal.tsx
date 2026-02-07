type Props = {
  open: boolean;
  onClose?: () => void;
  children: React.ReactNode;
};

const Modal = ({ open, onClose, children }: Props) => {
  if (!open) return null;
  return (
    <div className="modal-mask" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
};

export default Modal;
