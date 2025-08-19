// ✅ SettingsModal.tsx
interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="modal">
      <h2>Settings</h2>
      <button onClick={onClose}>Close</button>
    </div>
  );
};

export default SettingsModal;
