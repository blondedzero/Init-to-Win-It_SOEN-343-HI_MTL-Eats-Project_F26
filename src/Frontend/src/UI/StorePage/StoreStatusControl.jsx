import { useEffect, useState } from 'react'
import { changeStoreStatus, getMyStore, STORESTATUS } from '../../api/Store'
import { logSuccess } from '../Console/consoleLog'
import "./status-control.css"

export default function StoreStatusControl({store, setStatus, error, busy}) {

  if (!store) {
    return error
      ? <span className="dash-error" role="alert">{error}</span>
      : <span className="dash-muted">Loading store status…</span>
  }

  return (
    <>
    <div className="store-status-control">
  
      <div className={`dash-badge dash-badge-${store.status.toLowerCase()}`}>
        {store.status}
      </div>
      <div className='buttons'>
      <button
        type="button"
        className="dash-button"
        disabled={busy || store.status === STORESTATUS.OPEN}
        onClick={() => setStatus(STORESTATUS.OPEN)}
      >
        Open Store
      </button>
      <button
        type="button"
        className="dash-button dash-button-light"
        disabled={busy || store.status === STORESTATUS.PAUSED}
        onClick={() => setStatus(STORESTATUS.PAUSED)}
      >
        Pause Store
      </button>
      <button
        type="button"
        className="dash-button dash-button-danger"
        disabled={busy || store.status === STORESTATUS.CLOSED}
        onClick={() => setStatus(STORESTATUS.CLOSED)}
      >
        Close Store
      </button>
      </div>
            
    </div>
    </>
  )
}