
var fullName = document.getElementById("contactName")
var phoneNumber = document.getElementById("contactPhone")
var emailAdress = document.getElementById("contactEmail")
var address = document.getElementById("contactAddress")
var groupContact = document.getElementById("contactCategory")
var favContact = document.getElementById("isFavorite")
var emergContact = document.getElementById("isEmergency")

var contactPhotoReview = document.getElementById("contactAvatarImg")
var userImage = document.getElementById("contactPhotoInput")
var defaultAvatarIcon = document.getElementById("defaultAvatarIcon");

var searchInput = document.getElementById("searchInput")
var contactPlace = document.getElementById("contactsContainer")
var favList = document.getElementById("favoritesList")
var EmergList = document.getElementById("emergencyList")

var totalCount = document.getElementById("totalCount");
var favCount = document.getElementById("favoritesCount");
var emergCount = document.getElementById("emergencyCount");
var subCount = document.getElementById("subtitleCount");

var contactForm = document.getElementById("contactForm");
var contactModal = document.getElementById("contactModal");
var modalTitle = document.getElementById("modalTitle");
var contactId = document.getElementById("contactId");

var contactList = []
var currentIndex = ""
var currentPhotoData = "";

if (localStorage.getItem("contList") !== null) {
    contactList = JSON.parse(localStorage.getItem("contList"))
    displayContact(contactList)
}


function validateNameRegex() {

    fullNameRegex = /^[A-Za-z ]{2,50}$/;
    var warningMessage = document.querySelector(".warningMessage")

    if (fullNameRegex.test(fullName.value)) {
        warningMessage.classList.add("d-none");
        return true
    } else {
        warningMessage.classList.remove("d-none")
        return false
    }

}


function validatePhoneRegex() {

    var egyptPhoneRegex = /^01[0125][0-9]{8}$/;
    var phoneWarning = document.querySelector(".phoneWarningMessage");
    var cleanPhone = phoneNumber.value.replace(/[\s-]/g, "");

    if (egyptPhoneRegex.test(cleanPhone)) {
        phoneWarning.classList.add("d-none");
        return true;
    } else {
        phoneWarning.classList.remove("d-none");
        return false;
    }
}

function validateEmailRegex() {
    var emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
    var emailWarning = document.querySelector(".emailWarningMessage");
    var cleanEmail = emailAdress.value.trim();

    if (cleanEmail === "") {
        emailWarning.classList.add("d-none");
        return true;
    }

    if (emailRegex.test(cleanEmail)) {
        emailWarning.classList.add("d-none");
        return true;
    } else {
        emailWarning.classList.remove("d-none");
        return false;
    }
}



function saveContact() {
    var nameValue = fullName.value.trim();
    var phoneValue = phoneNumber.value.replace(/[\s-]/g, "");
    var emailValue = emailAdress.value.trim();

    if (document.activeElement) {
        document.activeElement.blur();
    }

    if (nameValue === "") {
        validateNameRegex();
        Swal.fire({
            target: "#contactModal",
            icon: "error",
            title: "Missing Name",
            text: "Please enter a name for the contact!"
        });
        return;
    }

    if (!validateNameRegex()) {
        Swal.fire({
            target: "#contactModal",
            icon: "error",
            title: "Invalid Name",
            text: "Name should contain only letters and spaces (2-50 characters)"
        });
        return;
    }

    if (phoneValue === "") {
        validatePhoneRegex();
        Swal.fire({
            target: "#contactModal",
            icon: "error",
            title: "Missing Phone",
            text: "Please enter a phone number!"
        });
        return;
    }

    if (!validatePhoneRegex()) {
        Swal.fire({
            target: "#contactModal",
            icon: "error",
            title: "Invalid Phone",
            text: "Please enter a valid Egyptian phone number"
        });
        return;
    }

    if (!validateEmailRegex()) {
        Swal.fire({
            target: "#contactModal",
            icon: "error",
            title: "Invalid Email",
            text: "Please enter a valid email address"
        });
        return;
    }

    var contact = {
        name: nameValue,
        phone: phoneNumber.value.trim(),
        email: emailValue,
        address: address.value.trim(),
        group: groupContact.value,
        favorite: favContact.checked,
        emergency: emergContact.checked,
        image: userImage.files[0] ? userImage.files[0].name : ""
    };

    if (currentIndex === "") {
        contactList.push(contact);
    } else {
        contactList[currentIndex] = contact;
        currentIndex = "";
    }

    localStorage.setItem("contList", JSON.stringify(contactList));
    clearInput();
    displayContact(contactList);

    var modalInstance = bootstrap.Modal.getOrCreateInstance(contactModal);
    modalInstance.hide();
}




