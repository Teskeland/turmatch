import { BatteryFull, Signal, Wifi } from 'lucide-react'

export function StatusBar() {
  return (
    <div className="status-bar" aria-hidden="true">
      <span>9:41</span>
      <div>
        <Signal size={16} fill="currentColor" />
        <Wifi size={16} />
        <BatteryFull size={18} />
      </div>
    </div>
  )
}
