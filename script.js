// Demo data and UI behavior for the combined Dog Hotel + Marketplace site
const dogs = [
  {
    id: "D-001",
    name: "Luna",
    breed: "German Shepherd",
    ageMonths: 4,
    price: ,
    desc: "Friendly puppy, vaccinated, good with kids.",
    photo: "https://images.unsplash.com/photo-1558788353-f76d92427f16?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=0a0f1f9a497f0a6f5b1ea5d7a3fcbf12"
  },
  {
    id: "D-002",
    name: "Milo",
    breed: "Beagle",
    ageMonths: 12,
    price: ,
    desc: "Curious, loves playtime and short hikes.",
    photo: "https://images.unsplash.com/photo-1574158622682-e40e69881006?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=d12f4bda2f7c2ad0e7edb44d7f81b3f6"
  },
  {
    id: "D-003",
    name: "Bella",
    breed: "Labrador Retriever",
    ageMonths: 24,
    price: ,
    desc: "Calm adult, great family dog.",
    photo: "https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=8b84a5972615fb56f7b5d6f7b1133cbe"
  },
  {
    id: "D-004",
    name: "Coco",
    breed: "Poodle",
    ageMonths: 6,
    price: ,
    desc: "Smart and hypoallergenic, playful.",
    photo: "https://images.unsplash.com/photo-1525253086316-d0c936c814f8?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=9fdfb548e0c7228a6c3c1ef4be4f4d78"
  }
];

document.addEventListener("DOMContentLoaded", () => {
  // small UI init
  document.getElementById("year").textContent = new Date().getFullYear();
  const dogGrid = document.getElementById("dogGrid");
  const tmpl = document.getElementById("dogCardTmpl");
  const breedFilter = document.getElementById("breedFilter");
  const ageFilter = document.getElementById("ageFilter");
  const searchInput = document.getElementById("searchInput");
  const clearFilters = document.getElementById("clearFilters");

  // populate breed filter based on data
  const breeds = Array.from(new Set(dogs.map(d => d.breed))).sort();
  breeds.forEach(b => {
    const opt = document.createElement("option");
    opt.value = b;
    opt.textContent = b;
    breedFilter.appendChild(opt);
  });

  function ageCategory(d){
    if(d.ageMonths < 6) return "puppy";
    if(d.ageMonths <= 18) return "young";
    return "adult";
  }

  // render cards
  function render(list){
    dogGrid.innerHTML = "";
    if(list.length === 0){
      dogGrid.innerHTML = "<p class='muted'>No dogs matched your search/filters.</p>";
      return;
    }
    list.forEach(d => {
      const clone = tmpl.content.cloneNode(true);
      const img = clone.querySelector(".dog-photo");
      img.src = d.photo;
      img.alt = ${d.name} the ${d.breed};
      clone.querySelector(".dog-name").textContent = ${d.name} • ${d.id};
      clone.querySelector(".dog-meta").textContent = ${d.breed} • ${d.ageMonths} months • $${d.price};
      clone.querySelector(".dog-desc").textContent = d.desc;

      clone.querySelector(".btn-contact").addEventListener("click", () => {
        contactSeller(d);
      });
      clone.querySelector(".btn-book").addEventListener("click", () => {
        scrollToBookingWithPrefill(d);
      });

      dogGrid.appendChild(clone);
    });
  }

  function contactSeller(dog){
    const message = Contacting seller for ${dog.name} (${dog.id}) — price $${dog.price}.;
    // In a real app you'd open a chat or prefill email form. We simulate.
    alert(message + "\n\nThis demo simulates contacting the seller.");
  }

  function scrollToBookingWithPrefill(dog){
    document.getElementById("hotel").scrollIntoView({behavior:"smooth", block:"start"});
    // prefill booking form with dog info for convenience
    const dogNameField = document.getElementById("dogName");
    dogNameField.value = dog.name;
    // highlight
    dogNameField.focus();
  }

  function applyFilters(){
    const q = searchInput.value.trim().toLowerCase();
    const breed = breedFilter.value;
    const age = ageFilter.value;

    const filtered = dogs.filter(d => {
      if(breed && d.breed !== breed) return false;
      if(age && ageCategory(d) !== age) return false;
      if(q) {
        const hay = ${d.name} ${d.breed} ${d.id} ${d.desc}.toLowerCase();
        if(!hay.includes(q)) return false;
      }
      return true;
    });
    render(filtered);
  }

  // event listeners
  [breedFilter, ageFilter, searchInput].forEach(el => el.addEventListener("input", applyFilters));
  clearFilters.addEventListener("click", () => {
    breedFilter.value = "";
    ageFilter.value = "";
    searchInput.value = "";
    applyFilters();
  });

  // booking form behavior (simulated)
  const bookingForm = document.getElementById("bookingForm");
  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    // simple validation
    const owner = bookingForm.ownerName.value.trim();
    const dog = bookingForm.dogName.value.trim();
    const service = bookingForm.serviceType.value;
    const start = bookingForm.startDate.value;
    const end = bookingForm.endDate.value;
    if(!owner || !dog || !service || !start || !end){
      alert("Please fill all required booking fields.");
      return;
    }
    // simulate an email or booking creation
    const summary = Booking request created:\nOwner: ${owner}\nDog: ${dog}\nService: ${service}\nFrom: ${start}\nTo: ${end}\nNotes: ${bookingForm.notes.value.trim()};
    alert(summary + "\n\nDemo: This does not submit to a server. In a full app, you'd send this to your backend.");
    bookingForm.reset();
  });

  // contact form
  const contactForm = document.getElementById("contactForm");
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if(!contactForm.contactName.value.trim() || !contactForm.contactEmail.value.trim() || !contactForm.contactMessage.value.trim()){
      alert("Please fill the contact form.");
      return;
    }
    alert("Thanks! Your message has been received (demo).");
    contactForm.reset();
  });

  // mobile menu
  const mobileBtn = document.getElementById("mobileMenuBtn");
  mobileBtn.addEventListener("click", () => {
    const nav = document.querySelector(".nav");
    nav.style.display = (nav.style.display === "flex" ? "none" : "flex");
    nav.style.flexDirection = "column";
    nav.style.background = "#fff";
    nav.style.position = "absolute";
    nav.style.right = "16px";
    nav.style.top = "60px";
    nav.style.padding = "10px";
    nav.style.borderRadius = "8px";
    nav.style.boxShadow = "0 8px 24px rgba(12,20,40,0.08)";
  });

  // initial render
  render(dogs);
});