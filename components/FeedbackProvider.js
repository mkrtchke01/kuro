"use client";
import { createContext, useContext, useState, useCallback } from "react";
import FeedbackModal from "./FeedbackModal";
import { Icon } from "./icons";

const FeedbackCtx = createContext(null);
export const useFeedback = () => useContext(FeedbackCtx);

export default function FeedbackProvider({ children }) {
  const [open, setOpen] = useState(false);
  const openModal = useCallback(() => setOpen(true), []);
  const closeModal = useCallback(() => setOpen(false), []);

  return (
    <FeedbackCtx.Provider value={{ open: openModal, close: closeModal }}>
      {children}

      {/* Floating feedback button — present on every page */}
      <button className="fab" onClick={openModal} aria-label="Обратная связь">
        <Icon name="chat" /> Обратная связь
      </button>

      <FeedbackModal open={open} onClose={closeModal} />
    </FeedbackCtx.Provider>
  );
}
