import Particles from './Particles';

const colors = ['#555552', '#85857f'];
const settings = {
  particleColors: colors,
  speed: 0.03,
  particleSpread: 3,
  cameraDistance: 25,
  particleBaseSize: 45,
  sizeRandomness: 0.5,
  glow: 0.1,
  twinkle: 0.05,
  opacity: 0.2,
  particleHoverFactor: 0.2,
  pixelRatio: 1,
  moveParticlesOnHover: true,
  connections: false,
  clickBurst: false,
  intro: false,
};

export default function AboutParticles() {
  return (
    <div aria-hidden="true" className="about-particles pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <Particles {...settings} particleCount={55} className="hidden md:block" />
      <Particles {...settings} particleCount={25} className="md:hidden" />
    </div>
  );
}
