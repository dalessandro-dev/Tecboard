import type { ReactNode } from "react";
import "./form-field.css";

export function FormField({ children }: { children: ReactNode }) {
  return <fieldset className="form-field">{children}</fieldset>;
}
