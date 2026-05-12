function Card({ title, children }) {
  return (
    <div className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-6 shadow-soft">
      {title && <h3 className="text-xl font-semibold text-white">{title}</h3>}
      <div className="mt-4">{children}</div>
    </div>
  );
}

export default Card;
