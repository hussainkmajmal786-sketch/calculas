const Card = ({ title, children, actions }) => (
  <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
    <header className="mb-3 flex items-center justify-between">
      <h3 className="text-base font-semibold text-slate-800 dark:text-slate-100">{title}</h3>
      {actions}
    </header>
    {children}
  </section>
);

export default Card;
