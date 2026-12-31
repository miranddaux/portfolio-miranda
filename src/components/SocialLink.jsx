import { REDES_SOCIAIS } from "../data/social.js";

export default function SocialLink({ rede }) {
  const { nome, href, icone } = REDES_SOCIAIS[rede];
  const externo = href.startsWith("https://");
  const Tag = href ? "a" : "span";
  const atributos = href
    ? { href, ...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {}) }
    : { "aria-disabled": true, title: `${nome}: em breve` };

  return (
    <Tag className={"social-link"} {...atributos}>
      <span className={`social-link__icon-frame social-link__icon-frame--${rede}`} aria-hidden="true">
        <img className="social-link__icon" src={icone} alt="" width="24" height="24" draggable="false" />
      </span>
      <span className="social-link__name">{nome}</span>
      {!href && <span className="social-link__pending">em breve</span>}
      {externo && <span className="sr-only"> (abre em nova aba)</span>}
    </Tag>
  );
}
