"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import SantaFigure from "./SantaFigure";
import "./SantaCall.css";

const BookingDialog = dynamic(() => import("../Dialogbox/dialog"), { ssr: false });

export default function SantaCall() {
  const [showDialog, setShowDialog] = useState(false);

  return (
    <>
      <button
        type="button"
        className="santa-call"
        onClick={() => setShowDialog(true)}
        aria-haspopup="dialog"
        aria-label="Book a call"
      >
        <span className="santa-call__bubble">Book a Call</span>

        <SantaFigure />
      </button>

      {showDialog && <BookingDialog onClose={() => setShowDialog(false)} />}
    </>
  );
}
