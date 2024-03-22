import { useEffect, useState } from "react"

import { ToggleSwitch } from "../../ToggleSwitch"
import TravelAgencyForm from "./../TravelAgency";
import { Dropdown } from "../../";

export default function TransportationForm(props) {
  const { name, handleInputChange, setIsTravelAgencyExist } = props

  const [visibility, setVisibility] = useState(false)

  const types = [
    {
      value: 'Flight',
      label: 'Flight'
    },
    {
      value: 'Train',
      label: 'Train'
    },
    {
      value: 'Car',
      label: 'Car'
    },
    {
      value: 'Bus',
      label: 'Bus'
    },
  ]

  return(
    <div className='form-input-trip'>
      <div className="form-input--wrapper">
        <div className='form-input-group w-full'>
          <label htmlFor="">Transportation's Name</label>
          <input type="text" name='transportation_name' onChange={handleInputChange} className='form-input' />
        </div>
        <div className='form-input-group w-full'>
          <label htmlFor="">Type</label>
          <select name="transportation_type" className="form-input-group form-input simple-select" onChange={handleInputChange}>
            <option value={""}>Choose</option>
            {types.map((type) => (
              <option key={type.value} value={type.value}>{type.label}</option>
            ))}
          </select>
          {/* <input type="text" name='transportation_type' onChange={handleInputChange} className='form-input' /> */}
        </div>
      </div>

      <div className="form-input--wrapper">
        <div className='form-input-group w-full'>
          <label htmlFor="">Depart Terminal</label>
          <input type="text" name='transportation_depart_terminal' onChange={handleInputChange} className='form-input' />
        </div>
        <div className='form-input-group w-full'>
          <label htmlFor="">Depart Gate</label>
          <input type="text" name='transportation_depart_gate' onChange={handleInputChange} className='form-input' />
        </div>
      </div>

      <div className="form-input--wrapper">
        <div className='form-input-group w-full'>
          <label htmlFor="">Arrive Terminal</label>
          <input type="text" name='transportation_arrive_terminal' onChange={handleInputChange} className='form-input' />
        </div>
        <div className='form-input-group w-full'>
          <label htmlFor="">Arrive Gate</label>
          <input type="text" name='transportation_arrive_gate' onChange={handleInputChange} className='form-input' />
        </div>
      </div>

      <div className='form-input-group'>
        <label htmlFor="">Seat</label>
        <input type="text" name='transportation_seat' onChange={handleInputChange} className='form-input' />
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