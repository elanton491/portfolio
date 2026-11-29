import '../styles/Background.scss'

function Atom({ position }: { position: 'left' | 'right' }) {
  return (
    <div className={`space-background__atom space-background__atom--${position}`}>
      <span className="space-background__electron-orbit" />
      <span className="space-background__electron-orbit" />
      <span className="space-background__electron-orbit" />
      <span className="space-background__nucleus" />
    </div>
  )
}

export default function Background() {
  return (
    <div className="space-background" aria-hidden="true">
      <div className="space-background__grid" />
      <div className="space-background__orbit space-background__orbit--left" />
      <div className="space-background__orbit space-background__orbit--right" />
      <Atom position="left" />
      <Atom position="right" />
    </div>
  )
}
