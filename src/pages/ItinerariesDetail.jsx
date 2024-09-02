import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

import styled from 'styled-components'
import Swal from 'sweetalert2';
import { intervalToDuration } from 'date-fns';

import { getItinerary, readItinereary } from '../data/itinerary';
import { LoadingScreen } from '../components/index';
import { formatDate, getDateTime } from '../utils/formatDate';

import { FaRegDotCircle } from "react-icons/fa";
import { FaPlaneDeparture } from "react-icons/fa6";


const Container = styled.div`
  @import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@500&family=Kanit&family=Press+Start+2P&display=swap");
  font-family: "DM Sans", sans-serif;

  width: 100%;
  max-width: 1024px;
  
  margin: auto;
  // padding: 4rem 0 8rem;
  
  display: flex;
  flex-direction: column;
  background-color: #FEFDFF;
  
  @media only screen and (min-width: 1280px) {
    padding: 8rem 0 0;
    max-width: 1236px;
  }

  @media only screen and (min-width: 1536px) {
    max-width: 1536px;
  }

`;

const Card = styled.div`
  width: 100%;
  height: 700px;

  border-radius: 12px;
  
  box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);

  background-image: ${(props) => props.src ? `url(${props.src})` : 'url("https://images.unsplash.com/photo-1486299267070-83823f5448dd?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")'};
  background-repeat: no-repeat;
  background-size: cover;
  overflow: hidden;

  color: white;

  display: none;
  // display: flex;
  justify-content: end;
`;

const CardContent = styled.div`
  width: 100%;

  display: flex;
  flex-direction: column;
  gap: 1rem;

  background: rgba(0, 0, 0, 0.8);

  border-radius: 16px 0 0 16px;
  padding: 2rem 1.5rem;

  
  @media only screen and (min-width: 768px) {
    width: 50%;
  }
`;

const CardTitleContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
  width: 100%;
`;

const CardTitle = styled.h1`
  font-size: 2.5em;
  font-weight: 800;
  margin: 0 0 1rem;
  padding: 0;

  
  @media only screen and (min-width: 1536px) {
    font-size: 3.5em;
  }
`;

const CardInformationText = styled.span`
  font-size: 1em;
  margin: 0;
  padding: 0;

  a {
    color: white;

    &:hover {
      color: blue;
    }
  }
`;

const CardText = styled.span`
  font-size: 1.5em;
  font-weight: 600;
  
  @media only screen and (min-width: 1536px) {
    font-size: 2em;
  }
`

const TripList = styled.div`
  .title-trip-list {
    padding-bottom: 0.5rem;
    border-bottom: 1px solid white;
  }

  .trip-item--container {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;

    max-height: 650px;
    overflow: hidden;
    overflow-y: auto;
  }
`;

const TripItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;

  .date-time {
    font-size: 0.9em;
  }
  
  .activites {
    font-size: 0.9em;
  }
`;

const Card2 = styled.div`
  width: 100%;
  height: 100vh;

  display: flex;
  position: relative;
  
  background-image: ${(props) => props.src ? `url(${props.src})` : 'url("https://images.unsplash.com/photo-1486299267070-83823f5448dd?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")'};
  background-repeat: no-repeat;
  background-size: cover;
  background-position: bottom;
`;

