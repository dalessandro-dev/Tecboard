import type { ReactNode } from "react";
import './form-input.css'

export function FormInput(props: Record<string, ReactNode>) {
  return <input className="form-input" {...props}/>
}