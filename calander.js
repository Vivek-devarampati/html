const today = new Date();
let currentMonth = today.getMonth();
let currentYear = today.getFullYear();
function renderCalendar() {
    const today = new Date(); 
    const firstDayOfMonth = new Date(currentYear, currentMonth, 1);
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const startDay = firstDayOfMonth.getDay();
    const datesElement = document.getElementById("dates");
    datesElement.innerHTML = "";
  
    document.getElementById("month-year").textContent = `${new Date(currentYear, currentMonth).toLocaleString('default', { month: 'long' })} ${currentYear}`;
      for (let i = 0; i < startDay; i++) {
      const dateElement = document.createElement("div");
      dateElement.classList.add("date", "disabled");
      dateElement.textContent = "";
      datesElement.appendChild(dateElement);
    }
      for (let day = 1; day <= daysInMonth; day++) {
      const dateElement = document.createElement("div");
      dateElement.classList.add("date");
      dateElement.textContent = day;
            if (new Date(currentYear, currentMonth, day).getDay() === 0 || new Date(currentYear, currentMonth, day).getDay() === 6) {
        dateElement.classList.add("weekend");
      }
      
      if (
        currentYear === today.getFullYear() &&
        currentMonth === today.getMonth() &&
        day === today.getDate()
      ) {
        dateElement.classList.add("today");
      }
      
      datesElement.appendChild(dateElement);
    }
  }
function prevMonth() {
  currentMonth--;
  if (currentMonth < 0) {
    currentMonth = 11;
    currentYear--;
  }
  renderCalendar();
}

function nextMonth() {
  currentMonth++;
  if (currentMonth > 11) {
    currentMonth = 0;
    currentYear++;
  }
  renderCalendar();
}

renderCalendar();
