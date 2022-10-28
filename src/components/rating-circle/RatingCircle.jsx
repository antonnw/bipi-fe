import "./style.css";

export function RatingCircle(props) {
  return (
    <div class="rating pb-3">
        <div class="d-flex justify-content-between align-items-center fa-sm">
            <div class="ratings">
            <i class="fa-solid fa-circle pe-1"></i>
            <i class="fa-solid fa-circle pe-1"></i>
            <i class="fa-solid fa-circle pe-1"></i>
            <i class="fa-solid fa-circle pe-1"></i>
            <i class="fa-regular fa-circle pe-1"></i>
                <span> 25.686</span>
            </div>
            
        </div>
    </div>
  );
}
