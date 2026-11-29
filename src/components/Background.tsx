import '../styles/Background.scss'

export default function Background() {
  return (
    <div className="space-background" aria-hidden="true">
      <div className="space-background__grid" />
      <div className="space-background__orbit space-background__orbit--left" />
      <div className="space-background__orbit space-background__orbit--right" />
      <div className="space-background__planet space-background__planet--left" />
      <div className="space-background__planet space-background__planet--right" />
      <div className="space-background__moon" />
    </div>
  )
}
