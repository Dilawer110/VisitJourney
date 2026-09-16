export type VisitStatus = 'visited' | 'billed' | 'not_found' | 'closed' | 'shifted'

export interface Outlet {
  id: string
  code: string
  name: string
  alternate_name: string | null
  channel: string | null
  sub_channel: string | null
  day: string
  is_new: boolean
  latitude: number | null
  longitude: number | null
}

export interface OutletWithStatus extends Outlet {
  status: VisitStatus | 'remaining'
}
