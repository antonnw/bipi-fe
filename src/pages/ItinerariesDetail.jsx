import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

import styled from 'styled-components'
import Swal from 'sweetalert2';
import { intervalToDuration } from 'date-fns';

import { getItinerary, readItinereary } from '../data/itinerary';
import { LoadingScreen } from '../components/index';
import { formatDate, getDateTime } from '../utils/formatDate';


const Container = styled.div`
  @import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@500&family=Kanit&family=Press+Start+2P&display=swap");
  font-family: "DM Sans", sans-serif;

  width: 100%;
  max-width: 1024px;
  
  margin: auto;
  padding: 4rem 0 8rem;
  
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

  display: flex;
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

export function ItinerariesDetail() {
  const params = useParams()

  const [itineraryDetail, setItineraryDetail] = useState(null)
  const [isFetching, setIsFetching] = useState(true)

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
    </Container>
  )
}