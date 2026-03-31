// src/pages/Contact.tsx
import { useState } from "react";
import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import Header from "../components/Header";
import ContactInfo from "../components/ContactInfo";
import Footer from "../components/Footer";
import PageContainer from "../components/PageContainer";
import { useTheme } from "../context/ThemeContext";
import Modal from "../components/SubmissionModal";

type ContactValues = {
  sender: string;
  message: string;
};

export default function Contact() {
  const { theme } = useTheme();
  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactValues>();
  const [modalData, setModalData] = useState<ContactValues | null>(null);

  const onSubmit: SubmitHandler<ContactValues> = (data) => {
    setModalData(data); // show modal with submitted info
    reset(); // clear form
  };

  const closeModal = () => setModalData(null);

  return (
    <>
      <Header
        title="Contact Me"
        subtitle="Feel free to reach out if you’d like to connect, collaborate, or say hello."
      />
      <PageContainer>
        <ContactInfo />

        <form
          onSubmit={handleSubmit(onSubmit)}
          style={{
            marginTop: "2rem",
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
          }}
        >
          <input
            {...register("sender", { required: "Name is required" })}
            placeholder="Your Name"
            style={{
              padding: "8px 12px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              backgroundColor: theme === "dark" ? "#1f2937" : "#fff",
              color: theme === "dark" ? "#f9fafb" : "#111",
            }}
          />
          {errors.sender && <span style={{ color: "red" }}>{errors.sender.message}</span>}

          <textarea
            {...register("message", { required: "Message is required" })}
            placeholder="Your Message"
            rows={4}
            style={{
              padding: "8px 12px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              backgroundColor: theme === "dark" ? "#1f2937" : "#fff",
              color: theme === "dark" ? "#f9fafb" : "#111",
            }}
          />
          {errors.message && <span style={{ color: "red" }}>{errors.message.message}</span>}

          <button
            type="submit"
            style={{
              padding: "10px 16px",
              borderRadius: "999px",
              border: "none",
              backgroundColor: "#2563eb",
              color: "#fff",
              fontWeight: 600,
              cursor: "pointer",
              alignSelf: "flex-start",
            }}
          >
            Send Message
          </button>
        </form>
      </PageContainer>

      <Footer />

      {modalData && (
        <Modal
          isOpen={!!modalData}
          onClose={closeModal}
          sender={modalData.sender}
          message={modalData.message}
        />
      )}
    </>
  );
}