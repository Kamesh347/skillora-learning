"use strict";

const courses = [
  {
    id: "design-thinking",
    title: "Design thinking for the real world",
    category: "Design",
    instructor: "Maya Chen",
    price: 39,
    originalPrice: 69,
    rating: 4.9,
    students: 2840,
    duration: "4h 20m",
    lessons: [
      "Start with the human",
      "Make ideas tangible",
      "Prototype with purpose",
      "Share your point of view",
    ],
    description:
      "A practical, people-first approach to solving the problems that matter. Learn to turn observations into clear ideas, thoughtful prototypes, and better work.",
    image:
      "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=900&q=82",
    art: "A softer kind of thinking",
  },
  {
    id: "javascript-foundations",
    title: "JavaScript foundations: build for the web",
    category: "Development",
    instructor: "Leo Martinez",
    price: 45,
    originalPrice: 79,
    rating: 4.8,
    students: 3610,
    duration: "6h 10m",
    lessons: [
      "How the web works",
      "Your first functions",
      "Make the page interactive",
      "Build and ship a project",
    ],
    description:
      "Get comfortable with the language of the web by making things that work. Build a confident foundation with clear examples and hands-on practice.",
    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=82",
    art: "A little code goes a long way",
  },
  {
    id: "small-business-brand",
    title: "Build a brand people remember",
    category: "Business",
    instructor: "Priya Kapoor",
    price: 35,
    originalPrice: 59,
    rating: 4.9,
    students: 1920,
    duration: "3h 45m",
    lessons: [
      "Find your why",
      "Know who you’re for",
      "Shape your story",
      "Bring the brand to life",
    ],
    description:
      "Build a clear, memorable brand from the inside out. Find your positioning, express your point of view, and make a brand system you can actually use.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=82",
    art: "Make your mark",
  },
  {
    id: "everyday-photography",
    title: "The art of everyday photography",
    category: "Photography",
    instructor: "Oliver James",
    price: 29,
    originalPrice: 49,
    rating: 4.7,
    students: 1480,
    duration: "2h 55m",
    lessons: [
      "See the light",
      "Compose with intention",
      "Capture a moment",
      "Edit with a light touch",
    ],
    description:
      "See the beautiful in the everyday. Learn to work with natural light, find stronger compositions, and make photos that feel like your own.",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=82",
    art: "Notice a little more",
  },
  {
    id: "ui-design-studio",
    title: "UI design studio: from sketch to screen",
    category: "Design",
    instructor: "Nina Park",
    price: 42,
    originalPrice: 72,
    rating: 4.8,
    students: 2150,
    duration: "5h 05m",
    lessons: [
      "Designing with a system",
      "Layout and hierarchy",
      "Make it feel right",
      "Present your decisions",
    ],
    description:
      "Create clear, considered interfaces from your first sketch to a polished screen. Explore hierarchy, visual systems, and the details that make a product click.",
    image:
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=900&q=82",
    art: "Make the details matter",
  },
  {
    id: "creative-coding",
    title: "Creative coding with the canvas",
    category: "Development",
    instructor: "Sam Okafor",
    price: 37,
    originalPrice: 64,
    rating: 4.9,
    students: 1260,
    duration: "4h 40m",
    lessons: [
      "Draw with code",
      "Play with motion",
      "Make it interactive",
      "Publish your experiment",
    ],
    description:
      "Use code as a creative material. Make generative visuals, experiment with motion, and build an interactive piece to share with the world.",
    image:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=900&q=82",
    art: "Code a little color",
  },
  {
    id: "freelance-with-intention",
    title: "Freelance with more intention",
    category: "Business",
    instructor: "Jordan Lee",
    price: 32,
    originalPrice: 55,
    rating: 4.8,
    students: 1780,
    duration: "3h 30m",
    lessons: [
      "Choose your kind of work",
      "Talk about your value",
      "Price with confidence",
      "Build a steady rhythm",
    ],
    description:
      "Create a freelance practice that works for you. Set thoughtful boundaries, communicate your value, and build a sustainable way of working.",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=82",
    art: "Work on your own terms",
  },
  {
    id: "portrait-light",
    title: "Portraits in natural light",
    category: "Photography",
    instructor: "Ella Bennett",
    price: 34,
    originalPrice: 58,
    rating: 4.9,
    students: 2030,
    duration: "3h 15m",
    lessons: [
      "Find your light",
      "Help people feel at ease",
      "Frame the feeling",
      "Finish the photograph",
    ],
    description:
      "Make honest, expressive portraits using the light you already have. Learn simple direction and thoughtful composition from a working portrait photographer.",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=82",
    art: "Let the light in",
  },
];

