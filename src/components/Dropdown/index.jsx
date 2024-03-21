
import Select from "react-select";
import './style.css'

export function Dropdown(props) {
  const { options, selected, setSelected } = props;
  
  return (
    <>
      <Select className="custom-dropdown" options={options} value={selected} onChange={(option) => setSelected(option.value)} />
    </>
  )
}