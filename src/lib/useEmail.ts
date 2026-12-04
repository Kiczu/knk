"use client";
import { useEffect, useState } from "react";
import { CONTACT } from "@/config/contact";

/** Adres mailowy składany dopiero w przeglądarce. Przed tym link prowadzi do sekcji kontaktu. */
export const useEmail = () => {
  const [email, setEmail] = useState("");
  useEffect(() => {
    setEmail([CONTACT.emailUser, CONTACT.emailDomain].join("@"));
  }, []);
  return {
    email,
    href: email ? `mailto:${email}` : "#kontakt",
    label: email || `${CONTACT.emailUser} [at] ${CONTACT.emailDomain}`,
  };
};