const STORAGE_KEYS = {
  cart: "skillora-cart",
  users: "skillora-users",
  currentUser: "skillora-current-user",
  enrollments: "skillora-enrollments",
  wishlist: "skillora-wishlist",
};
const readStorage = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch (error) {
    console.error(`Could not read ${key} from localStorage.`, error);
    return fallback;
  }
};
const writeStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Could not save ${key} to localStorage.`, error);
    showToast(
      "Your browser couldn't save this change. Check storage settings.",
    );
    return false;
  }
};

let cart = readStorage(STORAGE_KEYS.cart, []);
let users = readStorage(STORAGE_KEYS.users, []);
let currentUser = readStorage(STORAGE_KEYS.currentUser, null);
let enrollments = readStorage(STORAGE_KEYS.enrollments, []);
let wishlist = readStorage(STORAGE_KEYS.wishlist, []);
let authMode = "register";
let toastTimer;

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) =>
  Array.from(root.querySelectorAll(selector));
const money = (amount) => `$${Number(amount).toFixed(0)}`;
const getCourse = (id) => courses.find((course) => course.id === id);
const durationInMinutes = (duration) => {
  const match = duration.match(/(?:(\d+)h)?\s*(?:(\d+)m)?/);
  return (
    (Number(match && match[1]) || 0) * 60 + (Number(match && match[2]) || 0)
  );
};

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function renderCourses() {
  const query = $("#course-search").value.trim().toLowerCase();
  const category = $("#category-filter").value;
  const filtered = courses.filter((course) => {
    const matchesText =
      `${course.title} ${course.category} ${course.instructor}`
        .toLowerCase()
        .includes(query);
    return matchesText && (category === "All" || course.category === category);
  });
  $("#course-grid").innerHTML = filtered
    .map(
      (course) => `
    <article class="course-card">
      <div class="course-art" data-course="${course.id}" style="background-image:url('${course.image}')">
        <span class="course-art-label">${course.art}</span>
        <button class="save-course ${wishlist.includes(course.id) ? "saved" : ""}" data-save="${course.id}" aria-label="${wishlist.includes(course.id) ? "Remove from" : "Add to"} saved courses" aria-pressed="${wishlist.includes(course.id)}">${wishlist.includes(course.id) ? "♥" : "♡"}</button>
      </div>
      <div class="course-info">
        <div class="course-meta"><span class="course-category">${course.category}</span><span class="course-rating">★ ${course.rating} <span>(${course.students.toLocaleString()})</span></span></div>
        <h3 data-course="${course.id}" tabindex="0">${course.title}</h3>
        <p class="instructor-name">with ${course.instructor} · ${course.duration}</p>
        <div class="course-bottom"><span class="course-price">${money(course.price)} <del>${money(course.originalPrice)}</del></span><button class="course-buy" data-add="${course.id}">Add to bag +</button></div>
      </div>
    </article>
  `,
    )
    .join("");
  $("#empty-state").classList.toggle("hidden", filtered.length > 0);
}

function updateCart() {
  cart = Array.isArray(cart) ? cart.filter((id) => getCourse(id)) : [];
  $("#cart-count").textContent = String(cart.length);
  $("#drawer-count").textContent = `(${cart.length})`;
  $("#cart-empty").classList.toggle("hidden", cart.length > 0);
  $("#cart-summary").classList.toggle("hidden", cart.length === 0);
  $("#cart-items").innerHTML = cart
    .map((id) => {
      const course = getCourse(id);
      return `<article class="cart-line"><div class="cart-thumb" style="background-image:url('${course.image}')"></div><div><h3>${course.title}</h3><p>${course.instructor}</p><button class="remove-item" data-remove="${course.id}">Remove</button></div><strong class="cart-line-price">${money(course.price)}</strong></article>`;
    })
    .join("");
  $("#cart-subtotal").textContent = money(
    cart.reduce((sum, id) => sum + getCourse(id).price, 0),
  );
  writeStorage(STORAGE_KEYS.cart, cart);
}

function openCart() {
  closeModals();
  $("#overlay").classList.remove("hidden");
  requestAnimationFrame(() => $("#overlay").classList.add("active"));
  $("#cart-drawer").classList.add("open");
  $("#cart-drawer").setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeCart() {
  $("#overlay").classList.remove("active");
  $("#cart-drawer").classList.remove("open");
  $("#cart-drawer").setAttribute("aria-hidden", "true");
  window.setTimeout(() => {
    if (!$("#cart-drawer").classList.contains("open"))
      $("#overlay").classList.add("hidden");
  }, 250);
  if (!$$(".modal-wrap").some((modal) => !modal.classList.contains("hidden")))
    document.body.classList.remove("modal-open");
}

function closeModals() {
  $$(".modal-wrap").forEach((modal) => modal.classList.add("hidden"));
  if (!$("#cart-drawer").classList.contains("open"))
    document.body.classList.remove("modal-open");
}

function openModal(id) {
  closeCart();
  closeModals();
  const modal = $(`#${id}`);
  modal.classList.remove("hidden");
  document.body.classList.add("modal-open");
  const focusable = $("input, button", modal);
  if (focusable) window.setTimeout(() => focusable.focus(), 0);
}