function clearInput() {
    fullName.value = "";
    phoneNumber.value = "";
    emailAdress.value = "";
    address.value = "";
    groupContact.value = "";
    favContact.checked = false;
    emergContact.checked = false;
    userImage.value = "";
    contactPhotoReview.src = "";
    contactPhotoReview.classList.add("d-none");
    defaultAvatarIcon.classList.remove("d-none");
    document.querySelector(".warningMessage").classList.add("d-none");
    document.querySelector(".phoneWarningMessage").classList.add("d-none");
    document.querySelector(".emailWarningMessage").classList.add("d-none");


}


function getInitials(name) {
    var firstLetters = name.trim().split(" ");
    var splitLetters = firstLetters[0].slice(0, 1) + (firstLetters[1] ? firstLetters[1].slice(0, 1) : "");
    return splitLetters.toUpperCase();
}



function displayContact(arr) {
    var container = ""
    for (var i = 0; i < arr.length; i++) {
        container += ` <div class="col-lg-6">

            <div class="card border-0 rounded-4 shadow-sm bg-white overflow-hidden">
                <div class="card-body p-4">

                    <!-- Header: Avatar + Name + Phone -->
                    <div class="d-flex align-items-center gap-3 mb-3">
                        <div class="position-relative flex-shrink-0">
                            <div class="rounded-4 text-white fw-bold d-flex align-items-center justify-content-center fs-5"
                                style="width: 64px; height: 64px; background-color: #5b3df5;">
                                ${arr[i].image
                          ? `<img src="./images/${arr[i].image}" alt="${arr[i].name}" class="w-100 h-100 rounded-4 object-fit-cover">`
                           : getInitials(arr[i].name)
                          }
                            </div>
                            <!-- Favorite Badge -->
                            ${arr[i].favorite ? `
                          <span
                          class="position-absolute top-0 start-100 translate-middle badge rounded-circle bg-warning text-white border border-2 border-white d-flex align-items-center justify-content-center p-0"
                          style="width: 24px; height: 24px;">
                          <i class="fa-solid fa-star" style="font-size: 0.65rem;"></i>
                          </span>
                          ` : ""}
                            <!-- Emergency Badge -->
                           ${arr[i].emergency ? `
                          <span
                          class="position-absolute top-100 start-100 translate-middle badge rounded-circle text-white border border-2 border-white d-flex align-items-center justify-content-center p-0"
                          style="width: 24px; height: 24px; background-color: #ff1e56;">
                          <i class="fa-solid fa-heart-pulse" style="font-size: 0.65rem;"></i>
                          </span>
                          `    : ""}

                        </div>

                        <div class="min-w-0">
                            <h5 class="fw-bold text-dark mb-1 text-truncate">${arr[i].name}</h5>
                            <div
                                class="d-inline-flex align-items-center gap-2 bg-primary-subtle text-primary rounded-2 px-2 py-1 small fw-medium">
                                <i class="fa-solid fa-phone" style="font-size: 0.7rem;"></i>
                                <span>${arr[i].phone}</span>
                            </div>
                        </div>
                    </div>

                                       ${arr[i].email ? `
                    <!-- Email Row -->
                    <div class="d-flex align-items-center gap-3 mb-2 text-secondary">
                        <span
                            class="rounded-3 bg-primary-subtle text-primary d-flex align-items-center justify-content-center flex-shrink-0"
                            style="width: 32px; height: 32px;">
                            <i class="fa-solid fa-envelope small"></i>
                        </span>
                        <span class="small text-truncate">${arr[i].email}</span>
                    </div>
                    ` : ""}

                    ${arr[i].address ? `
                    <!-- Address Row -->
                    <div class="d-flex align-items-center gap-3 mb-3 text-secondary">
                        <span
                            class="rounded-3 bg-success-subtle text-success d-flex align-items-center justify-content-center flex-shrink-0"
                            style="width: 32px; height: 32px;">
                            <i class="fa-solid fa-location-dot small"></i>
                        </span>
                        <span class="small text-truncate">${arr[i].address}</span>
                    </div>
                    ` : ""}

                    <!-- Badges Row -->
                    <div class="d-flex flex-wrap gap-2">
                        ${arr[i].group ? `
                        <span class="badge rounded-2 bg-primary-subtle text-primary fw-semibold px-2 py-1">${arr[i].group}</span>
                        ` : ""}
                        ${arr[i].emergency ? `
                        <span class="badge rounded-2 bg-danger-subtle text-danger fw-semibold px-2 py-1">
                            <i class="fa-solid fa-heart-pulse me-1"></i>Emergency
                        </span>
                        ` : ""}
                    </div>

                </div>

                <!-- Footer Actions -->
                <div
                    class="card-footer bg-light bg-opacity-50 border-top px-4 py-3 d-flex align-items-center justify-content-between">
                    <div class="d-flex align-items-center gap-2">
                        <a href="tel:01010101010"
                            class="btn btn-success-subtle text-success rounded-3 d-flex align-items-center justify-content-center p-0 border-0"
                            style="width: 38px; height: 38px;" aria-label="Call">
                            <i class="fa-solid fa-phone small"></i>
                        </a>
                        <a href="mailto:shelock@homes.com"
                            class="btn bg-primary-subtle text-primary rounded-3 d-flex align-items-center justify-content-center p-0 border-0"
                            style="width: 38px; height: 38px;" aria-label="Email">
                            <i class="fa-solid fa-envelope small"></i>
                        </a>
                    </div>

                    <div class="d-flex align-items-center gap-2">
                        <button type="button" onclick="toggleFavorite(${i})"
                class="btn ${arr[i].favorite ? 'bg-warning-subtle text-warning' : 'btn-light text-secondary'} rounded-3 d-flex align-items-center justify-content-center p-0 border-0"
               style="width: 38px; height: 38px;" aria-label="Favorite">
                  <i class="${arr[i].favorite ? 'fa-solid' : 'fa-regular'} fa-star small"></i>
                </button>

                        <button type="button" onclick="toggleEmergency(${i})"
                  class="btn ${arr[i].emergency ? 'bg-danger-subtle text-danger' : 'btn-light text-secondary'} rounded-3 d-flex align-items-center justify-content-center p-0 border-0"
                 style="width: 38px; height: 38px;" aria-label="Emergency">
                 <i class="${arr[i].emergency ? 'fa-solid' : 'fa-regular'} fa-heart-pulse small"></i>
                 </button>

                        <button type="button" onclick = "getContactToUpdate(${i})"
                            class="btn btn-light text-secondary rounded-3 d-flex align-items-center justify-content-center p-0 border-0"
                            style="width: 38px; height: 38px;" aria-label="Edit">
                            <i class="fa-solid fa-pen small"></i>
                        </button>
                        <button type="button" onclick = "deleteContact(${i})"
                            class="btn btn-light text-secondary rounded-3 d-flex align-items-center justify-content-center p-0 border-0"
                            style="width: 38px; height: 38px;" aria-label="Delete">
                            <i class="fa-solid fa-trash small"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div> `
    }

    document.getElementById("contactsContainer").innerHTML = container

    displayFavorites(arr);
    displayEmergency(arr);
    updateCounts(arr);
}


