import { useEffect, useState } from "react"

import { ToggleSwitch } from "../../ToggleSwitch"
import TravelAgencyForm from "./../TravelAgency";

import { handleKeyOnlyNumber } from "../../../utils/currency";

export default function CulinaryForm(props) {
  const { name, handleInputChange, setIsTravelAgencyExist, currencies, extensionsData } = props
  const [visibility, setVisibility] = useState(false)

  const types = [
    {
      value: 'Western',
      label: 'Western'
    },
    {
      value: 'Chinese',
      label: 'Chinese'
    },
    {
      value: 'Eastern',
      label: 'Eastern'
    },
  ]

  const [updatedData, setUpdatedData] = useState(
    {
      culinary_name: '',
      culinary_type: '',
      culinary_currency: '',
      culinary_price: '',
      culinary_address: '',
      culinary_notes: '',
      subData: [
        {
          culinary_travel_agency_name: '',
          culinary_travel_agency_email: '',
          culinary_travel_agency_phone: '',
          culinary_travel_agency_contact_name: '',
          culinary_travel_agency_code: '',
          culinary_travel_agency_url: ''
        }
      ],
    }
  )

  useEffect(() => {
    if (extensionsData && extensionsData.length > 0) setUpdatedData(extensionsData[0])
  }, [extensionsData])

  useEffect(() => {
    if (Object.keys(updatedData).length > 0) {
      let isTravelAgentNull = true
      Object.keys(updatedData).forEach(key => {
        if (key.startsWith('subData')) {
          const subDataArray = updatedData[key];
          subDataArray.forEach(obj => { // looping each key object
            Object.keys(obj).forEach(subKey => { // looping each key object value to check if not empty
              const value = obj[subKey];

              if (!value || value !== '') { // check value each key object
                isTravelAgentNull = false;
              }
            });
          });
        }
      })
      setVisibility(!isTravelAgentNull)
    }
  }, [updatedData])

  return(
    <div className='form-input-trip'>
      <div className="form-input--wrapper">
        <div className='form-input-group w-full'>
          <label htmlFor="">Name</label>
          <input type="text" name='culinary_name' value={updatedData.culinary_name} onChange={handleInputChange} className='form-input' required />
        </div>
        <div className='form-input-group w-full'>
          <label htmlFor="">Type</label>
          <select name="culinary_type" value={updatedData.culinary_type} className="form-input-group form-input simple-select" onChange={handleInputChange} required>
            <option value={null}>Choose</option>
            {types.map((type) => (
              <option key={type.value} value={type.value}>{type.label}</option>
            ))}
          </select>
          {/* <input type="text" name='culinary_type' onChange={handleInputChange} className='form-input' /> */}
        </div>
      </div>

      <div className="form-input--wrapper">
        <div className='form-input-group w-full'>
          <label htmlFor="">Currency</label>
          <select name="culinary_currency" value={updatedData.culinary_currency} className="form-input-group form-input simple-select" onChange={handleInputChange} required>
            <option value={null}>Choose</option>
            {currencies.map((type) => (
              <option key={type.value} value={type.value}>{type.label}</option>
            ))}
          </select>
          {/* <input type="text" name='culinary_currency' onChange={handleInputChange} className='form-input' /> */}
        </div>
        <div className='form-input-group w-full'>
          <label htmlFor="">Price</label>
          <input type="text" name='culinary_price' value={updatedData.culinary_price} onChange={handleInputChange} onKeyDown={handleKeyOnlyNumber} defaultValue={"0"} className='form-input' required />
        </div>
      </div>

      <div className='form-input-group'>
        <label htmlFor="">Address</label>
        <input type="text" name='culinary_address' value={updatedData.culinary_address} onChange={handleInputChange} className='form-input' required />
      </div>

      <div className='form-input-group'>
        <label htmlFor="">Notes</label>
        <input type="text" name='culinary_notes' value={updatedData.culinary_notes} onChange={handleInputChange} className='form-input' required />
      </div>

      <>
        <div className="toggle-switch--container">
          <ToggleSwitch value={visibility} setValue={setVisibility} setIsTravelAgencyExist={setIsTravelAgencyExist} />
          <span className="label">Travel Agency ?</span>
        </div>
        {visibility && <TravelAgencyForm name={name.toLowerCase()} visibility={visibility} setValue={setVisibility} handleInputChange={handleInputChange} updatedData={updatedData} />}
      </>
    </div>
  )
}