function addToCart(courseId, openDrawer = true) {
  const course = getCourse(courseId);
  if (!course) return;
  if (enrollments.some((enrollment) => enrollment.courseId === courseId)) {
    showToast("You're already enrolled in this course.");
    return;
  }
  if (!cart.includes(courseId)) {
    cart.push(courseId);
    updateCart();
    showToast(`${course.title} added to your bag.`);
  } else {
    showToast("This course is already in your bag.");
  }
  if (openDrawer) openCart();
}

function openCourse(courseId) {
  const course = getCourse(courseId);
  if (!course) return;
  $("#course-modal-body").innerHTML = `
    <div class="detail-cover" style="background-image:url('${course.image}')"><span>${course.category} · ${course.duration}</span></div>
    <div class="course-detail">
      <p class="eyebrow">A SKILLORA CLASS WITH ${course.instructor.toUpperCase()}</p>
      <h2 id="modal-title">${course.title}</h2>
      <p class="detail-rating">★★★★★ <span>${course.rating} · ${course.students.toLocaleString()} learners</span></p>
      <p class="detail-description">${course.description}</p>
      <p class="detail-instructor">Created by <strong>${course.instructor}</strong></p>
      <div class="curriculum"><h3>What you’ll learn</h3>${course.lessons.map((lesson, index) => `<div class="lesson-row"><span><span class="lesson-number">${String(index + 1).padStart(2, "0")}.</span> ${lesson}</span><span>${Math.round(durationInMinutes(course.duration) / course.lessons.length)} min</span></div>`).join("")}</div>
      <div class="detail-footer"><div><strong>${money(course.price)}</strong><del>${money(course.originalPrice)}</del></div><div><button class="button button-outline" data-buy-now="${course.id}">Buy now</button> <button class="button button-dark" data-add="${course.id}">Add to bag</button></div></div>
    </div>`;
  openModal("course-modal");
}

