import { useState } from "react"

import { ToggleSwitch } from "../../ToggleSwitch"
import TravelAgencyForm from "./../TravelAgency";

export default function AccomodationForm(props) {
  const { name, handleInputChange, setIsTravelAgencyExist } = props

  const [visibility, setVisibility] = useState(false)

  const types = [
    {
      value: 'Hotel',
      label: 'Hotel'
    },
    {
      value: 'Homestay',
      label: 'Homestay'
    },
    {
      value: 'Apartment',
      label: 'Apartment'
    },
  ]

  return(
    <div className='form-input-trip'>
      <div className="form-input--wrapper">
        <div className='form-input-group w-full'>
          <label htmlFor="">Lodging Name</label>
          <input type="text" name='lodging_name' onChange={handleInputChange} className='form-input' />
        </div>
        <div className='form-input-group w-full'>
          <label htmlFor="">Type</label>
          <select name="lodging_type" className="form-input-group form-input simple-select" onChange={handleInputChange}>
            <option value={null}>Choose</option>
            {types.map((type) => (
              <option key={type.value} value={type.value}>{type.label}</option>
            ))}
          </select>
          {/* <input type="text" name='lodging_type' onChange={handleInputChange} className='form-input' /> */}
        </div>
      </div>

      <div className="form-input--wrapper">
        <div className='form-input-group w-full'>
          <label htmlFor="">Check In</label>
          <input type="datetime-local" name='lodging_checkin' onChange={handleInputChange} className='form-input' />
        </div>
        <div className='form-input-group w-full'>
          <label htmlFor="">Check Out</label>
          <input type="datetime-local" name='lodging_checkout' onChange={handleInputChange} className='form-input' />
        </div>
      </div>

      <div className="form-input--wrapper">
        <div className='form-input-group w-full'>
          <label htmlFor="">Room Number</label>
          <input type="text" name='lodging_room_number' onChange={handleInputChange} className='form-input' />
        </div>
        <div className='form-input-group w-full'>
          <label htmlFor="">Address</label>
          <input type="text" name='lodging_address' onChange={handleInputChange} className='form-input' />
        </div>
      </div>

      <div className='form-input-group'>
        <label htmlFor="">Notes</label>
        <input type="text" name='lodging_notes' onChange={handleInputChange} className='form-input' />
      </div>

      <>
        <div className="toggle-switch--container">
          <ToggleSwitch value={visibility} setValue={setVisibility} setIsTravelAgencyExist={setIsTravelAgencyExist}/>
          <span className="label">Travel Agency ?</span>
        </div>
        {visibility && <TravelAgencyForm name={name.toLowerCase()} visibility={visibility} setValue={setVisibility} handleInputChange={handleInputChange} />}
      </>
    </div>
  )
}