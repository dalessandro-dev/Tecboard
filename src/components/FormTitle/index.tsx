import type { ReactNode } from "react";
import './form-title.css'

export function FormTitle(props: { children: ReactNode }) {
  return <h2 className='form-title'>{props.children}</h2>;
}