function toggleAuth(mode) {
  authMode = mode;
  $("#auth-title").textContent =
    mode === "register" ? "Welcome to Skillora" : "Good to see you again";
  $("#name-label").classList.toggle("hidden", mode === "login");
  $("#auth-name").required = mode === "register";
  $("#auth-name").classList.toggle("hidden", mode === "login");
  $("#auth-submit").textContent =
    mode === "register" ? "Create account" : "Log in";
  $("#auth-switch-copy").textContent =
    mode === "register" ? "Already have an account?" : "New to Skillora?";
  $("#auth-switch").textContent =
    mode === "register" ? "Log in" : "Create an account";
  $("#auth-message").textContent = "";
  openModal("auth-modal");
}

function renderLearning() {
  const name =
    currentUser && currentUser.name
      ? currentUser.name.split(" ")[0]
      : "Learner";
  $("#learning-content").innerHTML = `
    <p class="eyebrow">YOUR LITTLE WINS</p><h2 id="learning-title">My learning</h2><p>Keep going, ${escapeHtml(name)}. You're building something good.</p>
    <div class="learning-list">${
      enrollments.length
        ? enrollments
            .map((enrollment) => {
              const course = getCourse(enrollment.courseId);
              if (!course) return "";
              const progress = Math.max(
                0,
                Math.min(100, Number(enrollment.progress) || 0),
              );
              const nextLessonIndex = Math.min(
                Math.floor(progress / 25),
                course.lessons.length - 1,
              );
              const finished = progress >= 100;
              return `<article class="learning-card"><div class="learning-thumb" style="background-image:url('${course.image}')"></div><div><h3>${course.title}</h3><div class="progress-meta"><span>${finished ? "Course complete!" : `Next: ${course.lessons[nextLessonIndex]}`}</span><span>${progress}%</span></div><div class="progress-track"><div class="progress-fill" style="width:${progress}%"></div></div></div><button class="button button-outline" data-progress="${course.id}">${finished ? "Review" : "Continue"}</button></article>`;
            })
            .join("")
        : `<div class="learning-empty"><strong>Your learning journey starts here.</strong><p>Explore a course and make a little progress every day.</p><button class="button button-dark" data-close>Explore courses</button></div>`
    }</div>`;
  openModal("learning-modal");
}

function openCheckout() {
  if (!cart.length) return;
  const total = cart.reduce((sum, id) => sum + getCourse(id).price, 0);
  const savedName = currentUser && currentUser.name ? currentUser.name : "";
  const savedEmail = currentUser && currentUser.email ? currentUser.email : "";
  $("#checkout-content").innerHTML = `
    <p class="eyebrow">ONE LAST STEP</p><h2 id="checkout-title">Your next chapter.</h2><p class="checkout-intro">This is a demo checkout. No payment will be collected.</p>
    <div class="checkout-layout"><form class="checkout-form" id="checkout-form" novalidate>
      <label for="checkout-name">Full name</label><input id="checkout-name" name="name" autocomplete="name" value="${escapeHtml(savedName)}" required>
      <label for="checkout-email">Email address</label><input id="checkout-email" name="email" type="email" autocomplete="email" value="${escapeHtml(savedEmail)}" required>
      <p class="checkout-error" id="checkout-error"></p>
      <button class="button button-dark button-full" type="submit">Complete demo checkout · ${money(total)}</button>
    </form><div class="order-box"><h3>Order summary</h3>${cart
      .map((id) => {
        const course = getCourse(id);
        return `<div class="order-line"><span>${course.title}</span><strong>${money(course.price)}</strong></div>`;
      })
      .join(
        "",
      )}<div class="order-line order-total"><span>Total</span><strong>${money(total)}</strong></div></div></div>`;
  openModal("checkout-modal");
}

function escapeHtml(value) {
  return String(value).replace(
    /[&<>"']/g,
    (character) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        character
      ],
  );
}

