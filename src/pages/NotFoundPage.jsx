import { Link } from "react-router-dom";
export function NotFoundPage() { return <section className="section-block"><div className="state-panel"><span className="not-found-code">404</span><h1>Такой страницы нет</h1><p>Проверьте адрес или вернитесь на главную.</p><Link className="button" to="/">На главную</Link></div></section>; }
