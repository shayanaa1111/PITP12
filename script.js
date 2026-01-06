// ------------------ COUNTERS ------------------
document.querySelectorAll(".counter").forEach(counter => {
  let target = +counter.dataset.target;
  let count = 0;
  let speed = target / 100;

  let update = () => {
    count += speed;
    if (count < target) {
      counter.innerText = Math.ceil(count);
      requestAnimationFrame(update);
    } else {
      counter.innerText = target;
    }
  };
  update();
});

// ------------------ TESTIMONIAL SLIDER ------------------
let testIndex = 0;
const testimonials = document.querySelectorAll(".testimonial");

function showTestimonial(i) {
  testimonials.forEach(t => t.classList.remove("active"));
  testimonials[i].classList.add("active");
}

if (testimonials.length > 0) {
  showTestimonial(testIndex);
  setInterval(() => {
    testIndex = (testIndex + 1) % testimonials.length;
    showTestimonial(testIndex);
  }, 5000);
}

// ------------------ BATCH SLIDER ------------------
let batchIndex = 0;
const batchSlides = document.querySelectorAll(".batches-slider .slide");

function showBatchSlide(i){
  batchSlides.forEach(slide => slide.classList.remove("active"));
  batchSlides[i].classList.add("active");
}

if(batchSlides.length > 0){
  showBatchSlide(batchIndex);
  setInterval(()=>{
    batchIndex = (batchIndex+1) % batchSlides.length;
    showBatchSlide(batchIndex);
  },4000);
}

// ------------------ COURSE DROPDOWN ------------------
const coursesByCenter = {
  "Sukkur IBA": ["Web Development","Graphic Designing","E-Commerce","Social Media Management","Digital Marketing","Cyber Security","Cloud Computing"],
  "Shaikh Ayaz University": ["Web Development","Graphic Designing","E-Commerce","Social Media Management","Digital Marketing"],
  "Shah Abdul Latif University": ["Web Development","Graphic Designing","E-Commerce","Social Media Management","Digital Marketing"]
};

const center = document.getElementById("center");
const course = document.getElementById("course");

if (center && course) {
  center.addEventListener("change", () => {
    course.innerHTML = "<option value=''>Select Course</option>";
    coursesByCenter[center.value].forEach(c => {
      let opt = document.createElement("option");
      opt.value = c;
      opt.textContent = c;
      course.appendChild(opt);
    });
  });
}

// ------------------ CONTACT FORM ------------------
// Use direct form submission (no AJAX) for reliability
const form = document.getElementById("contactForm");

// Optional: reset course dropdown after submit
if(form){
  form.addEventListener("submit", function(){
    setTimeout(() => {
      form.reset();
      course.innerHTML = "<option value=''>Select Course</option>";
    }, 100); // short delay to allow form submission
  });
}
