export function StatePanel({ title, children, action, onAction, tone = "" }) {
  return <section className={`state-panel ${tone}`} role={tone === "error" ? "alert" : undefined}>
    <h2>{title}</h2>{children && <p>{children}</p>}{action && <button className="button" onClick={onAction}>{action}</button>}
  </section>;
}
