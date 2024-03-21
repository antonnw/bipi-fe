import { useState } from "react"

import { ToggleSwitch } from "../../ToggleSwitch"
import TravelAgencyForm from "./../TravelAgency";

import { handleKeyOnlyNumber } from "../../../utils/currency";

export default function AttractionForm(props) {
  const { name, handleInputChange, setIsTravelAgencyExist, currencies } = props

  const [visibility, setVisibility] = useState(false)

  const types = [
    {
      value: 'Nature',
      label: 'Nature'
    },
    {
      value: 'Landscape',
      label: 'Landscape'
    },
    {
      value: 'Beach',
      label: 'Beach'
    },
    {
      value: 'Travel',
      label: 'Travel'
    },
  ]

  return(
    <div className='form-input-trip'>
      <div className="form-input--wrapper">
        <div className='form-input-group w-full'>
          <label htmlFor="">Name</label>
          <input type="text" name='activities_name' onChange={handleInputChange} className='form-input' required />
        </div>
        <div className='form-input-group w-full'>
          <label htmlFor="">Type</label>
          <select name="activities_type" className="form-input-group form-input simple-select" onChange={handleInputChange} required>
            <option value={''}>Choose</option>
            {types.map((type) => (
              <option key={type.value} value={type.value}>{type.label}</option>
            ))}
          </select>
          {/* <input type="text" name='activities_type' onChange={handleInputChange} className='form-input' /> */}
        </div>
      </div>

      <div className="form-input--wrapper">
        <div className='form-input-group w-full'>
          <label htmlFor="">Currency</label>
          <select name="activities_currency" className="form-input-group form-input simple-select" onChange={handleInputChange} required>
            <option value={''}>Choose</option>
            {currencies.map((type) => (
              <option key={type.value} value={type.value}>{type.label}</option>
            ))}
          </select>
          {/* <input type="text" name='activities_currency' onChange={handleInputChange} className='form-input' /> */}
        </div>
        <div className='form-input-group w-full'>
          <label htmlFor="">Price</label>
          <input type="text" name='activities_price' onChange={handleInputChange} onKeyDown={handleKeyOnlyNumber} defaultValue={"0"} className='form-input' required/>
        </div>
      </div>

      <div className='form-input-group w-full'>
        <label htmlFor="">Address</label>
        <input type="text" name='activities_address' onChange={handleInputChange} className='form-input' required />
      </div>

      <div className='form-input-group'>
        <label htmlFor="">Notes</label>
        <input type="text" name='activities_notes' onChange={handleInputChange} className='form-input' required />
      </div>

      <>
        <div className="toggle-switch--container">
          <ToggleSwitch value={visibility} setValue={setVisibility} setIsTravelAgencyExist={setIsTravelAgencyExist} />
          <span className="label">Travel Agency ?</span>
        </div>
        {visibility && <TravelAgencyForm name={name.toLowerCase()} visibility={visibility} setValue={setVisibility} handleInputChange={handleInputChange} />}
      </>
    </div>
  )
}