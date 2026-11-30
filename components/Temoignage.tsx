import { RESULTATS_NON_TYPIQUES, TEMOIGNAGE_SOURCE, type TemoignageId, temoignages } from "@/lib/content";

/** Une citation texte (pas une fausse capture d'écran). Le message est affiché tel quel. */
export function Temoignage({ id }: { id: TemoignageId }) {
  return (
    <figure className="h-full rounded-r-2xl border-l-4 border-[#2b7549] bg-[#2b7549]/12 px-4 py-3.5 text-left">
      <blockquote className="leading-snug font-semibold">{`« ${temoignages[id].texte} »`}</blockquote>
      <figcaption className="mt-2 text-sm text-doux">{TEMOIGNAGE_SOURCE}</figcaption>
    </figure>
  );
}

/** Plusieurs témoignages. La mention « résultats non typiques » suit dès qu'un des messages parle d'argent. */
export function Temoignages({
  ids,
  className = "",
  grille = "",
  entete = false,
}: {
  ids: TemoignageId[];
  className?: string;
  grille?: string;
  /** Étiquette « Témoignages » + petit titre au-dessus, pour qu'on sache tout de suite ce que c'est. */
  entete?: boolean;
}) {
  return (
    <div className={className}>
      {entete && (
        <div className="mb-4">
          <p className="etiquette-verte">Témoignages</p>
          <p className="sous mt-2 text-lg">{"Ce qu'ils m'écrivent sur Instagram"}</p>
        </div>
      )}
      <ul className={`grid gap-3 ${grille}`}>
        {ids.map((id) => (
          <li key={id}>
            <Temoignage id={id} />
          </li>
        ))}
      </ul>
      {ids.some((id) => temoignages[id].montant) && <p className="mt-3 text-sm leading-snug text-doux">{RESULTATS_NON_TYPIQUES}</p>}
    </div>
  );
}
