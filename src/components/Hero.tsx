import { getCopy } from "@/content/copy";
import { FeatureIcon } from "./FeatureIcon";
import { HeroScene } from "./HeroScene";
import { Orb } from "./Orb";

export async function Hero() {
  const { hero, features } = await getCopy();
  return (
    <header className="hero" id="top">
      <HeroScene />
      <div className="spacer"></div>
      <div className="hc pad">
        <p className="eyebrow">{hero.eyebrow}</p>
        <h1>
          <span>{hero.left}</span>
          <Orb className="orb" color="#fff" />
          <span>{hero.right}</span>
          <span className="sr-only"> {hero.h1Extra}</span>
        </h1>
        <p className="sub">{hero.sub}</p>
        <div className="cta">
          <a className="btn o" href="#contact">{hero.cta}</a>
          <a className="btn d" href="#work"><span className="arr">→</span>{hero.seeWork}</a>
        </div>
      </div>
      <div className="spacer"></div>
      <div className="feat">
        {features.map((f) => (
          <div className="ft" key={f.icon}>
            <FeatureIcon kind={f.icon} />
            <span>{f.lines[0]}<br />{f.lines[1]}</span>
          </div>
        ))}
      </div>
    </header>
  );
}