function displayFavorites(arr) {
    var favBox = "";

    for (var i = 0; i < arr.length; i++) {
        if (arr[i].favorite) {
            var avatar = arr[i].image
                ? `<img src="./images/${arr[i].image}" alt="${arr[i].name}" class="w-100 h-100 rounded-3 object-fit-cover">`
                : getInitials(arr[i].name);

            favBox += `
                <div class="fav-sidebar-item d-flex align-items-center justify-content-between rounded-3 p-2 mb-2 text-start">
                    <div class="d-flex align-items-center gap-2 min-w-0">
                        <div class="rounded-3 text-white fw-bold d-flex align-items-center justify-content-center flex-shrink-0"
                            style="width: 38px; height: 38px; background-color: #5b3df5; font-size: 0.85rem;">
                            ${avatar}
                        </div>
                        <div class="min-w-0">
                            <div class="fw-semibold text-dark small text-truncate">${arr[i].name}</div>
                            <div class="text-muted" style="font-size: 0.75rem;">${arr[i].phone}</div>
                        </div>
                    </div>
                    <a href="tel:${arr[i].phone}"
                        class="fav-call-btn btn rounded-3 d-flex align-items-center justify-content-center p-0 border-0 flex-shrink-0"
                        style="width: 32px; height: 32px;" aria-label="Call">
                        <i class="fa-solid fa-phone" style="font-size: 0.75rem;"></i>
                    </a>
                </div>
            `;
        }
    }

    if (favBox === "") {
        favList.innerHTML = `<p class="text-muted small mb-0 py-3">No favorites yet</p>`;
    } else {
        favList.innerHTML = favBox;
    }
}



