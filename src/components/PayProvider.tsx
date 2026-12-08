'use client';
import { createContext, useContext } from 'react';
export type Pay = { pix: number; nupay: number; nupayOn: boolean };
const Ctx = createContext<Pay>({ pix: 15, nupay: 0, nupayOn: false });
export const PayProvider = ({ value, children }: { value: Pay; children: React.ReactNode }) => <Ctx.Provider value={value}>{children}</Ctx.Provider>;
export const usePay = () => useContext(Ctx);