const CardOverlay = styled.div`
  width: 100%;
  height: ${(props) => props.height};

  transition: height 0.5s ease;

  background: black;
  border-radius: 2rem;

  position: absolute;
  bottom: 0;

  display: flex;
  flex-direction: column;
  padding: 1rem 2rem;

  .swipe-indicator {
    width: 100px;
    height: 5px;

    align-self: center;

    background-color: rgba(255, 255, 255, 0.4);
    border-radius: 12px;
    cursor: pointer;
  }

  .content {
    color: white;
    
    display: flex;
    flex-direction: column;
    margin-top: 2rem;

    .title {
      font-size: 1.4em;
      line-height: 1rem;
      margin-top: 0.6rem;
      letter-spacing: 2px;
    }

    .code {
        letter-spacing: 2px;
        font-size: 0.7em;
    }

    .desc {
      font-size: 0.9;
      margin-top: 1rem;

      // max-width: 300px;
      // white-space: nowrap;
      // overflow: hidden;
      // text-overflow: ellipsis;

      
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
    }
  }

  .detail-content {
    display: flex;
    gap: 5px;
    margin-top: 0.8rem;

    &.hor {
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
    }

    &.ver {
      flex-direction: column;
    }

    .title {
      font-size: 1.1em;
      font-weight; 600;
    }

    .sub-title {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-top: 0.7rem;

      .photo-profile {
        width: 28px;
        height: 28px;

        border-radius: 9999px;
        overflow: hidden;

        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      }

      span {
        font-size: 1em;
        font-weight: 400;
        color: rgba(255, 255, 255, 0.5);
      }
    }
  }

  .trip-creator {
    display: flex;
    flex-direction: column;
    gap: 5px;
  }

  .trip-duration {
    display: flex;
    flex-direction: column;
    gap: 5px;
  }

  .trip-list {
    margin-top: 1.5rem;

    .icon {
      width: 25px;
      height: 25px;

      margin-left: 1rem;
    }

    .list {
      margin: 0.5rem 0 0;
      padding: 0;
      list-style: none;

      display: flex;
      flex-direction: column;
      gap: 5px;

      .trip-content {
        display: flex;
        align-items: center;
        gap: 10px;
      }
    }
  }
`;

