import "./form-select.css";

export function FormSelect({
  options,
  id,
  name,
}: {
  options: { id: number; name: string }[];
  id: string;
  name: string;
}) {
  return (
    <select name={name} id={id} className="form-select" defaultValue="">
      <option value="" disabled>
        Selecione uma opção
      </option>

      {options.map((option) => (
        <option key={option.id} value={option.id}>
          {option.name}
        </option>
      ))}
    </select>
  );
}
