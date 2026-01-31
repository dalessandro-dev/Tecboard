import type { ReactNode } from "react";
import "./form-label.css";

export function FormLabel({
  children,
  htmlFor,
}: {
  children: ReactNode;
  htmlFor: string;
}) {
  return <label className='form-label' htmlFor={htmlFor}>{children}</label>;
}
