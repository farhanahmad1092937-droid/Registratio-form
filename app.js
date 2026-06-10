const form = document.getElementById("reg-form");
const submitBtn = document.getElementById("submit-btn");
const clearBtn = document.getElementById("clear-btn");

const regNoInput = document.getElementById("reg-no");
const fullNameInput = document.getElementById("full-name");
const fatherNameInput = document.getElementById("father-name");
const emailInput = document.getElementById("email");
const courseInput = document.getElementById("course");

const creditInput = document.getElementById("credit-hours");
const feeInput = document.getElementById("fee");

const regList = document.getElementById("reg-list");

const RATE_PER_CH = 2500;

// courses data
const courses = [
  { code: "COSC-3145", title: "Web Technologies", credits: 4 },
  { code: "COSC-2134", title: "Data Structures", credits: 4 },
  { code: "COSC-3121", title: "Database Systems", credits: 3 },
  { code: "MATH-2112", title: "Linear Algebra", credits: 3 },
];

// student records
const registrations = [
  {
    id: "1",
    regNo: "F22BDOCS1M01011",
    fullName: "Ahmed Ali",
    fatherName: "Ali Raza",
    email: "ahmed.ali@iub.edu.pk",
    course: "COSC-2134",
  },
  {
    id: "2",
    regNo: "F22BDOCS1M01023",
    fullName: "Sara Malik",
    fatherName: "Tariq Malik",
    email: "sara.malik@iub.edu.pk",
    course: "COSC-2134",
  },
  {
    id: "3",
    regNo: "F22BDOCS1M01035",
    fullName: "Usman Tariq",
    fatherName: "Tariq Mehmood",
    email: "usman.tariq@iub.edu.pk",
    course: "MATH-2112",
  },
];

// when course changes update fee
courseInput.addEventListener("change", function (e) {
  const selectedOption = e.target.options[e.target.selectedIndex];

  const credits = selectedOption.getAttribute("data-credits");

  if (credits) {
    const fee = RATE_PER_CH * parseInt(credits);

    creditInput.value = credits + "CH";

    feeInput.value = "PKR " + fee.toLocaleString();
  } else {
    creditInput.value = "";
    feeInput.value = "";
  }
});

// clear form button
clearBtn.addEventListener("click", function () {
  resetForm();
});

// show list first time
renderRegistrations();

function renderRegistrations() {
  regList.innerHTML = "";

  registrations.forEach(function (student) {
    const li = document.createElement("li");

    li.className = "reg-item";

    const divItemInfo = document.createElement("div");
    divItemInfo.className = "item-info";

    const nameEl = document.createElement("strong");
    nameEl.textContent = student.fullName;
    divItemInfo.appendChild(nameEl);

    const nameE2 = document.createElement("span");
    nameE2.textContent = student.fatherName;
    divItemInfo.appendChild(nameE2);

    const emailEl = document.createElement("span");
    emailEl.textContent = student.email;
    divItemInfo.appendChild(emailEl);

    const spanEl = document.createElement("span");
    spanEl.textContent =
      student.regNo +
      " | " +
      student.fatherName +
      " | " +
      student.course;

    divItemInfo.appendChild(spanEl);

    const divItemActions = document.createElement("div");
    divItemActions.className = "item-actions";

    const editBtn = document.createElement("button");
    editBtn.className = "btn-edit";
    editBtn.dataset.id = student.id;
    editBtn.textContent = "Edit";

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "btn-delete";
    deleteBtn.dataset.id = student.id;
    deleteBtn.textContent = "Delete";

    divItemActions.appendChild(editBtn);
    divItemActions.appendChild(deleteBtn);

    li.appendChild(divItemInfo);
    li.appendChild(divItemActions);

    regList.appendChild(li);
  });
}

// show error
function showError(inputEl, errorId, message) {
  inputEl.classList.add("input-error");

  const span = document.getElementById(errorId);

  span.textContent = message;
  span.classList.add("visible");
}

// clear error
function clearError(inputEl, errorId) {
  inputEl.classList.remove("input-error");

  const span = document.getElementById(errorId);

  span.textContent = "";
  span.classList.remove("visible");
}

// form validation step by step
function validateForm() {
  clearError(regNoInput, "err-reg-no");
  clearError(fullNameInput, "err-full-name");
  clearError(fatherNameInput, "err-father-name");
  clearError(emailInput, "err-email");
  clearError(courseInput, "err-course");

  // roll no check
  if (!regNoInput.value.trim()) {
    showError(regNoInput, "err-reg-no", "Enter Roll Number");
    regNoInput.focus();
    return false;
  }

  // name check
  if (!fullNameInput.value.trim()) {
    showError(fullNameInput, "err-full-name", "Enter Full Name");
    fullNameInput.focus();
    return false;
  }

  // father name check
  if (!fatherNameInput.value.trim()) {
    showError(fatherNameInput, "err-father-name", "Enter Father Name");
    fatherNameInput.focus();
    return false;
  }

  // email check
  if (!emailInput.value.trim()) {
    showError(emailInput, "err-email", "Enter Email");
    emailInput.focus();
    return false;
  }

  // course check
  if (!courseInput.value) {
    showError(courseInput, "err-course", "Select Course");
    courseInput.focus();
    return false;
  }

  return true;
}

let currentId = null;

// submit form
form.addEventListener("submit", function (e) {
  e.preventDefault();

  if (validateForm()) {
    if (!currentId) {
      const data = {
        id: registrations.length
          ? (parseInt(registrations.at(-1).id) + 1).toString()
          : "1",

        regNo: regNoInput.value.trim(),
        fullName: fullNameInput.value.trim(),
        fatherName: fatherNameInput.value.trim(),
        email: emailInput.value.trim(),
        course: courseInput.value,
      };

      registrations.push(data);
    } else {
      const student = registrations.find((s) => s.id == currentId);

      student.regNo = regNoInput.value.trim();
      student.fullName = fullNameInput.value.trim();
      student.fatherName = fatherNameInput.value.trim();
      student.email = emailInput.value.trim();
      student.course = courseInput.value;

      currentId = null;

      submitBtn.textContent = "Register Course";
    }

    renderRegistrations();
    resetForm();
  }
});

// edit and delete buttons
regList.addEventListener("click", function (e) {
  const editBtn = e.target.closest(".btn-edit");
 
  // edit
  if (editBtn) {
    populateForm(editBtn.dataset.id);
  }
});

// fill form for edit
function populateForm(id) {
  const student = registrations.find((s) => s.id == id);

  if (!student) return;

  currentId = id;

  regNoInput.value = student.regNo;
  fullNameInput.value = student.fullName;
  fatherNameInput.value = student.fatherName;
  emailInput.value = student.email;
  courseInput.value = student.course;

  submitBtn.textContent = "Save Changes";
}

// reset form
function resetForm() {
  form.reset();

  creditInput.value = "";
  feeInput.value = "";

  currentId = null;

  clearError(regNoInput, "err-reg-no");
  clearError(fullNameInput, "err-full-name");
  clearError(fatherNameInput, "err-father-name");
  clearError(emailInput, "err-email");
  clearError(courseInput, "err-course");

  submitBtn.textContent = "Register Course";
}