export function ItinerariesDetail() {
  const params = useParams()

  const [itineraryDetail, setItineraryDetail] = useState(null)
  const [isFetching, setIsFetching] = useState(true)

  const [overlayHeight, setOverlayHeight] = useState('21%')
  const [overlayOpen, setOverlayOpen] = useState(false)

  let startY;

  const handleTouchStart = (e) => {
      startY = e.touches[0].clientY;
  };

  const handleTouchMove = (e) => {
    const currentY = e.touches[0].clientY;
    if (startY > currentY + 50) { // Swipe up
        setOverlayHeight('60%'); // Increased height
        setOverlayOpen(true)
    } else if (startY < currentY - 50) { // Swipe down
        setOverlayHeight('21%'); // Original height
        setOverlayOpen(false)
      }
};

  useEffect(() => {
    const fetchingData = async(id) => {
      const result = await getItinerary(id, true)

      if (result.code !== 200) {
        setIsFetching(false)
        return Swal.fire({ title: 'Someting went wrong', text: 'Error Occured', icon: 'error'})
      }
      const itinerary = result.data

      const itineraryStartDate = getDateTime(itinerary.startDate)
      const itineraryEndDate = getDateTime(itinerary.endDate)

      const itineraryDuration = intervalToDuration({
        start: new Date(itineraryStartDate.years, itineraryStartDate.months, itineraryStartDate.days, itineraryStartDate.hours, itineraryStartDate.minutes, itineraryStartDate.seconds),
        end: new Date(itineraryEndDate.years, itineraryEndDate.months, itineraryEndDate.days, itineraryEndDate.hours, itineraryEndDate.minutes, itineraryEndDate.seconds)
      })

      const addDurationsInDays = {
        ...itinerary,
        itineraryDuration
      }

      setItineraryDetail(addDurationsInDays)
      setIsFetching(false)
    }

    const readCurrentItinerary = async(id) => {
      const result = await readItinereary(id)

      if (result.code !== 200) {
        return Swal.fire({ title: 'Someting went wrong', text: 'read itinerary fail...', icon: 'error'})
      }

      /** do next thing */
    }

    if (params.slug) {
      fetchingData(params.slug)
      readCurrentItinerary(params.slug)
    }
  }, [params])

  if (isFetching || !itineraryDetail) return <div className='d-flex justify-content-center align-items-center' style={{ padding: '20rem 0' }}><LoadingScreen /></div>

  return (
    <Container>
      <Card src={itineraryDetail?.thumbnail ?? 'https://plus.unsplash.com/premium_photo-1676393904171-738ff11eceaa?q=80&w=2072&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'}>
        <CardContent>
          <div className='d-flex mb-4'>
            <CardTitleContainer>
              <CardTitle>{itineraryDetail?.name ?? ''}</CardTitle>
              <CardInformationText>Code : #{itineraryDetail.code}</CardInformationText>
              <CardInformationText>Destination : {itineraryDetail.destinationCountry}</CardInformationText>
              <CardInformationText>Duration : {`${formatDate(itineraryDetail.startDate, 'dd MMM yyyy')} - ${formatDate(itineraryDetail.endDate, 'dd MMM yyyy')} (${itineraryDetail.itineraryDuration.days} days)`}</CardInformationText>
              <hr style={{ width: '100%', height: 1, border: 'none', outline: 'none', background: 'white' }} />
              <CardInformationText>Creator : <Link to={`/user-articles/${itineraryDetail?.user?.username}`}>@{itineraryDetail?.user?.username ?? '-'}</Link></CardInformationText>
              <CardInformationText>Created : {formatDate(itineraryDetail.createdAt, 'dd MMM yyyy')}</CardInformationText>

              <div className='mt-5 d-none'>
                <CardText>{`${formatDate(itineraryDetail.startDate, 'dd MMM yyyy')} - ${formatDate(itineraryDetail.endDate, 'dd MMM yyyy')} (${itineraryDetail.itineraryDuration.days} days)`}</CardText>
              </div>
            </CardTitleContainer>

            {/* <div className='d-none flex-column gap-1'>
              <span>By : @{itineraryDetail?.user?.username ?? '-'}</span>
              <span>Created : {formatDate(itineraryDetail.createdAt, 'dd MMM yyyy')}</span>
            </div> */}
          </div>

          <TripList className='flex-grow-1'>
            <h3 className='title-trip-list'>Trip List</h3>
            <div className='trip-item--container'>
              {itineraryDetail.itineraryTrip.length > 0
                ?
                  itineraryDetail
                  .itineraryTrip
                  .sort((a, b) => Date.parse(new Date(a.startDate)) - Date.parse(new Date(b.startDate)))
                  .map((data, _) => (
                  <TripItem key={_}>
                    <span className='date-time'>{formatDate(data.startDate, 'dd/MM/yyyy - HH:mm a')}</span>
                    <span>&#9679;</span>
                    <span className='activities'>{data.title}</span>
                  </TripItem>
                ))
                :
                <span>No trip added...</span>
              }
            </div>
          </TripList>
        </CardContent>
      </Card>

      <Card2 src={itineraryDetail?.thumbnail ?? 'https://plus.unsplash.com/premium_photo-1676393904171-738ff11eceaa?q=80&w=2072&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'}>
        <CardOverlay
          height={overlayHeight}>
          <div 
            className='swipe-indicator' 
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}></div>
          <div className='content'>
            {overlayOpen 
              ? <>
                  <span className='code'>Code : #{itineraryDetail.code}</span>
                  <h1 className='title'>{itineraryDetail?.name ?? ''}</h1>

                  <p className='desc'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. </p>

                  <div class='detail-content hor'>
                    <div className='trip-creator'>
                      <span className='title'>Creator</span>

                      <div className='sub-title'>
                        <div className='photo-profile'>
                          <img src={itineraryDetail?.user?.traveler?.image ?? ''} alt={itineraryDetail?.user?.username} />
                        </div>
                        <span>@{itineraryDetail?.user?.username}</span>
                      </div>
                    </div>

                    <div className='trip-duration'>
                      <span className='title'>Duration</span>

                      <div className='sub-title'>
                        <span>
                          {`${itineraryDetail.itineraryDuration.days} ${itineraryDetail.itineraryDuration.days > 1 ? 'Days' : 'Day'}`}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div class='detail-content ver'>
                    <div className='trip-list'>
                      <span className='title'>
                        Top Trips
                        <FaPlaneDeparture className='icon' />
                      </span>

                      <ul className='list'>
                      {itineraryDetail.itineraryTrip.length > 0
                        ?
                          itineraryDetail
                          .itineraryTrip
                          .sort((a, b) => Date.parse(new Date(a.startDate)) - Date.parse(new Date(b.startDate)))
                          .slice(0, 3)
                          .map((data, _) => (
                            <li key={_} className='trip-content'>
                              <FaRegDotCircle style={{ width: 15, height: 15 }} />
                              <span>{data.title}</span>
                            </li>
                        ))
                        :
                        <li>No trip added...</li>
                      }
                      </ul>
                    </div>
                  </div>
                </>
              : <>
                <h1 className='title'>{itineraryDetail?.name ?? ''}</h1>
              </>
            }
          </div>
        </CardOverlay>
      </Card2>
    </Container>
  )
}