export function RobotScene() {
  return (
    <div className="robot-scene" aria-hidden="true">
      {/* Main robot */}
      <div className="robot">
        <div className="robot-antenna">
          <div className="antenna-ball" />
          <div className="antenna-stick" />
        </div>
        <div className="robot-head">
          <div className="robot-eye left" />
          <div className="robot-eye right" />
          <div className="robot-mouth" />
        </div>
        <div className="robot-neck" />
        <div className="robot-body">
          <div className="robot-chest-light" />
          <div className="robot-panel">
            <div className="panel-line" />
            <div className="panel-line" />
            <div className="panel-line" />
          </div>
        </div>
        <div className="robot-arms">
          <div className="robot-arm left-arm">
            <div className="arm-upper" />
            <div className="arm-joint" />
            <div className="arm-lower" />
            <div className="arm-hand" />
          </div>
          <div className="robot-arm right-arm">
            <div className="arm-upper" />
            <div className="arm-joint" />
            <div className="arm-lower" />
            <div className="arm-hand" />
          </div>
        </div>
      </div>

      {/* Circuit lines */}
      <svg className="circuit-lines" viewBox="0 0 400 300" fill="none">
        <path className="circuit-path c1" d="M0 150 H80 L100 130 H160 L170 150 H250" />
        <path className="circuit-path c2" d="M400 80 H320 L300 100 H240 L230 80 H180" />
        <path className="circuit-path c3" d="M50 0 V60 L70 80 V140" />
        <path className="circuit-path c4" d="M350 300 V240 L330 220 V160" />
        <circle className="circuit-node cn1" cx="160" cy="130" r="4" />
        <circle className="circuit-node cn2" cx="240" cy="100" r="4" />
        <circle className="circuit-node cn3" cx="70" cy="80" r="3" />
        <circle className="circuit-node cn4" cx="330" cy="220" r="3" />
      </svg>

      {/* Floating code brackets */}
      <span className="floating-code fc1">{'{ }'}</span>
      <span className="floating-code fc2">{'< />'}</span>
      <span className="floating-code fc3">{'( )'}</span>
      <span className="floating-code fc4">{'[ ]'}</span>
      <span className="floating-code fc5">{'=> '}</span>

      {/* Gear */}
      <div className="gear gear-1">
        <svg viewBox="0 0 100 100" fill="none">
          <path d="M50 15 L55 25 L65 20 L63 32 L75 32 L68 42 L80 48 L70 53 L75 65 L63 60 L65 72 L55 67 L50 78 L45 67 L35 72 L37 60 L25 65 L30 53 L20 48 L32 42 L25 32 L37 32 L35 20 L45 25 Z" stroke="currentColor" strokeWidth="1.5"/>
          <circle cx="50" cy="47" r="12" stroke="currentColor" strokeWidth="1.5"/>
        </svg>
      </div>
      <div className="gear gear-2">
        <svg viewBox="0 0 100 100" fill="none">
          <path d="M50 15 L55 25 L65 20 L63 32 L75 32 L68 42 L80 48 L70 53 L75 65 L63 60 L65 72 L55 67 L50 78 L45 67 L35 72 L37 60 L25 65 L30 53 L20 48 L32 42 L25 32 L37 32 L35 20 L45 25 Z" stroke="currentColor" strokeWidth="1.5"/>
          <circle cx="50" cy="47" r="12" stroke="currentColor" strokeWidth="1.5"/>
        </svg>
      </div>
    </div>
  )
}
