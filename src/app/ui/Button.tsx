export default function Button({ children, disabled, onClick }: any) {
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className={`w-full p-3 rounded text-white 
        ${disabled ? "bg-gray-400" : "bg-blue-600"}`}
    >
      {children}
    </button>
  );
}
