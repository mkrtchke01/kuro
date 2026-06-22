"use client";
import { useFeedback } from "./FeedbackProvider";

// Reusable trigger that opens the global feedback modal from anywhere.
export default function FeedbackButton({ children = "Обсудить проект", className = "btn", ...props }) {
  const fb = useFeedback();
  return (
    <button type="button" className={className} onClick={() => fb?.open()} {...props}>
      {children}
    </button>
  );
}
