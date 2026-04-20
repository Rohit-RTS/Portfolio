import { useState } from "react";

export function useToast() {
  const toast = ({ title, description }) => {
    alert(`${title}\n${description || ""}`);
  };

  return { toast };
}