function displayEmergency(arr) {
    var emergBox = "";

    for (var i = 0; i < arr.length; i++) {
        if (arr[i].emergency) {
            var avatar = arr[i].image
                ? `<img src="./images/${arr[i].image}" alt="${arr[i].name}" class="w-100 h-100 rounded-3 object-fit-cover">`
                : getInitials(arr[i].name);

            emergBox += `
                <div class="emerg-sidebar-item d-flex align-items-center justify-content-between rounded-3 p-2 mb-2 text-start">
                    <div class="d-flex align-items-center gap-2 min-w-0">
                        <div class="rounded-3 text-white fw-bold d-flex align-items-center justify-content-center flex-shrink-0"
                            style="width: 38px; height: 38px; background-color: #5b3df5; font-size: 0.85rem;">
                            ${avatar}
                        </div>
                        <div class="min-w-0">
                            <div class="fw-semibold text-dark small text-truncate">${arr[i].name}</div>
                            <div class="text-muted" style="font-size: 0.75rem;">${arr[i].phone}</div>
                        </div>
                    </div>
                    <a href="tel:${arr[i].phone}"
                        class="emerg-call-btn btn rounded-3 d-flex align-items-center justify-content-center p-0 border-0 flex-shrink-0"
                        style="width: 32px; height: 32px;" aria-label="Call">
                        <i class="fa-solid fa-phone" style="font-size: 0.75rem;"></i>
                    </a>
                </div>
            `;
        }
    }

    if (emergBox === "") {
        EmergList.innerHTML = `<p class="text-muted small mb-0 py-3">No emergency contacts</p>`;
    } else {
        EmergList.innerHTML = emergBox;
    }
}







function deleteContact(index) {
    contactList.splice(index, 1)
    localStorage.setItem("contList", JSON.stringify(contactList))

    displayContact(contactList)
}


function searchContactByName(contact, search) {
    return String(contact.name || "").toLowerCase().includes(search);
}

function searchContactByPhone(contact, search) {
    return String(contact.phone || "").toLowerCase().includes(search);
}

function searchContactByEmail(contact, search) {
    return String(contact.email || "").toLowerCase().includes(search);
}






function searchContact() {
    var search = document.getElementById("searchInput").value.trim().toLowerCase()
    var searchArray = []

    for (var i = 0; i < contactList.length; i++) {
        var contact = contactList[i]
        if (
            searchContactByName(contact, search) ||
            searchContactByPhone(contact, search) ||
            searchContactByEmail(contact, search)
        ) {
            searchArray.push(contact);
        }

    }
    displayContact(searchArray);
}


function getContactToUpdate(index) {

    currentIndex = index

    fullName.value = contactList[index].name,
        phoneNumber.value = contactList[index].phone,
        emailAdress.value = contactList[index].email,
        address.value = contactList[index].address,
        groupContact.value = contactList[index].group,
        favContact.checked = Boolean(contactList[index].favorite),
        emergContact.checked = Boolean(contactList[index].emergency)

    var modalElement = document.getElementById("contactModal");
    var contactModal = bootstrap.Modal.getOrCreateInstance(modalElement);
    contactModal.show();

}


if (contactModal) {
    contactModal.addEventListener("hide.bs.modal", function () {
        if (document.activeElement && contactModal.contains(document.activeElement)) {
            document.activeElement.blur();
        }
    });
}


function previewContactPhoto() {
    var fileName = userImage.files[0].name;
    contactPhotoReview.src = "./images/" + fileName;
    contactPhotoReview.classList.remove("d-none");
    defaultAvatarIcon.classList.add("d-none");
}


function updateCounts(arr) {
    var favTotal = 0;
    var emergTotal = 0;

    for (var i = 0; i < arr.length; i++) {
        if (arr[i].favorite) {
            favTotal++;
        }
        if (arr[i].emergency) {
            emergTotal++;
        }
    }

    totalCount.textContent = arr.length;
    subCount.textContent = arr.length;
    favCount.textContent = favTotal;
    emergCount.textContent = emergTotal;
}



function toggleFavorite(index) {
    contactList[index].favorite = !contactList[index].favorite;
    localStorage.setItem("contList", JSON.stringify(contactList));
    displayContact(contactList);
}

function toggleEmergency(index) {
    contactList[index].emergency = !contactList[index].emergency;
    localStorage.setItem("contList", JSON.stringify(contactList));
    displayContact(contactList);
}






