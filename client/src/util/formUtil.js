import { Asterisk } from "lucide-react"

export const ADMIN_MIN_AGE = 21
export const USER_MIN_AGE = 16
export const ADMIN_STATUS = ['YES', 'NO']

export const PROVINCES = ['Eastern Cape', 'Free State', 'Gauteng', 'KwaZulu-Natal', 'Limpopo', 'Mpumalanga', 'Northern Cape', 'North West', 'Western Cape']

export const RequiredMark = () => {
    <small><Asterisk color='#C22419' fontWeight={700} size={12} aria-hidden='true' focusable='false' /></small>
}