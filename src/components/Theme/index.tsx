import "./theme.css";

export function Theme({ theme }: { theme: { id: number; name: string } }) {
  return <h3 className="theme-title">{theme.name}</h3>;
}
