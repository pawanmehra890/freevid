"use client";

// Badhai Post: Christmas, New Year, Lohri, Sankranti, Republic Day aur birthday ke post.
// Markup React mein hai; canvas engine (engine.js) mount hone ke baad chalta hai.
import { useEffect, useRef } from "react";
import "./badhai.css";

const FONTS =
  "https://fonts.googleapis.com/css2?family=Baloo+2:wght@700&family=Mukta:wght@400;600;700&family=Rozha+One&family=Yatra+One&display=swap";

export default function BadhaiPostClient() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let stop: (() => void) | null = null;
    let cancelled = false;
    // setTimeout: React StrictMode (dev) effect ko do baar chalata hai; engine sirf ek baar shuru ho.
    const timer = window.setTimeout(async () => {
      const { startBadhai } = await import("./engine.js");
      if (!cancelled && rootRef.current) stop = startBadhai(rootRef.current);
    }, 0);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      if (stop) stop();
    };
  }, []);

  return (
    <div className="badhai" ref={rootRef}>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link rel="stylesheet" href={FONTS} />
      <header className="top">
        <p className="brand">🎄 FreeVid Badhai Post • Free, bina login</p>
        <h1>Christmas &amp; New Year 2027 Wishes – Apne Naam Aur Photo Ke Saath</h1>
        <button id="music" className="btn" type="button">Music chalayein</button>
      </header>

      <div className="app">
        <section className="stage" aria-label="Post preview">
          <canvas id="post" width="1080" height="1080" role="img" aria-label="Aapka post"></canvas>
          <div className="actions">
            <button id="share" className="btn primary" type="button">Share karein</button>
            <button id="video" className="btn" type="button">Video<span className="wide"> download</span><i></i></button>
            <button id="gif" className="btn" type="button">GIF<i></i></button>
            <button id="download" className="btn" type="button">Photo<i></i></button>
          </div>
          <p id="status" className="status" role="status"></p>
        </section>

        <form className="panel" id="form" autoComplete="off">
          <fieldset>
            <legend>Kaunsa mauka?</legend>
            <div id="occasions" className="occasions"></div>
          </fieldset>

          <fieldset>
            <legend>Design</legend>
            <div id="designs" className="designs"></div>
            <div id="palettes" className="palettes"></div>
            <div id="dance-tools" className="dance-tools">
              <h2>Apna chehra lagao, dance karwao</h2>
              <div className="seg" id="dancers">
                <label><input type="radio" name="dancers" value="1" /><span>1 dancer</span></label>
                <label><input type="radio" name="dancers" value="2" /><span>2 dancer</span></label>
                <label><input type="radio" name="dancers" value="3" defaultChecked /><span>3 dancer</span></label>
              </div>
              <div className="faces">
                <div id="face-box-0" className="face">
                  <canvas id="face-view-0" width="164" height="164" aria-hidden="true"></canvas>
                  <label className="upload">Chehra 1<input id="face-0" type="file" accept="image/*" /></label>
                  <input id="face-zoom-0" className="face-extra" type="range" min="100" max="400" defaultValue="140" aria-label="Chehra 1 ka zoom" />
                  <button id="face-clear-0" className="link face-extra" type="button">Hatayein</button>
                </div>
                <div id="face-box-1" className="face">
                  <canvas id="face-view-1" width="164" height="164" aria-hidden="true"></canvas>
                  <label className="upload">Chehra 2<input id="face-1" type="file" accept="image/*" /></label>
                  <input id="face-zoom-1" className="face-extra" type="range" min="100" max="400" defaultValue="140" aria-label="Chehra 2 ka zoom" />
                  <button id="face-clear-1" className="link face-extra" type="button">Hatayein</button>
                </div>
                <div id="face-box-2" className="face">
                  <canvas id="face-view-2" width="164" height="164" aria-hidden="true"></canvas>
                  <label className="upload">Chehra 3<input id="face-2" type="file" accept="image/*" /></label>
                  <input id="face-zoom-2" className="face-extra" type="range" min="100" max="400" defaultValue="140" aria-label="Chehra 3 ka zoom" />
                  <button id="face-clear-2" className="link face-extra" type="button">Hatayein</button>
                </div>
              </div>
              <p className="hint">Gol photo ko khiskayein aur slider se zoom karein. Dost ki photo unse pooch kar lagayein.</p>
            </div>
          </fieldset>

          <fieldset>
            <legend>Animation</legend>
            <div id="effects" className="effects"></div>
            <p className="hint">Video mein music bhi aayega. GIF bina awaaz ke chalti hai, aur photo mein ek frame aata hai.</p>
          </fieldset>

          <fieldset>
            <legend>Size</legend>
            <div className="seg" id="sizes">
              <label><input type="radio" name="size" value="1080" defaultChecked /><span>Square post</span></label>
              <label><input type="radio" name="size" value="1350" /><span>Portrait post</span></label>
              <label><input type="radio" name="size" value="1920" /><span>Story / Status</span></label>
            </div>
          </fieldset>

          <fieldset>
            <legend>Kya likhna hai</legend>
            <div className="seg" id="langs">
              <label><input type="radio" name="lang" value="hing" defaultChecked /><span>Hinglish</span></label>
              <label><input type="radio" name="lang" value="hi" /><span>हिन्दी</span></label>
              <label><input type="radio" name="lang" value="en" /><span>English</span></label>
            </div>
            <label className="field">Heading
              <input id="title" type="text" maxLength={50} />
            </label>
            <label className="field">Message
              <textarea id="message" rows={3} maxLength={180}></textarea>
            </label>
            <button id="next-message" className="link" type="button">Doosra message dikhayein</button>
            <label className="field">Akshar ka style
              <select id="font">
                <option value="Yatra One">Tyohaar</option>
                <option value="Baloo 2">Mota aur gol</option>
                <option value="Rozha One">Shaahi</option>
              </select>
            </label>
          </fieldset>

          <fieldset>
            <legend>Aapki pehchaan</legend>
            <label className="field">Aapka ya business ka naam
              <input id="sender" type="text" maxLength={40} placeholder="Jaise: Sharma Parivar" />
            </label>
            <label className="field">Phone ya website
              <input id="contact" type="text" maxLength={45} placeholder="Optional" />
            </label>
            <div className="uploads">
              <div>
                <label className="upload">Logo lagayein<input id="logo" type="file" accept="image/*" /></label>
                <button className="link" id="logo-clear" type="button" hidden>Logo hatayein</button>
              </div>
              <div>
                <label className="upload">Photo lagayein<input id="photo" type="file" accept="image/*" /></label>
                <button className="link" id="photo-clear" type="button" hidden>Photo hatayein</button>
              </div>
            </div>
            <div id="photo-tools" className="photo-tools" hidden>
              <button id="cut" className="btn" type="button">AI se background hatayein</button>
              <button id="uncut" className="link" type="button" hidden>Asli photo wapas layein</button>
              <p id="ai-hint" className="hint">Free open-source AI (MODNet, Hugging Face). Insaan ki photo par sabse achha chalta hai. Pehli baar lagbhag 7 MB ka model download hoga.</p>
              <label className="field">Photo ka size
                <input id="photo-size" type="range" min="50" max="220" defaultValue="100" />
              </label>
              <button id="recenter" className="link" type="button" hidden>Photo ko pehli jagah par layein</button>
              <p className="hint">Preview mein photo ko pakad kar kahin bhi khiskayein.</p>
            </div>
            <p className="hint">Logo aur photo aapke device par hi rehte hain, kahin upload nahi hote.</p>
          </fieldset>

          <fieldset>
            <legend>Har kisi ke naam ka alag post</legend>
            <label className="field">Naam likhein, har line mein ek
              <textarea id="people" rows={4} placeholder={"Priya\nRahul"}></textarea>
            </label>
            <p className="hint">Har naam ka alag post download hoga. Khaali chhodenge to ek hi post banega.</p>
          </fieldset>

          <fieldset>
            <legend>Interactive card</legend>
            <p className="hint">Samne wala tap karke surprise kholta hai, phir music ke saath aapka card chalta hai. Christmas par gift, New Year par countdown, birthday par cake aur Lohri par aag jalti hai.</p>
            <div className="card-actions">
              <button id="card-try" className="btn" type="button">Card chala kar dekhein</button>
              <button id="card-link" className="btn" type="button">Card ka link copy karein</button>
            </div>
            <p id="card-hint" className="hint">Link mein logo, photo aur chehre nahi jaate. Chehre ke saath bhejna ho to video bhejein.</p>
          </fieldset>
        </form>
      </div>

      <section id="card" className="card" aria-label="Interactive card" hidden>
        <canvas id="card-canvas" width="1080" height="1350" role="img" aria-label="Surprise card"></canvas>
        <img id="card-logo" className="card-logo" alt="FreeVid" width="110" height="60" />
        <div className="card-actions">
          <button id="card-open" className="btn primary" type="button">Gift kholein</button>
          <button id="card-close" className="btn" type="button" hidden>Band karein</button>
          <button id="card-mute" className="btn" type="button">Music band karein</button>
        </div>
      </section>

      <dialog id="share-box" aria-labelledby="share-title">
        <h2 id="share-title">Post share karein</h2>
        <div className="seg" id="share-kind">
          <label id="share-video"><input type="radio" name="share-kind" value="video" defaultChecked /><span>Video</span></label>
          <label><input type="radio" name="share-kind" value="gif" /><span>GIF</span></label>
          <label><input type="radio" name="share-kind" value="png" /><span>Photo</span></label>
        </div>
        <button id="share-go" className="btn primary" type="button">Post taiyaar karein</button>
        <p id="share-status" className="hint" role="status"></p>
        <h3>Sirf message bhejein</h3>
        <div className="share-row">
          <a id="share-wa" className="btn" href="https://wa.me/" target="_blank" rel="noopener">WhatsApp par bhejein</a>
          <button id="copy" className="btn" type="button">Caption copy karein</button>
        </div>
        <button id="share-close" className="link" type="button">Band karein</button>
      </dialog>

      <dialog id="saver" aria-labelledby="saver-title">
        <h2 id="saver-title">Post save karein</h2>
        <p>Phone par photo ko daba kar rakhein aur &quot;Save image&quot; chunein. Video ke liye uske menu se download karein. Computer par right-click karke &quot;Save image as&quot; chunein.</p>
        <div id="saver-list"></div>
        <button id="saver-close" className="btn" type="button">Band karein</button>
      </dialog>
    </div>
  );
}
