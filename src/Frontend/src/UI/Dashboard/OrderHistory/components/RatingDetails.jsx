import { ROLE } from '../../../../api/EnumRoles'
import { formatDateTime } from '../../../../utils/format'
import StarRating from '../../../Rating/StarRating'

export default function RatingDetails({ rating, maxScore, role}) {
    const max = maxScore ?? 5
    return (
        <div className="rating-details">
            <strong>Rated</strong>
            {role == ROLE.COURIER ? <></>:<span>Store <StarRating value={rating.storeScore} max={max} /></span>}
            {role == ROLE.STORE ? <></>:<span>Courier <StarRating value={rating.courierScore} max={max} /></span>}
            <span>Rated at: {formatDateTime(rating.ratedAt)}</span>
        </div>
    )
}
