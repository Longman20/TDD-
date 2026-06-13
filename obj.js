const form = document.getElementById("myForm");

form.addEventListener("submit", (event) => {
  event.preventDefault(); // stops the form from submitting

  // run all validations one final time
  validateEmail();
  validateCountry();
  validatePostal();
  validatePassword();
  validateConfirmPassword();
  // check if any errors are still active
  if (!form.checkValidity()) {
    return; // stop — there are still errors
  }

  // all valid — high five!
  alert("High five! 🙌 Form submitted successfully!");
});

function showError(input, errorElement, message) {
  errorElement.textContent = message; // sets the error message
  errorElement.className = "error active"; // makes it visible
  input.setCustomValidity("invalid"); // tells browser it's invalid
}

function clearError(input, errorElement) {
  errorElement.textContent = ""; // clears the message
  errorElement.className = "error"; // hides it
  input.setCustomValidity(""); // tells browser it's valid
}

const email = document.getElementById("email");
const emailError = document.getElementById("emailError");

function validateEmail() {
  const pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  if (email.validity.valueMissing) {
    showError(email, emailError, "Email is required");
  } else if (email.validity.typeMismatch || !pattern.test(email.value)) {
    showError(email, emailError, "Please enter a valid email address");
  } else {
    clearError(email, emailError);
  }
}

email.addEventListener("input", validateEmail); // fires as user types
email.addEventListener("blur", validateEmail); // fires when user leaves

const country = document.getElementById("country");
const countryError = document.getElementById("countryError");

// populate the select with all countries
function populateCountries() {
  const regionNames = new Intl.DisplayNames(["en"], { type: "region" });

  const codes = [
    "AF",
    "AL",
    "DZ",
    "AD",
    "AO",
    "AG",
    "AR",
    "AM",
    "AU",
    "AT",
    "AZ",
    "BS",
    "BH",
    "BD",
    "BB",
    "BY",
    "BE",
    "BZ",
    "BJ",
    "BT",
    "BO",
    "BA",
    "BW",
    "BR",
    "BN",
    "BG",
    "BF",
    "BI",
    "CV",
    "KH",
    "CM",
    "CA",
    "CF",
    "TD",
    "CL",
    "CN",
    "CO",
    "KM",
    "CG",
    "CD",
    "CR",
    "HR",
    "CU",
    "CY",
    "CZ",
    "DK",
    "DJ",
    "DM",
    "DO",
    "EC",
    "EG",
    "SV",
    "GQ",
    "ER",
    "EE",
    "SZ",
    "ET",
    "FJ",
    "FI",
    "FR",
    "GA",
    "GM",
    "GE",
    "DE",
    "GH",
    "GR",
    "GD",
    "GT",
    "GN",
    "GW",
    "GY",
    "HT",
    "HN",
    "HU",
    "IS",
    "IN",
    "ID",
    "IR",
    "IQ",
    "IE",
    "IL",
    "IT",
    "JM",
    "JP",
    "JO",
    "KZ",
    "KE",
    "KI",
    "KW",
    "KG",
    "LA",
    "LV",
    "LB",
    "LS",
    "LR",
    "LY",
    "LI",
    "LT",
    "LU",
    "MG",
    "MW",
    "MY",
    "MV",
    "ML",
    "MT",
    "MH",
    "MR",
    "MU",
    "MX",
    "FM",
    "MD",
    "MC",
    "MN",
    "ME",
    "MA",
    "MZ",
    "MM",
    "NA",
    "NR",
    "NP",
    "NL",
    "NZ",
    "NI",
    "NE",
    "NG",
    "KP",
    "NO",
    "OM",
    "PK",
    "PW",
    "PA",
    "PG",
    "PY",
    "PE",
    "PH",
    "PL",
    "PT",
    "QA",
    "RO",
    "RU",
    "RW",
    "KN",
    "LC",
    "VC",
    "WS",
    "SM",
    "ST",
    "SA",
    "SN",
    "RS",
    "SC",
    "SL",
    "SG",
    "SK",
    "SI",
    "SB",
    "SO",
    "ZA",
    "KR",
    "SS",
    "ES",
    "LK",
    "SD",
    "SR",
    "SE",
    "CH",
    "SY",
    "TW",
    "TJ",
    "TZ",
    "TH",
    "TL",
    "TG",
    "TO",
    "TT",
    "TN",
    "TR",
    "TM",
    "TV",
    "UG",
    "UA",
    "AE",
    "GB",
    "US",
    "UY",
    "UZ",
    "VU",
    "VA",
    "VE",
    "VN",
    "YE",
    "ZM",
    "ZW",
  ];

  // add placeholder first
  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = "-- Select your country --";
  country.appendChild(placeholder);

  // convert codes to names, sort alphabetically, then inject
  codes
    .map((code) => ({ code, name: regionNames.of(code) }))
    .sort((a, b) => a.name.localeCompare(b.name))
    .forEach(({ code, name }) => {
      const option = document.createElement("option");
      option.value = code;
      option.textContent = name;
      country.appendChild(option);
    });
}

function validateCountry() {
  if (country.validity.valueMissing || country.value === "") {
    showError(country, countryError, "Please select a country");
  } else {
    clearError(country, countryError);
  }
}

populateCountries();

country.addEventListener("change", validateCountry);
country.addEventListener("blur", validateCountry);

const postal = document.getElementById("postal");
const postalError = document.getElementById("postalError");

function validatePostal() {
  const value = postal.value.trim();
  const pattern = /^\d{6}$/;
  if (postal.validity.valueMissing || value === "") {
    showError(postal, postalError, "Postal code is required");
  } else if (!pattern.test(value)) {
    showError(postal, postalError, "Postal must be six digits");
  } else {
    clearError(postal, postalError);
  }
}
postal.addEventListener("input", validatePostal);
postal.addEventListener("blur", validatePostal);

const password = document.getElementById("password");
const passwordError = document.getElementById("passwordError");
const confirmPassword = document.getElementById("confirmPassword");
const confirmPasswordError = document.getElementById("confirmPasswordError");

function validatePassword() {
  const value = password.value;
  const pattern =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  if (password.validity.valueMissing || value === "") {
    showError(password, passwordError, "Password is required");
  } else if (!pattern.test(value)) {
    showError(
      password,
      passwordError,
      "Password must include uppercase, lowercase, a number, and a special character",
    );
  } else if (password.validity.tooShort) {
    showError(
      password,
      passwordError,
      "Password must be at least 8 characters",
    );
  } else {
    clearError(password, passwordError);
  }
}
function validateConfirmPassword() {
  if (confirmPassword.validity.valueMissing || confirmPassword.value === "") {
    showError(
      confirmPassword,
      confirmPasswordError,
      "Please confirm your password",
    );
  } else if (confirmPassword.value !== password.value) {
    showError(confirmPassword, confirmPasswordError, "Passwords do not match");
  } else {
    clearError(confirmPassword, confirmPasswordError);
  }
}

password.addEventListener("input", () => {
  validatePassword();
  if (confirmPassword.value !== "") {
    validateConfirmPassword();
  }
});
password.addEventListener("blur", validatePassword);
confirmPassword.addEventListener("input", validateConfirmPassword);
confirmPassword.addEventListener("blur", validateConfirmPassword);
