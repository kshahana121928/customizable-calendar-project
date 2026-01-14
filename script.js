const monthYear = document.getElementById("monthYear");
const daysContainer = document.getElementById("days");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const modal = document.getElementById("eventModal");
const eventInput = document.getElementById("eventInput");

let date = new Date();
let selectedDate = null;
let events = JSON.parse(localStorage.getItem("events")) || {};

function renderCalendar() {
  daysContainer.innerHTML = "";
  const year = date.getFullYear();
  const month = date.getMonth();

  monthYear.innerText = date.toLocaleString("default", {
    month: "long",
    year: "numeric"
  });

  const firstDay = new Date(year, month, 1).getDay();
  const lastDate = new Date(year, month + 1, 0).getDate();

  for (let i = 0; i < firstDay; i++) {
    daysContainer.innerHTML += "<div></div>";
  }

  for (let day = 1; day <= lastDate; day++) {
    const dayDiv = document.createElement("div");
    const fullDate = `${year}-${month}-${day}`;
    dayDiv.innerText = day;

    if (
      day === new Date().getDate() &&
      month === new Date().getMonth() &&
      year === new Date().getFullYear()
    ) {
      dayDiv.classList.add("today");
    }

    if (events[fullDate]) {
      dayDiv.classList.add("event");
    }

    dayDiv.onclick = () => {
      selectedDate = fullDate;
      modal.style.display = "block";
    };

    daysContainer.appendChild(dayDiv);
  }
}

document.getElementById("saveEvent").onclick = () => {
  if (eventInput.value !== "") {
    events[selectedDate] = eventInput.value;
    localStorage.setItem("events", JSON.stringify(events));
    eventInput.value = "";
    modal.style.display = "none";
    renderCalendar();
  }
};

document.getElementById("closeModal").onclick = () => {
  modal.style.display = "none";
};

prevBtn.onclick = () => {
  date.setMonth(date.getMonth() - 1);
  renderCalendar();
};

nextBtn.onclick = () => {
  date.setMonth(date.getMonth() + 1);
  renderCalendar();
};

document.getElementById("toggleTheme").onclick = () => {
  document.body.classList.toggle("dark");
};

renderCalendar();
