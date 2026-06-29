import { formatDistanceToNow, format } from 'date-fns'

export function relativeTime(iso: string) {
  return formatDistanceToNow(new Date(iso), { addSuffix: true })
}

export function shortDate(iso: string) {
  return format(new Date(iso), 'MMM d, yyyy')
}

export function shortDateTime(iso: string) {
  return format(new Date(iso), 'MMM d, h:mm a')
}

export function currency(n: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n)
}

export function pct(n: number) {
  return `${n.toFixed(1)}%`
}

export function duration(sec: number) {
  if (sec < 60) return `${sec}s`
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return s > 0 ? `${m}m ${s}s` : `${m}m`
}

export function number(n: number) {
  return new Intl.NumberFormat('en-US').format(n)
}
