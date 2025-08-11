const apiBase = "/api/bookings";

async function loadBookings() {
    const res = await fetch(apiBase);
    const bookings = await res.json();

    const list = document.getElementById("bookingList");
    list.innerHTML = "";

    bookings.forEach(b => {
        const li = document.createElement("li");
        li.textContent = `${b.customerName} booked ${b.bookingType} from ${new Date(b.startDate).toLocaleDateString()} to ${new Date(b.endDate).toLocaleDateString()}`;

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "editButton";
        editButton.onclick = () => editBooking(b);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "deleteButton";
        deleteButton.onclick = async () => {
            await fetch(`${apiBase}/${b.id}`, { method: "DELETE" });
            loadBookings();
        };

        li.appendChild(editButton);
        li.appendChild(deleteButton);
        list.appendChild(li);
    });
}

function resetForm() {
    document.getElementById("bookingId").value = "";
    document.getElementById("customerName").value = "";
    document.getElementById("bookingType").value = "";
    document.getElementById("startDate").value = "";
    document.getElementById("endDate").value = "";
    document.getElementById("submitButton").textContent = "Add Booking";
    document.getElementById("cancelButton").style.display = "none";
}

function editBooking(booking) {
    document.getElementById("bookingId").value = booking.id;
    document.getElementById("customerName").value = booking.customerName;
    document.getElementById("bookingType").value = booking.bookingType;
    document.getElementById("startDate").value = booking.startDate.split("T")[0];
    document.getElementById("endDate").value = booking.endDate.split("T")[0];

    document.getElementById("submitButton").textContent = "Update Booking";
    document.getElementById("cancelButton").style.display = "inline-block";
}

const startDateInput = document.getElementById("startDate");
const endDateInput = document.getElementById("endDate");

const todayStr = new Date().toISOString().split("T")[0];
startDateInput.min = todayStr;

startDateInput.addEventListener("change", () => {
    endDateInput.min = startDateInput.value;

    if (!endDateInput.value || endDateInput.value < startDateInput.value) {
        endDateInput.value = startDateInput.value;
    }
});

document.getElementById("cancelButton").addEventListener("click", e => {
    resetForm();
});

document.getElementById("bookingForm").addEventListener("submit", async e => {
    e.preventDefault();

    const id = document.getElementById("bookingId").value;
    const customerName = document.getElementById("customerName").value.trim();
    const bookingType = document.getElementById("bookingType").value.trim();
    const startDateValue = startDateInput.value;
    const endDateValue = endDateInput.value;
    const startDate = new Date(startDateValue);
    const endDate = new Date(endDateValue);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (startDate < today) {
        alert("Start date cannot be before today.");
        return;
    }
    if (endDate < startDate) {
        alert("End date cannot be before the start date.");
        return;
    }

    const booking = {
        id: id || undefined,
        customerName,
        bookingType,
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString()
    };

    const method = id ? "PUT" : "POST";
    const url = id ? `${apiBase}/${id}` : apiBase;

    await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(booking)
    });

    resetForm();
    loadBookings();
});

loadBookings();
