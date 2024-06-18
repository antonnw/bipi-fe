import { Link } from 'react-router-dom';

import { ImageComponent } from '../Image'
import './style.css'

import { HiArrowUpRight } from "react-icons/hi2";

export function CardPopularDestination(props) {
  const { data } = props;

  return (
    <Link to={`/itineraries/${data.id}`}>
      <div className='card-popular-destination--container'>
        <div className='image-section'>
          <ImageComponent src={data?.thumbnail ?? '' } alt={data.title} />
        </div>

        <div className='content-section'>
          <div className='sub-content--container'>
            <h3 className='title-card'>{data.name}</h3>
            <span className='link-active'><Link to={`/user-articles/${data?.user?.username ?? ''}`}>{`@${data?.user?.username ?? ''}`}</Link></span>
          </div>
          <div className='sub-content--container'>
            <span className='sub-content-text color-blue-old'>$0.00</span>
            <span className='sub-content-text color-gray'><HiArrowUpRight /> 3 Days</span>
          </div>
        </div>
      </div>
    </Link>
  )
}