function completeCheckout(name, email) {
  const purchased = cart.slice();
  const alreadyEnrolled = new Set(
    enrollments.map((enrollment) => enrollment.courseId),
  );
  purchased.forEach((courseId) => {
    if (!alreadyEnrolled.has(courseId))
      enrollments.push({
        courseId,
        progress: 0,
        enrolledAt: new Date().toISOString(),
      });
  });
  if (!writeStorage(STORAGE_KEYS.enrollments, enrollments)) return;
  if (currentUser) {
    currentUser = { ...currentUser, name, email };
    writeStorage(STORAGE_KEYS.currentUser, currentUser);
  }
  cart = [];
  updateCart();
  $("#checkout-content").innerHTML =
    `<div class="success-view"><span class="success-icon">✓</span><p class="eyebrow">YOU’RE IN</p><h2 id="checkout-title">A new thing begins.</h2><p>Your ${purchased.length === 1 ? "course is" : "courses are"} ready in My learning. We’ve saved your demo enrollment for ${escapeHtml(email)}.</p><button class="button button-dark" id="success-learning">Go to my learning <span>↗</span></button></div>`;
}

function changeProgress(courseId) {
  const enrollment = enrollments.find((item) => item.courseId === courseId);
  if (!enrollment) return;
  enrollment.progress = Math.min(100, (Number(enrollment.progress) || 0) + 25);
  if (!writeStorage(STORAGE_KEYS.enrollments, enrollments)) return;
  renderLearning();
  showToast(
    enrollment.progress === 100
      ? "Course complete. Look at you go!"
      : "Progress saved. Keep it up!",
  );
}

function handleCourseActivation(target) {
  if (target.closest("[data-save]")) {
    const id = target.closest("[data-save]").dataset.save;
    wishlist = wishlist.includes(id)
      ? wishlist.filter((savedId) => savedId !== id)
      : [...wishlist, id];
    writeStorage(STORAGE_KEYS.wishlist, wishlist);
    renderCourses();
    return true;
  }
  if (target.closest("[data-add]")) {
    const id = target.closest("[data-add]").dataset.add;
    addToCart(id, !target.closest("#course-modal"));
    if (target.closest("#course-modal")) openModal("course-modal");
    return true;
  }
  if (target.closest("[data-buy-now]")) {
    const id = target.closest("[data-buy-now]").dataset.buyNow;
    if (enrollments.some((enrollment) => enrollment.courseId === id)) {
      showToast("You're already enrolled in this course.");
      return true;
    }
    if (!cart.includes(id)) cart.push(id);
    updateCart();
    openCheckout();
    return true;
  }
  if (target.closest("[data-course]")) {
    openCourse(target.closest("[data-course]").dataset.course);
    return true;
  }
  return false;
}

