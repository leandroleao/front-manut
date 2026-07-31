type ModalProps = {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
};

function Modal({ title, children, onClose }: ModalProps) {
  return (
    <div>
      <h3>{title}</h3>
      <div>{children}</div>
      <button onClick={onClose}>Fechar</button>
    </div>
  );
}

export default Modal;
