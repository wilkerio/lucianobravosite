export function NotFound() {
  return (
    <section className="pagehero pagehero--full dark">
      <div className="wrap">
        <p className="eyebrow">Erro 404</p>
        <h1>Esta página não <em>existe.</em></h1>
        <p className="lead">O endereço mudou ou não existe mais.</p>
        <a className="btn" href="/">Voltar ao início</a>
      </div>
    </section>
  );
}
