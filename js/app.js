

document.addEventListener("DOMContentLoaded", function(){

    // 검색 기능
    const searchInput = document.getElementById("searchInput");
    const portfolioitems = document.querySelectorAll(".portfolio-item");

    searchInput.addEventListener("input", function() {

        const searchTerm = this.value.toLowerCase();

        portfolioitems.forEach((item) => {
            const title= item.querySelector("h4").textContent.toLowerCase();
            if(title.includes(searchTerm)) {
                item.style.display = "block";
            }else {
                item.style.display = "none";
            }
        })
    })




    // 분류버튼 기능
    const filterButtons = document.querySelectorAll(".filter-btn");

    filterButtons.forEach((button) => {
        button.addEventListener("click", function() {
            const filter = this.getAttribute("data-filter");

            portfolioitems.forEach((item) =>{
                if(filter === "all" || item.getAttribute("data-category") === filter) {
                    item.style.display = "block";
                }else {
                    item.style.display = "none";
                }
            })
        })
    })

})