// Inilialized the list
let thrivingList = [];
let strugglingList = [];
let currentStatus = "all";

// all count
let totalCount = document.getElementById("total");
let thrivingCount = document.getElementById("thrivingCount");
let strugglingCount = document.getElementById("strugglingCount");

// all filter button
const totalFilterBtn = document.getElementById("all-filter-btn");
const thrivingFilterBtn = document.getElementById("thriving-filter-btn");
const strugglingFilterBtn = document.getElementById("struggling-filter-btn");

// all cards container
const allCardSection = document.getElementById("allCard");

// main container event delegation
const mainContainer = document.querySelector("main");
// filtered section
const filteredSection = document.getElementById("filtered-Section");

// calculate function
function calculateCount() {
    totalCount.innerText = allCardSection.children.length;
    thrivingCount.innerText = thrivingList.length;
    strugglingCount.innerText = strugglingList.length;
}
calculateCount();

// Toggle Style
function toggleStyle(id) {
    // add default
    totalFilterBtn.classList.add("bg-gray-400", "text-black");
    thrivingFilterBtn.classList.add("bg-gray-400", "text-black");
    strugglingFilterBtn.classList.add("bg-gray-400", "text-black");

    // remove every color
    totalFilterBtn.classList.remove("bg-black", "text-white");
    thrivingFilterBtn.classList.remove("bg-black", "text-white");
    strugglingFilterBtn.classList.remove("bg-black", "text-white");

    // this is the btn that clicked for filter
    const selected = document.getElementById(id);
    currentStatus = id;
    selected.classList.remove("bg-gray-400");
    selected.classList.add("bg-black", "text-white");

    // showing cards inside toggle button
    if (id == "thriving-filter-btn") {
        allCardSection.classList.add("hidden");
        filteredSection.classList.remove("hidden");
        renderThriving();
    } else if (id == "all-filter-btn") {
        allCardSection.classList.remove("hidden");
        filteredSection.classList.add("hidden");
    } else if (id == "struggling-filter-btn") {
        allCardSection.classList.add("hidden");
        filteredSection.classList.remove("hidden");
        renderStruggling();
    }
}

// main functions
mainContainer.addEventListener("click", function (event) {
    // thriving functionalities
    if (event.target.classList.contains("thriving-btn")) {
        const parentNode = event.target.parentNode.parentNode;
        const plantName = parentNode.querySelector(".plantName").innerText;
        const latinName = parentNode.querySelector(".latinName").innerText;
        const light = parentNode.querySelector(".light").innerText;
        const water = parentNode.querySelector(".water").innerText;
        const leafStatus = parentNode.querySelector(".leafStatus").innerText;
        const note = parentNode.querySelector(".notes").innerText;

        // To update the status dynamically in the toggle button section card
        parentNode.querySelector(".leafStatus").innerText = "Thriving";

        // making object of card
        const cardInfo = {
            plantName,
            latinName,
            light,
            water,
            leafStatus: "Thriving",
            note,
        };
        // console.log(cardInfo);

        // check if the array contains it already
        const plantExist = thrivingList.find(
            (item) => item.plantName == cardInfo.plantName,
        );

        if (!plantExist) {
            thrivingList.push(cardInfo);
        }

        // inside filtered more filtering
        strugglingList = strugglingList.filter(
            (item) => item.plantName != cardInfo.plantName,
        );

        // then render the filtered section
        if (currentStatus == "struggling-filter-btn") {
            renderStruggling();
        }

        // make calculate
        calculateCount();
    } else if (event.target.classList.contains("struggling-btn")) {
        const parentNode = event.target.parentNode.parentNode;
        const plantName = parentNode.querySelector(".plantName").innerText;
        const latinName = parentNode.querySelector(".latinName").innerText;
        const light = parentNode.querySelector(".light").innerText;
        const water = parentNode.querySelector(".water").innerText;
        const leafStatus = parentNode.querySelector(".leafStatus").innerText;
        const note = parentNode.querySelector(".notes").innerText;

        // To update the status dynamically in the toggle button section card
        parentNode.querySelector(".leafStatus").innerText = "Struggling";

        // making object of card
        const cardInfo = {
            plantName,
            latinName,
            light,
            water,
            leafStatus: "Struggling",
            note,
        };
        // console.log(cardInfo);

        // check if the array contains it already
        const plantExist = strugglingList.find(
            (item) => item.plantName == cardInfo.plantName,
        );

        if (!plantExist) {
            strugglingList.push(cardInfo);
        }

        thrivingList = thrivingList.filter(
            (item) => item.plantName != cardInfo.plantName,
        );

        if (currentStatus == "thriving-filter-btn") {
            renderThriving();
        }

        // make calculate
        calculateCount();

        // then render the filtered section
        // renderStruggling();
    }
});

// render list to the specific button section
function renderThriving() {
    filteredSection.innerHTML = "";

    for (let thrive of thrivingList) {
        let div = document.createElement("div");
        div.className = "plantCard flex justify-between border p-6 rounded-3xl";
        div.innerHTML = `
                <div class="space-y-4">
                    <!-- part one -->
                    <div>
                        <h2 class="plantName text-4xl">${thrive.plantName}</h2>
                        <p class="latinName text-gray-400 text-xl">Latin Name</p>
                    </div>
                    <!-- part two -->
                    <span class="light badge badge-outline badge-info">Bright Indicate</span>
                    <span class="water badge badge-outline badge-info">Weekly</span>
                    <!-- part three -->
                     <br>
                    <p class="leafStatus">${thrive.leafStatus}</p>
                    <p class="notes">New Leaf growing every day with us</p>
                    <div>
                        <button class="thriving-btn btn btn-outline btn-success">Thrive</button>
                        <button class="struggling-btn btn btn-outline btn-error">Struggle</button>
                    </div>
                </div>

                <!-- right side -->
                <div>
                    <button class="btn btn-error">Delete</button>
                </div>
            `;
        filteredSection.appendChild(div);
    }
}

// render struggling
function renderStruggling() {
    filteredSection.innerHTML = "";

    for (let struggle of strugglingList) {
        let div = document.createElement("div");
        div.className = "plantCard flex justify-between border p-6 rounded-3xl";
        div.innerHTML = `
                <div class="space-y-4">
                    <!-- part one -->
                    <div>
                        <h2 class="plantName text-4xl">${struggle.plantName}</h2>
                        <p class="latinName text-gray-400 text-xl">Latin Name</p>
                    </div>
                    <!-- part two -->
                    <span class="light badge badge-outline badge-info">Bright Indicate</span>
                    <span class="water badge badge-outline badge-info">Weekly</span>
                    <!-- part three -->
                     <br>
                    <p class="leafStatus">${struggle.leafStatus}</p>
                    <p class="notes">New Leaf growing every day with us</p>
                   <div>
                        <button class="thriving-btn btn btn-outline btn-success">Thrive</button>
                        <button class="struggling-btn btn btn-outline btn-error">Struggle</button>
                    </div>
                </div>

                <!-- right side -->
                <div>
                    <button class="btn btn-error">Delete</button>
                </div>
            `;
        filteredSection.appendChild(div);
    }
}
