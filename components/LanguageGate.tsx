"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import LanguageModal from "./Language";

const STORAGE_KEY = "language_selection_made";
const DEFAULT_LOCALE = "de"; // Die Sprache, die Sie als Standard betrachten

export default function LanguageGate() {
  const [showPopup, setShowPopup] = useState(false);
  const pathname = usePathname();

  const parts = pathname?.split("/") || [];
  const pathLocale = parts[1]; // Die Sprache, die in der URL steht (z.B. 'de')
  const restOfPath = parts.slice(2).join("/"); // Der Rest der URL (z.B. 'ueber-uns')

  // Logik zur Überprüfung des Local Storage
  useEffect(() => {
    // Führt die Logik nur clientseitig aus
    if (typeof window !== "undefined") {
      const selectionMade = localStorage.getItem(STORAGE_KEY);

      // Das Pop-up wird angezeigt, wenn:
      // 1. Noch keine Auswahl im Local Storage gespeichert ist UND
      // 2. Die aktuelle URL die Standard-Lokalisierung anzeigt.
      if (!selectionMade && pathLocale === DEFAULT_LOCALE) {
        setShowPopup(true);
      }
    }
  }, [pathLocale]);

  // Funktion zum Schließen des Modals und Speichern der Auswahl
  const handleCloseModal = () => {
    // Speichert, dass der Benutzer die Sprachauswahl gesehen hat.
    localStorage.setItem(STORAGE_KEY, "true");
    setShowPopup(false);
  };

  if (!showPopup) {
    return null; // Rendert nichts, wenn das Pop-up nicht benötigt wird
  }

  // Rendert das Modal, wenn showPopup true ist
  return <LanguageModal onClose={handleCloseModal} restOfPath={restOfPath} />;
}
