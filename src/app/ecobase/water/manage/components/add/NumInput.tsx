interface NumInputProps {
  id: string;
  label: string;
  value: string;
  onChange: (val: string) => void;
  error?: string;
}

export default function NumInput({ id, label, value, onChange, error }: NumInputProps) {
  const handle = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    if (v === '' || /^\d*\.?\d{0,2}$/.test(v)) onChange(v);
  };

  return (
    <div>
      <label className="block text-xs font-bold text-gray-600 mb-0.5">{label}</label>
      <input
        id={id}
        type="text"
        inputMode="decimal"
        value={value}
        onChange={handle}
        placeholder="-"
        className={`w-full px-2.5 py-1.5 border rounded-lg text-xs font-bold focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 outline-none ${
          error ? 'border-red-400 bg-red-50' : 'border-gray-300'
        }`}
      />
      {error && <p className="text-red-500 text-xs font-bold mt-0.5">{error}</p>}
    </div>
  );
}
