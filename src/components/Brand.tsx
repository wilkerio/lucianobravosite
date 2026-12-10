import { asset } from '../lib/asset';

export function Brand() {
  return (
    <a href="/#conteudo" className="brand" aria-label="Luciano Bravo, página inicial">
      <img src={asset('marca/logo-luciano-bravo.png')} alt="Luciano Bravo" width={720} height={206} />
    </a>
  );
}
