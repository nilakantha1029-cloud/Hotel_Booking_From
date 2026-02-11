let currentIndex = 0;
      const images = document.querySelectorAll(".slider img");

      setInterval(() => {
        images[currentIndex].classList.remove("active");
        currentIndex = (currentIndex + 1) % images.length;
        images[currentIndex].classList.add("active");
      }, 3000); // 3 seconds

      let adultCount = 1;
  let childCount = 0;

  function showModal() {
    document.getElementById("bookingModal").style.display = "flex";
  }

  function closeModal() {
    document.getElementById("bookingModal").style.display = "none";
  }

  function changeCount(type, value) {
    if (type === "adult") {
      adultCount = Math.max(1, adultCount + value);
      document.getElementById("adultCount").innerText = adultCount;
    }

    if (type === "child") {
      childCount = Math.max(0, childCount + value);
      document.getElementById("childCount").innerText = childCount;

      document.getElementById("childNote").style.display =
        childCount > 0 ? "block" : "none";
    }
  }

    function goToBooking() {
    const locationInput = document.getElementById("locationInput");
    const location = locationInput.value.trim();
    const adults = adultCount;
    const children = childCount;

    // 📍 Location mandatory
    if (location === "") {
      Swal.fire({
        icon: "warning",
        title: "Location Required",
        text: "Please enter a location to continue booking.",
        confirmButtonColor: "#4A70A9"
      });
      locationInput.focus();
      return;
    }

    // 👤 Minimum 1 adult validation
    if (adults < 1) {
      Swal.fire({
        icon: "error",
        title: "Adult Required",
        text: "At least one adult is required to book a hostel.",
        confirmButtonColor: "#4A70A9"
      });
      return;
    }

    // 💾 Save first (important)
    localStorage.setItem("bookingLocation", location);
    localStorage.setItem("bookingAdults", adults);
    localStorage.setItem("bookingChildren", children);

    // ✅ Success message → redirect AFTER alert closes
    Swal.fire({
      icon: "success",
      title: "Booking Details Saved",
      text: "Redirecting to booking page...",
      timer: 1200,
      showConfirmButton: false,
      willClose: () => {
        window.location.href = "booking.html";
      }
    });
  }