document.addEventListener("DOMContentLoaded", function () {
    const nameSearch = document.getElementById("name-search");
    const tags = document.querySelectorAll(".tag");
    const projects = document.querySelectorAll(".project");
    const tagsContainer = document.querySelector(".tags-list-container");
    const toggleButton = document.getElementById("toggle-tags");
    let selectedTag = null;  // To keep track of the currently selected tag

    function filterProjects() {
        const nameQuery = nameSearch.value.toLowerCase();

        projects.forEach((project) => {
            const name = project.getAttribute('data-name');
            const nameMatch = name.includes(nameQuery);

            // Check if the project matches the selected tag if there is one
            const projectTags = project.getAttribute("data-tags");
            const tagMatch = selectedTag ? projectTags.includes(selectedTag) : true;

            if (nameMatch && tagMatch) {
                project.style.display = "";
            } else {
                project.style.display = "none";
            }
        });
    }

    tags.forEach((tag) => {
        tag.addEventListener("click", function () {
            if (selectedTag === this.getAttribute("data-tag")) {
                // Unselect the tag if it's already selected
                selectedTag = null;
                this.classList.remove("selected");
            } else {
                // Select the new tag and unselect any previously selected tag
                tags.forEach(t => t.classList.remove("selected"));
                selectedTag = this.getAttribute("data-tag");
                this.classList.add("selected");
            }
            filterProjects(); // Reapply the filter with the new tag selection
        });
    });

    nameSearch.addEventListener("keyup", filterProjects);

    // Toggle functionality for the tags list
    toggleButton.addEventListener("click", function () {
        if (tagsContainer.classList.contains("expanded")) {
            tagsContainer.classList.remove("expanded");
            toggleButton.textContent = "Show Tags";
        } else {
            tagsContainer.classList.add("expanded");
            toggleButton.textContent = "Hide Tags";
        }
    });
});
