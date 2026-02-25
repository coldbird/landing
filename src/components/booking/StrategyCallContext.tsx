"use client";

import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from "react";

const BOOKED_CALL_KEY = "coldbirds_has_booked_call";

function getHasBookedCall(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(BOOKED_CALL_KEY) === "true";
}

interface StrategyCallContextValue {
  readonly isStrategyPopupOpen: boolean;
  readonly isFormPopupOpen: boolean;
  readonly selectedDate: Date | null;
  readonly hasBookedCall: boolean;
  readonly openStrategyPopup: () => void;
  readonly closeStrategyPopup: () => void;
  readonly openFormPopup: (date: Date) => void;
  readonly openFormPopupDirect: () => void;
  readonly closeFormPopup: () => void;
  readonly closeAllPopups: () => void;
  readonly setSelectedDate: (date: Date) => void;
  readonly markCallAsBooked: () => void;
}

const StrategyCallContext = createContext<StrategyCallContextValue | undefined>(undefined);

interface StrategyCallProviderProps {
  readonly children: ReactNode;
}

export function StrategyCallProvider({ children }: StrategyCallProviderProps): React.JSX.Element {
  const [isStrategyPopupOpen, setIsStrategyPopupOpen] = useState(false);
  const [isFormPopupOpen, setIsFormPopupOpen] = useState(false);
  const [selectedDate, setSelectedDateState] = useState<Date | null>(null);
  const [hasBookedCall, setHasBookedCall] = useState(getHasBookedCall);

  // Auto-show strategy popup after a short delay (all devices)
  // Keep showing until user books a call
  useEffect(() => {
    // Don't show if user has already booked a call
    if (hasBookedCall) return;

    const timer = setTimeout(() => {
      if (!hasBookedCall) {
        setIsStrategyPopupOpen(true);
      }
    }, 2000); // 2 second delay

    return () => clearTimeout(timer);
  }, [hasBookedCall]);

  const openStrategyPopup = useCallback(() => {
    if (!hasBookedCall) {
      setIsStrategyPopupOpen(true);
    }
  }, [hasBookedCall]);

  // This no longer fully closes - minimizing is handled in the component itself
  const closeStrategyPopup = useCallback(() => {
    // Don't actually close - popup stays visible until booking
    // The minimize state is handled within StrategyCallPopup component
  }, []);

  const openFormPopup = useCallback((date: Date) => {
    setSelectedDateState(date);
    setIsStrategyPopupOpen(false);
    setIsFormPopupOpen(true);
  }, []);

  // Opens form popup directly (for CTA button clicks)
  const openFormPopupDirect = useCallback(() => {
    setSelectedDateState(new Date()); // Default to today
    setIsStrategyPopupOpen(false);
    setIsFormPopupOpen(true);
  }, []);

  const closeFormPopup = useCallback(() => {
    setIsFormPopupOpen(false);
    setSelectedDateState(null);
    // Re-show strategy popup if not booked yet
    if (!hasBookedCall) {
      setIsStrategyPopupOpen(true);
    }
  }, [hasBookedCall]);

  const closeAllPopups = useCallback(() => {
    setIsStrategyPopupOpen(false);
    setIsFormPopupOpen(false);
    setSelectedDateState(null);
  }, []);

  const setSelectedDate = useCallback((date: Date) => {
    setSelectedDateState(date);
  }, []);

  const markCallAsBooked = useCallback(() => {
    setHasBookedCall(true);
    setIsStrategyPopupOpen(false);
    setIsFormPopupOpen(false);
    if (typeof window !== "undefined") {
      localStorage.setItem(BOOKED_CALL_KEY, "true");
    }
  }, []);

  return (
    <StrategyCallContext.Provider
      value={{
        isStrategyPopupOpen,
        isFormPopupOpen,
        selectedDate,
        hasBookedCall,
        openStrategyPopup,
        closeStrategyPopup,
        openFormPopup,
        openFormPopupDirect,
        closeFormPopup,
        closeAllPopups,
        setSelectedDate,
        markCallAsBooked,
      }}
    >
      {children}
    </StrategyCallContext.Provider>
  );
}

export function useStrategyCall(): StrategyCallContextValue {
  const context = useContext(StrategyCallContext);
  if (!context) {
    throw new Error("useStrategyCall must be used within a StrategyCallProvider");
  }
  return context;
}
