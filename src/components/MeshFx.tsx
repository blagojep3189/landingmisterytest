/** Animirani aurora / mesh gradient sloj. Stavi unutar `relative overflow-hidden` kontejnera. */
export default function MeshFx({ className = '' }: { className?: string }) {
  return <div className={`mesh ${className}`} aria-hidden="true" />
}
