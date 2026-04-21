export function AnimatedBackground() {
  return (
    <div className="animated-bg" aria-hidden="true">
      {/* Mesh gradient blobs */}
      <div className="mesh-blob blob-1" />
      <div className="mesh-blob blob-2" />
      <div className="mesh-blob blob-3" />
      <div className="mesh-blob blob-4" />

      {/* Floating geometric shapes */}
      <div className="geo-shape shape-ring shape-1" />
      <div className="geo-shape shape-ring shape-2" />
      <div className="geo-shape shape-triangle shape-3" />
      <div className="geo-shape shape-square shape-4" />
      <div className="geo-shape shape-dot shape-5" />
      <div className="geo-shape shape-dot shape-6" />
      <div className="geo-shape shape-dot shape-7" />
      <div className="geo-shape shape-cross shape-8" />
      <div className="geo-shape shape-cross shape-9" />
      <div className="geo-shape shape-ring shape-10" />

      {/* Meteor streaks */}
      <div className="meteor meteor-1" />
      <div className="meteor meteor-2" />
      <div className="meteor meteor-3" />

      {/* Grid overlay */}
      <div className="grid-overlay" />
    </div>
  )
}
