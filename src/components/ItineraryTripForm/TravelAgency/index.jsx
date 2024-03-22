import { useEffect } from "react"

export default function TravelAgencyForm(props) {
  const { name, visibility, handleInputChange } = props

  return (
    <>
      <div className="form-input-trip">
        <div className="form-input--wrapper">
          <div className='form-input-group w-full'>
            <label htmlFor="">Travel Agency Name</label>
            <input type="text" name={`${name}_travel_agency_name`} onChange={handleInputChange} className='form-input' />
          </div>
          
          <div className='form-input-group w-full'>
            <label htmlFor="">Travel Agency Email</label>
            <input type="text" name={`${name}_travel_agency_email`} onChange={handleInputChange} className='form-input' />
          </div>
        </div>

        <div className="form-input--wrapper">
          <div className='form-input-group w-full'>
            <label htmlFor="">Travel Agency Phone</label>
            <input type="text" name={`${name}_travel_agency_phone`} onChange={handleInputChange} className='form-input' />
          </div>
          <div className='form-input-group w-full'>
            <label htmlFor="">Contact Name</label>
            <input type="text" name={`${name}_travel_agency_contact_name`} onChange={handleInputChange} className='form-input' />
          </div>
        </div>

        <div className="form-input--wrapper">
          <div className='form-input-group w-full'>
            <label htmlFor="">Travel Agency Code</label>
            <input type="text" name={`${name}_travel_agency_code`} onChange={handleInputChange} className='form-input' />
          </div>
          <div className='form-input-group w-full'>
            <label htmlFor="">Travel Agency Url</label>
            <input type="text" name={`${name}_travel_agency_url`} onChange={handleInputChange} className='form-input' />
          </div>
        </div>

      </div>
    </>
  )
}