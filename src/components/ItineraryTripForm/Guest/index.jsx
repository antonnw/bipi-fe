export default function GuestForm(props) {
  const { index, handleInputChange, errors } = props
  const idTypes = [
    {
      value: 'Passport',
      label: 'Passport'
    },
    {
      value: 'KTP',
      label: 'KTP'
    },
  ]

  return (
    <div className='form-input-trip'>
      <div className="form-input--wrapper">
        <div className='form-input-group w-full'>
          <label htmlFor="">Title</label>
          <input 
            type="text"
            name={`guest_title`}
            onChange={(e) => handleInputChange(e, index)}
            className='form-input' />
        </div>
        <div className='form-input-group w-full'>
          <label htmlFor="">Name</label>
          <input
            type="text"
            name={`guest_name`}
            onChange={(e) => handleInputChange(e, index)}
            className='form-input' />
        </div>
      </div>

      <div className="form-input--wrapper">
        <div className='form-input-group w-full'>
          <label htmlFor="">Email</label>
          <input
            type="email"
            name={`guest_email`}
            onChange={(e) => handleInputChange(e, index)}
            className='form-input' />
        </div>
        <div className='form-input-group w-full'>
          <label htmlFor="">Phone Number</label>
          <input
            type="text"
            name={`guest_phone`}
            onChange={(e) => handleInputChange(e, index)}
            className='form-input' />
        </div>
      </div>

      <div className="form-input--wrapper">
        <div className='form-input-group w-full'>
          <label htmlFor="">ID Type</label>
          <select name="guest_id_type" className="form-input-group form-input simple-select" onChange={(e) => handleInputChange(e, index)}>
            <option value={""}>Choose</option>
            {idTypes.map((type) => (
              <option key={type.value} value={type.value}>{type.label}</option>
            ))}
          </select>
          {/* <input
            type="text"
            name={`guest_id_type`}
            onChange={(e) => handleInputChange(e, index)}
            className='form-input' /> */}
        </div>
        <div className='form-input-group w-full'>
          <label htmlFor="">ID Number</label>
          <input
            type="text"
            name={`guest_id_number`}
            onChange={(e) => handleInputChange(e, index)}
            className='form-input' />
        </div>
      </div>

      <div className='form-input-group'>
        <label htmlFor="">Birthdate</label>
        <input
          type="date"
          name={`guest_birthdate`}
          onChange={(e) => handleInputChange(e, index)}
          className='form-input'
          />
      </div>
    </div>
  )
}