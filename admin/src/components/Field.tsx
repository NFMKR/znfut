interface FieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  textarea?: boolean;
  type?: string;
  placeholder?: string;
}

export default function Field({
  label,
  value,
  onChange,
  textarea,
  type = 'text',
  placeholder,
}: FieldProps) {
  const classes =
    'w-full px-4 py-3 rounded-lg border border-gray-200 text-[15px] text-gray-900 placeholder-gray-400 focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors';

  return (
    <div className="mb-5">
      <label className="block text-[13px] font-medium text-gray-700 mb-2">{label}</label>
      {textarea ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={4}
          className={classes}
          placeholder={placeholder}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={classes}
          placeholder={placeholder}
        />
      )}
    </div>
  );
}