$("#course-grid").addEventListener("click", (event) =>
  handleCourseActivation(event.target),
);
$("#course-grid").addEventListener("keydown", (event) => {
  if (
    (event.key === "Enter" || event.key === " ") &&
    event.target.matches("h3[data-course]")
  ) {
    event.preventDefault();
    openCourse(event.target.dataset.course);
  }
});
$("#course-search").addEventListener("input", renderCourses);
$("#category-filter").addEventListener("change", renderCourses);
$("#show-all").addEventListener("click", () => {
  $("#course-search").value = "";
  $("#category-filter").value = "All";
  renderCourses();
  $("#courses").scrollIntoView({ behavior: "smooth" });
});
$$(".category-card").forEach((button) =>
  button.addEventListener("click", () => {
    $("#category-filter").value = button.dataset.category;
    $("#course-search").value = "";
    renderCourses();
    $("#courses").scrollIntoView({ behavior: "smooth" });
  }),
);
$("#cart-trigger").addEventListener("click", openCart);
$("#overlay").addEventListener("click", closeCart);
$("#cart-items").addEventListener("click", (event) => {
  const removeButton = event.target.closest("[data-remove]");
  if (!removeButton) return;
  cart = cart.filter((id) => id !== removeButton.dataset.remove);
  updateCart();
  showToast("Course removed from your bag.");
});
document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-close]");
  if (!button) return;
  const containingModal = button.closest(".modal-wrap");
  if (containingModal) {
    containingModal.classList.add("hidden");
    document.body.classList.remove("modal-open");
  } else closeCart();
});
$$(".modal-wrap").forEach((modal) =>
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      modal.classList.add("hidden");
      document.body.classList.remove("modal-open");
    }
  }),
);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeCart();
    closeModals();
    $("#main-nav").classList.remove("open");
    $("#mobile-menu").setAttribute("aria-expanded", "false");
  }
});
$("#checkout-button").addEventListener("click", openCheckout);
$("#checkout-content").addEventListener("submit", (event) => {
  if (event.target.id !== "checkout-form") return;
  event.preventDefault();
  const name = $("#checkout-name").value.trim();
  const email = $("#checkout-email").value.trim();
  const error = $("#checkout-error");
  if (!name || !email || !$("#checkout-email").validity.valid) {
    error.textContent =
      "Enter your name and a valid email address to continue.";
    return;
  }
  completeCheckout(name, email);
});
$("#checkout-content").addEventListener("click", (event) => {
  if (event.target.closest("#success-learning")) renderLearning();
});
$("#course-modal-body").addEventListener("click", (event) =>
  handleCourseActivation(event.target),
);
$("#learning-content").addEventListener("click", (event) => {
  const progressButton = event.target.closest("[data-progress]");
  if (progressButton) changeProgress(progressButton.dataset.progress);
});
$("#learning-link").addEventListener("click", renderLearning);
$("#login-trigger").addEventListener("click", () => toggleAuth("login"));
$("#signup-trigger").addEventListener("click", () => toggleAuth("register"));
$("#auth-switch").addEventListener("click", () =>
  toggleAuth(authMode === "register" ? "login" : "register"),
);
$("#auth-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = $("#auth-name").value.trim();
  const email = $("#auth-email").value.trim().toLowerCase();
  const password = $("#auth-password").value;
  if (password.length < 6) {
    $("#auth-message").textContent =
      "Use a password with at least 6 characters.";
    return;
  }
  if (authMode === "register") {
    if (users.some((user) => user.email === email)) {
      $("#auth-message").textContent =
        "An account with this email already exists. Try logging in.";
      return;
    }
    users.push({ name, email, password });
    if (!writeStorage(STORAGE_KEYS.users, users)) return;
    currentUser = { name, email };
  } else {
    const user = users.find(
      (item) => item.email === email && item.password === password,
    );
    if (!user) {
      $("#auth-message").textContent =
        "We couldn't find that email and password combination.";
      return;
    }
    currentUser = { name: user.name, email: user.email };
  }
  if (!writeStorage(STORAGE_KEYS.currentUser, currentUser)) return;
  $("#auth-message").textContent =
    `You're all set, ${currentUser.name.split(" ")[0]}!`;
  showToast(
    `Welcome${currentUser.name ? `, ${currentUser.name.split(" ")[0]}` : ""}!`,
  );
  window.setTimeout(() => {
    $("#auth-modal").classList.add("hidden");
    document.body.classList.remove("modal-open");
  }, 700);
});
$("#mobile-menu").addEventListener("click", () => {
  const isOpen = $("#main-nav").classList.toggle("open");
  $("#mobile-menu").setAttribute("aria-expanded", String(isOpen));
});
$("#main-nav").addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    $("#main-nav").classList.remove("open");
    $("#mobile-menu").setAttribute("aria-expanded", "false");
  }
});
$("#newsletter-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const emailField = $("#newsletter-email");
  if (!emailField.validity.valid) return;
  $("#newsletter-message").textContent =
    "You're on the list. Keep being curious!";
  emailField.value = "";
  showToast("Thanks for subscribing!");
});

renderCourses();
updateCart();
$("#copyright-year").textContent = String(new Date().getFullYear());

$("#hello-button").addEventListener("click", () => {
  showToast("Button clicked!");
  console.log("Hello button was clicked by me kamesh !");
  alert("hellow this is kamesh");
});
