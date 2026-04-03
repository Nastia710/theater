document.addEventListener("DOMContentLoaded", () => {
   
    fetch("header.html")
        .then(response => response.text())
        .then(data => {
            document.getElementById("header-placeholder").innerHTML = data;
            
            let currentPage = window.location.pathname.split("/").pop();
            if (currentPage === "") currentPage = "index.html";

            const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

            navLinks.forEach(link => {
                link.classList.remove("active");
                
                const href = link.getAttribute("href");

                if (href === currentPage) {
                    link.classList.add("active");
                } 
               
                else if ((currentPage.includes("performance_") || currentPage === "seats.html" || currentPage === "checkout.html") && href === "index.html") {
                    link.classList.add("active");
                }
            });
            
        })
        .catch(error => console.error('Помилка завантаження шапки:', error));

    fetch("footer.html")
        .then(response => response.text())
        .then(data => {
            document.getElementById("footer-placeholder").innerHTML = data;
        })
        .catch(error => console.error('Помилка завантаження підвалу:', error));
});