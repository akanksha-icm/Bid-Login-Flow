type InputProps = {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
};

export default function Input({
  label,
  value,
  onChange,
  placeholder,
}: InputProps) {
  return (
    <div className="flex flex-col gap-1">
      <label>{label}</label>
      <input
        value={value}
        onChange={onChange}       // ✔ pass real event
        placeholder={placeholder}
        className="border p-2 rounded"
      />
    </div>
  );
}
