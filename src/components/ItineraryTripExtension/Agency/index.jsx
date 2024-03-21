import { useState } from 'react';

export default function AgencyExtension(props) {
  const { trip, IoTriangle, tripAgencyExpand, setTripAgencyExpand } = props;

  return(
    <div className='sub-extension-information--container'>
      <div className='btn-more-information--container no-margin'>
        <button type='button' className='btn-more-information' onClick={() => setTripAgencyExpand(!tripAgencyExpand)}>
          <IoTriangle className={`${tripAgencyExpand && 'opened' }`}/>
        </button>
        <h5>Travel Agency</h5>
      </div>

      <div className='sub-extension-content--parent'>
        {trip.tripTravelAgency.map((data, index) => 
          <div key={data.id} className={`sub-extension-content--wrapper ${tripAgencyExpand && 'visible'}`}>
            <div className='sub-extension-content--container'>
              <div className='extension-content'>
                <span className='full'>Travel Agency</span>
                <span>:</span>
                <span className='full'>{data.name}</span>
              </div>

              <div className='extension-content'>
                <span className='full'>Contact Name</span>
                <span>:</span>
                <span className='full'>{data.contactName}</span>
              </div>

              <div className='extension-content'>
                <span className='full'>Phone Number</span>
                <span>:</span>
                <span className='full'>{data.phoneNumber}</span>
              </div>

              <div className='extension-content'>
                <span className='full'>Email</span>
                <span>:</span>
                <span className='full'>{data.email}</span>
              </div>

              <div className='extension-content'>
                <span className='full'>Confirmation Code</span>
                <span>:</span>
                <span className='full'>{data.confirmationCode}</span>
              </div>

              <div className='extension-content'>
                <span className='full'>Agency Url</span>
                <span>:</span>
                <span className='full'><a href={data.agencyUrl} target="_blank" rel="noopener noreferrer">{data.agencyUrl}</a></span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}