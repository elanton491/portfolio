import { useEffect, useId, useRef, type ReactNode } from 'react'
import './TileDetailsModal.scss'

export default function TileDetailsModal({ title, children }: { title: string; children: ReactNode }) {
  const trigger = useRef<HTMLButtonElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const modal = dialog.current
    const tile = modal?.closest('article')
    if (!modal || !tile) return

    const openFromTile = (event: MouseEvent) => {
      if (event.defaultPrevented || !(event.target instanceof Element)) return
      if (event.target.closest('button, a, input, label, select, textarea, dialog')) return
      if (modal.open || window.getSelection()?.type === 'Range') return

      trigger.current?.focus({ preventScroll: true })
      modal.showModal()
    }

    tile.addEventListener('click', openFromTile)
    return () => tile.removeEventListener('click', openFromTile)
  }, [])

  return (
    <>
      <h3>
        <button
          ref={trigger}
          className="tile-details-trigger"
          type="button"
          aria-haspopup="dialog"
          onClick={() => dialog.current?.showModal()}
        >
          {title}
        </button>
      </h3>
      <dialog ref={dialog} className="tile-details-modal" aria-labelledby={titleId}>
        <h2 id={titleId}>{title}</h2>
        {children}
        <form method="dialog">
          <button type="submit">Close</button>
        </form>
      </dialog>
    </>
  )
}
