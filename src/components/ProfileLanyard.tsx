import Lanyard from './Lanyard';

export default function ProfileLanyard() {
  return (
    <figure className="relative min-w-0">
      <div className="h-[470px] w-full sm:h-[540px] md:h-[570px]" role="group" aria-label="Kartu profil interaktif Fajri Apriliansyah, Full-stack Developer">
        <Lanyard frontImage="/profile/card-front.svg?v=full-portrait-4" backImage="/profile/card-back.svg" strapImage="/profile/card-strap.svg?v=fajriapril-4" cardColor="#202020" finish="matte" metal="silver" size={0.68} strapLength={0.34} strapWidth={0.7} gravity={0.8} damping={0.75} elasticity={0.3} breeze={0.08} intro={false} />
      </div>
      <figcaption className="text-center text-xs text-muted">Tarik kartunya, atau klik untuk balik.</figcaption>
    </figure>
  );
}
