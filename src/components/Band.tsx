import { band } from "../content/site";
import { Reveal } from "./Reveal";

/**
 * 全宽影像段。
 * 整页唯一一处以图像为主角的版面：前后都是文字网格，
 * 这里用一张实拍照片把节奏断开，同时把「跑在你自己机器上」落到具体画面上。
 */
export function Band() {
  return (
    <section className="band" aria-labelledby="band-title">
      <img
        className="band-image"
        src={band.image}
        alt={band.imageAlt}
        loading="lazy"
        decoding="async"
        width={1920}
        height={1077}
      />
      <span className="band-scrim" aria-hidden="true" />

      <div className="container band-inner">
        <Reveal>
          <h2 className="band-title" id="band-title">
            {band.title}
          </h2>
          <p className="band-body">{band.body}</p>
        </Reveal>
      </div>
    </section>
  );
}
