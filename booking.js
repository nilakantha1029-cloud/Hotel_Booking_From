let adults = 1;
    let children = 0;

    function changeCount(type, value) {
      if (type === 'adult') {
        adults = Math.max(1, adults + value);
        document.getElementById('adultCount').innerText = adults;
      } else {
        children = Math.max(0, children + value);
        document.getElementById('childCount').innerText = children;
        document.getElementById('childNote').innerText =
          children > 0 ? 'Children age must be below 12 years' : '';
      }
      renderInputs();
    }

    function renderInputs() {
      const container = document.getElementById('persons');
      container.innerHTML = '';

      for (let i = 1; i <= adults; i++) {
        container.innerHTML += `
        <div class="person-box">
          <strong>Adult ${i}</strong>
          <input placeholder="Name">
          <input placeholder="Age">
        </div>`;
      }

      for (let i = 1; i <= children; i++) {
        container.innerHTML += `
        <div class="person-box">
          <strong>Child ${i}</strong>
          <input placeholder="Name">
          <input placeholder="Age (below 12)">
        </div>`;
      }
    }

    function confirmBooking() {
      document.getElementById('popup').style.display = 'flex';
      localStorage.clear();
    }

    function closePopup() {
      document.getElementById('popup').style.display = 'none';
    }

    window.onload = function () {
      const location = localStorage.getItem("bookingLocation");
      const savedAdults = localStorage.getItem("bookingAdults");
      const savedChildren = localStorage.getItem("bookingChildren");

      if (location) document.getElementById("locationField").value = location;
      if (savedAdults) adults = parseInt(savedAdults);
      if (savedChildren) children = parseInt(savedChildren);

      document.getElementById("adultCount").innerText = adults;
      document.getElementById("childCount").innerText = children;

      renderInputs();
    };

    function showError(message) {
    Swal.fire({
      icon: 'error',
      title: 'Validation Error',
      text: message,
      confirmButtonColor: '#2563eb'
    });
  }

  function showSuccess() {
    Swal.fire({
      icon: 'success',
      title: 'Booking Confirmed',
      text: 'Your booking is confirmed. Please carry a valid ID proof.',
      confirmButtonColor: '#16a34a'
    }).then(() => {
      window.location.href = "landing.html";
      localStorage.clear();
    });
  }

  function confirmBooking() {

    const location = document.getElementById('locationField').value.trim();
    const phone = document.querySelector('input[type="tel"]').value.trim();
    const email = document.querySelector('input[type="email"]').value.trim();
    const checkIn = document.querySelectorAll('input[type="date"]')[0].value;
    const checkOut = document.querySelectorAll('input[type="date"]')[1].value;
    const roomType = document.querySelector('select').value;

    // 🔒 Mandatory fields (except special request)
    if (!location || !phone || !email || !checkIn || !checkOut || !roomType) {
      showError("All fields are mandatory except Special Requests.");
      return;
    }

    // 📞 Phone validation
    if (!/^[0-9]{10}$/.test(phone)) {
      showError("Please enter a valid 10-digit phone number.");
      return;
    }

    // 📧 Email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showError("Please enter a valid email address.");
      return;
    }

    // 📅 Date validation
    const inDate = new Date(checkIn);
    const outDate = new Date(checkOut);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (inDate < today) {
      showError("Check-in date cannot be in the past.");
      return;
    }

    if (outDate <= inDate) {
      showError("Check-out date must be after check-in date.");
      return;
    }

    // 👤 Dynamic guest validation
    const personBoxes = document.querySelectorAll('.person-box');

    for (let box of personBoxes) {
      const title = box.querySelector('strong').innerText;
      const inputs = box.querySelectorAll('input');

      const name = inputs[0].value.trim();
      const age = parseInt(inputs[1].value.trim());

      if (!name || !age) {
        showError(`Please fill name and age for ${title}.`);
        return;
      }

      if (title.includes('Adult') && age < 13) {
        showError(`Age must be 13 or above for ${title}.`);
        return;
      }

      if (title.includes('Child') && age > 12) {
        showError(`Child age must be below 12 years for ${title}.`);
        return;
      }
    }

    // ✅ All validations passed
    showSuccess();
  }