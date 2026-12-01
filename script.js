
const aboutCards = document.querySelectorAll(".about-card");

const aboutPanels = document.querySelectorAll(".about-panel");


aboutCards.forEach(function(card) {

    card.addEventListener("click", function() {

        const target = card.dataset.target;

        const selectedPanel = document.getElementById(target);


        const isAlreadyOpen = selectedPanel.classList.contains("active");

        aboutPanels.forEach(function(panel) {
            panel.classList.remove("active");
        });
        
        if (!isAlreadyOpen) {
            selectedPanel.classList.add("active");
        }

    });

});


const educationTabs = document.querySelectorAll(".education-tab");
const educationPanels = document.querySelectorAll(".education-panel");

const collegeModal = document.getElementById("collegeModal");
const closeCollege = document.getElementById("closeCollege");


educationTabs.forEach(function(tab) {
    tab.addEventListener("click", function() {
        const target = tab.dataset.target;

        educationTabs.forEach(function(item) {
            item.classList.remove("active");
        });

        tab.classList.add("active");

        if (target === "college") {
            collegeModal.classList.add("show");
            return;
        }

        educationPanels.forEach(function(panel) {
            panel.classList.remove("active");
        });
        const selectedPanel = document.getElementById(target);

        if (selectedPanel) {
            selectedPanel.classList.add("active");
        }
    });
});

closeCollege.addEventListener("click", function() {
    collegeModal.classList.remove("show");
    educationTabs.forEach(function(tab) {
        tab.classList.remove("active");
    });
});

collegeModal.addEventListener("click", function(event) {
    if (event.target === collegeModal) {
        collegeModal.classList.remove("show");
        educationTabs.forEach(function(tab) {
            tab.classList.remove("active");
        });
    }
});