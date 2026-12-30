"use client";

import { useEffect, useRef, useState } from "react";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import "./FloatingContact.css";

const PHONE = "918681026181";

// Tawk.to slides a greeting message in above its bubble, on top of these buttons.
// Returns the `bottom` needed to sit above it, or null when the default spot is free.
function getLiftedBottom(height) {
  for (const frame of document.querySelectorAll('iframe[title="Chat widget"]')) {
    const { top, width, height: frameHeight } = frame.getBoundingClientRect();
    const isGreeting = width > 150 && frameHeight > 0 && frameHeight < 300;
    // The full chat window is taller: let it cover the buttons while in use.
    if (isGreeting && top - height - 20 > 0) return window.innerHeight - top + 10;
  }
  return null;
}

export default function FloatingContact() {
  const ref = useRef(null);
  const [bottom, setBottom] = useState(null);

  useEffect(() => {
    // Tawk has no event for its greeting showing or closing, so check periodically.
    const timer = setInterval(() => {
      if (ref.current) setBottom(getLiftedBottom(ref.current.offsetHeight));
    }, 500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      ref={ref}
      className="floating-contact"
      style={bottom === null ? undefined : { bottom }}
    >
      <a
        href={`tel:+${PHONE}`}
        className="floating-contact__btn floating-contact__btn--call"
        aria-label="Call us"
        title="Call us"
      >
        <FaPhoneAlt aria-hidden="true" />
      </a>
      <a
        href={`https://wa.me/${PHONE}`}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-contact__btn floating-contact__btn--whatsapp"
        aria-label="Chat with us on WhatsApp"
        title="Chat with us on WhatsApp"
      >
        <FaWhatsapp aria-hidden="true" />
      </a>
    </div>
  );
}
