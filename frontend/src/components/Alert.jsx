function Alert({ message, type = "success" }) {
  if (!message) return null;
  return (
    <div className={`rounded-3xl px-5 py-4 text-sm ${
      type === "success"
        ? "bg-emerald-900/80 text-emerald-200"
        : "bg-rose-900/80 text-rose-200"
    }`}>
      {message}
    </div>
  );
}

export default Alert;
