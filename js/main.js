document.addEventListener("DOMContentLoaded", () => {
  // Mobile Navigation Toggle
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Set minimum travel date to today
  const dateInput = document.getElementById("travel-date");
  if (dateInput) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.setAttribute("min", today);
  }

  // Prefill Inquiry Form from Destination / Route / Fleet CTA buttons
  const tripTypeField = document.getElementById("trip-type");
  const pickupField = document.getElementById("pickup-location");
  const dropField = document.getElementById("drop-location");
  const vehicleField = document.getElementById("vehicle-preference");
  const inquirySection = document.getElementById("contact");

  document.querySelectorAll("[data-prefill-trip], [data-prefill-drop], [data-prefill-vehicle]").forEach((el) => {
    el.addEventListener("click", (e) => {
      const trip = el.getAttribute("data-prefill-trip");
      const pickup = el.getAttribute("data-prefill-pickup");
      const drop = el.getAttribute("data-prefill-drop");
      const vehicle = el.getAttribute("data-prefill-vehicle");

      if (trip && tripTypeField) tripTypeField.value = trip;
      if (pickup && pickupField) pickupField.value = pickup;
      if (drop && dropField) dropField.value = drop;
      if (vehicle && vehicleField) vehicleField.value = vehicle;

      if (inquirySection) {
        e.preventDefault();
        inquirySection.scrollIntoView({ behavior: "smooth" });
        const nameInput = document.getElementById("full-name");
        if (nameInput) {
          setTimeout(() => nameInput.focus({ preventScroll: true }), 450);
        }
      }
    });
  });

  // Optional: Direct WhatsApp Inquiry from current form values
  const whatsappSendBtn = document.getElementById("whatsapp-inquiry-btn");
  if (whatsappSendBtn) {
    whatsappSendBtn.addEventListener("click", () => {
      const name = document.getElementById("full-name")?.value.trim() || "Guest";
      const phone = document.getElementById("phone")?.value.trim() || "Not provided";
      const tripType = tripTypeField?.value || "Taxi Inquiry";
      const vehicle = vehicleField?.value || "Any Comfortable Cab";
      const pickup = pickupField?.value.trim() || "Kachchh";
      const drop = dropField?.value.trim() || "To be discussed";
      const date = dateInput?.value || "Flexible";
      const notes = document.getElementById("notes")?.value.trim() || "";

      const msg = [
        `Hello Ditya Tours & Travels,`,
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Service: ${tripType}`,
        `Vehicle: ${vehicle}`,
        `Pickup: ${pickup}`,
        `Drop / Destination: ${drop}`,
        `Travel Date: ${date}`,
        notes ? `Notes: ${notes}` : null,
      ]
        .filter(Boolean)
        .join("\n");

      const waUrl = `https://wa.me/917016483748?text=${encodeURIComponent(msg)}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }

  // FAQ Accordion
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const btn = item.querySelector(".faq-question");
    const toggle = item.querySelector(".faq-toggle");
    if (!btn) return;

    btn.addEventListener("click", () => {
      const isActive = item.classList.toggle("active");
      btn.setAttribute("aria-expanded", String(isActive));
      if (toggle) toggle.textContent = isActive ? "−" : "+";
    });
  });
});
