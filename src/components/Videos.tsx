import { useState } from 'react';
import { VIDEOS } from '../data/content';
import { asset } from '../lib/asset';
import { Carousel } from './Carousel';

/** O player do YouTube só é carregado no clique. */
function Video({ id, titulo }: { id: string; titulo: string }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="vid">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={titulo}
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)}>
          <span className="vid__capa">
            <img src={asset(`videos/${id}.webp`)} alt="" width={1280} height={720} loading="lazy" />
            <span className="vid__play" />
          </span>
          <span className="vid__t">{titulo}</span>
        </button>
      )}
    </div>
  );
}

export function Videos() {
  return (
    <Carousel rotulo="Vídeos de Luciano Bravo" trilho="videos__trilho">
      {VIDEOS.map((v) => <Video key={v.id} {...v} />)}
    </Carousel>
  );
}
