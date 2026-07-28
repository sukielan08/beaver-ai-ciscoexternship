"use client";

import { createContext, useContext } from "react";

export interface SMSMessage {
  id: string;
  storeId: string;
  body: string;
  timestamp: string;
}

export interface SMSContextType {
  messages: SMSMessage[];
  sendSMS: (storeId: string, message: string) => void;
  phoneVisible: boolean;
  togglePhone: () => void;
}

export const SMSContext = createContext<SMSContextType>({
  messages: [],
  sendSMS: () => {},
  phoneVisible: false,
  togglePhone: () => {},
});

export function useSMS() {
  return useContext(SMSContext);
}

export function sendShelfSyncSMS(
  storeId: string,
  message: string,
  sendFn?: (storeId: string, message: string) => void
): { success: true; sid: string } {
  console.log(`[ShelfSync SMS] → Store ${storeId}: ${message}`);

  if (sendFn) sendFn(storeId, message);

  return { success: true, sid: `SM${Date.now().toString(36)}` };
}
