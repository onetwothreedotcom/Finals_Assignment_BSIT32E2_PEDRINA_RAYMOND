import { useTheme } from "../context/ThemeContext";

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  sender: string;
  message: string;
};

export default function SubmissionModal({ isOpen, onClose, sender, message }: ModalProps) {
  const { theme } = useTheme();

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        backgroundColor: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 50,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor:
            theme === "dark" ? "#1f2937" : theme === "ocean" ? "#0ea5e9" : "#fff",
          color: theme === "dark" ? "#f9fafb" : "#111",
          padding: "2rem",
          borderRadius: "12px",
          width: "90%",
          maxWidth: "400px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
          textAlign: "center",
        }}
      >
        <h2 style={{ marginBottom: "1rem" }}>Message Received!</h2>
        <p>
          <strong>Sender:</strong> {sender}
        </p>
        <p>
          <strong>Message:</strong> {message}
        </p>
        <button
          onClick={onClose}
          style={{
            marginTop: "1.5rem",
            padding: "8px 16px",
            borderRadius: "999px",
            border: "none",
            backgroundColor: "#2563eb",
            color: "#fff",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Close
        </button>
      </div>
    </div>
  );
}