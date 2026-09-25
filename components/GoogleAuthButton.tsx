"use client";

import { useEffect, useRef } from "react";
import Script from "next/script";

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (config: {
            client_id: string;
            callback: (response: {
              credential: string;
            }) => void;
          }) => void;

          renderButton: (
            parent: HTMLElement,
            options: {
              theme?: string;
              size?: string;
              width?: number;
              text?: string;
              shape?: string;
              logo_alignment?: string;
            }
          ) => void;
        };
      };
    };
  }
}

interface GoogleAuthButtonProps {
  onSuccess: (credential: string) => void;
  onError?: (message: string) => void;
}

export default function GoogleAuthButton({
  onSuccess,
  onError,
}: GoogleAuthButtonProps) {
  const buttonRef = useRef<HTMLDivElement>(null);
  const initializedRef = useRef(false);

  const initializeGoogle = () => {
    if (initializedRef.current) return;

    const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

    console.log("Google Client ID:", clientId);
    console.log("Current Origin:", window.location.origin);

    if (!clientId) {
      console.error("❌ Google Client ID is missing");
      onError?.("Google Sign-In is not configured.");
      return;
    }

    if (!window.google) {
      console.error("❌ Google Identity Services is not loaded");
      return;
    }

    if (!buttonRef.current) {
      console.error("❌ Google button container is missing");
      return;
    }

    initializedRef.current = true;

    window.google.accounts.id.initialize({
      client_id: clientId,

      callback: (response) => {
        console.log("🔥 GOOGLE CALLBACK RECEIVED");

        if (!response.credential) {
          console.error("❌ Google credential missing");
          onError?.("Google authentication failed.");
          return;
        }

        console.log("🔥 GOOGLE CREDENTIAL RECEIVED");

        onSuccess(response.credential);
      },
    });

    window.google.accounts.id.renderButton(buttonRef.current, {
      theme: "outline",
      size: "large",
      width: 360,
      text: "continue_with",
      shape: "rectangular",
      logo_alignment: "left",
    });

    console.log("✅ GOOGLE BUTTON INITIALIZED");
  };

  useEffect(() => {
    if (window.google) {
      initializeGoogle();
    }
  }, []);

  return (
    <>
      <Script
        src="https://accounts.google.com/gsi/client"
        strategy="afterInteractive"
        onLoad={() => {
          console.log("✅ GOOGLE GIS SCRIPT LOADED");
          initializeGoogle();
        }}
        onError={() => {
          console.error("❌ GOOGLE GIS SCRIPT FAILED");
          onError?.("Unable to load Google Sign-In.");
        }}
      />

      <div
        ref={buttonRef}
        className="flex min-h-[44px] w-full justify-center"
      />
    </>
  );
}