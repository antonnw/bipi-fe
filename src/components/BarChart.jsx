import styled from "styled-components";
import { Bar } from "react-chartjs-2";

const BarChart = () => {
  return (
    <Bar data={{ 
      labels: ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'],
     }}
     height={400}
     width={600} />
  );
}
export default BarChart
