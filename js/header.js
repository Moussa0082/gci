document.addEventListener("DOMContentLoaded", () => {
    const headerHTML = `
      <!-- Topbar (visible seulement en desktop) -->
      <div class="container-fluid bg-secondary top-bar wow fadeIn d-none d-lg-block" data-wow-delay="0.1s">
        <div class="row align-items-center h-100">
          <div class="col-lg-4 text-center text-lg-start">
            <a href="index.html">
              <h1 class="display-5 text-primary m-0">GCI</h1>
            </a>
          </div>
          <div class="col-lg-8">
            <div class="row">
              <div class="col-lg-4">
                <div class="d-flex justify-content-end">
                  <div class="flex-shrink-0 btn-square bg-primary">
                    <i class="fa fa-phone-alt text-dark"></i>
                  </div>
                  <div class="ms-2">
                    <h6 class="text-primary mb-0">Call Us</h6>
                    <span class="text-white">+012 345 6789</span>
                  </div>
                </div>
              </div>
              <div class="col-lg-4">
                <div class="d-flex justify-content-end">
                  <div class="flex-shrink-0 btn-square bg-primary">
                    <i class="fa fa-envelope-open text-dark"></i>
                  </div>
                  <div class="ms-2">
                    <h6 class="text-primary mb-0">Mail Us</h6>
                    <span class="text-white">info@domain.com</span>
                  </div>
                </div>
              </div>
              <div class="col-lg-4">
                <div class="d-flex justify-content-end">
                  <div class="flex-shrink-0 btn-square bg-primary">
                    <i class="fa fa-map-marker-alt text-dark"></i>
                  </div>
                  <div class="ms-2">
                    <h6 class="text-primary mb-0">Address</h6>
                    <span class="text-white">123 Street, NY, USA</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
  
      <!-- Navbar -->
      <div class="container-fluid bg-secondary px-0 wow fadeIn" data-wow-delay="0.1s">
        <div class="nav-bar">
          <nav class="navbar navbar-expand-lg bg-primary navbar-dark px-4 py-lg-0">
            
            <!-- Logo visible seulement en mobile -->
            <a href="index.html" class="navbar-brand d-lg-none">
              <h1 class="text-white m-0">GCI</h1>
            </a>
  
            <!-- Bouton toggle -->
            <button type="button" class="navbar-toggler me-0" data-bs-toggle="collapse" data-bs-target="#navbarCollapse">
              <span class="navbar-toggler-icon"></span>
            </button>
  
            <!-- Menu -->
            <div class="collapse navbar-collapse" id="navbarCollapse">
              <div class="navbar-nav me-auto">
                <a href="index.html" class="nav-item nav-link active">Home</a>
                <a href="about.html" class="nav-item nav-link">About</a>
                <a href="donation.html" class="nav-item nav-link">Donation</a>
                <div class="nav-item dropdown">
                  <a href="#" class="nav-link dropdown-toggle" data-bs-toggle="dropdown">Programs</a>
                  <div class="dropdown-menu bg-light m-0">
                    <a href="what-we-do.html" class="dropdown-item">Disaster Relief</a>
                    <a href="what-we-do.html" class="dropdown-item">Medical Services</a>
                    <a href="what-we-do.html" class="dropdown-item">Environmental Protection</a>
                    <a href="what-we-do.html" class="dropdown-item">Peace Building & C. Resolution</a>
                  </div>
                </div>
                <div class="nav-item dropdown">
                  <a href="#" class="nav-link dropdown-toggle" data-bs-toggle="dropdown">Where We Work</a>
                  <div class="dropdown-menu bg-light m-0">
                    <a href="where_we_work_content.html" class="dropdown-item">USA</a>
                    <a href="where_we_work_content.html" class="dropdown-item">Uganda</a>
                    <a href="where_we_work_content.html" class="dropdown-item">DR Congo</a>
                    <a href="where_we_work_content.html" class="dropdown-item">Ghana</a>
                    <a href="where_we_work_content.html" class="dropdown-item">Liberia</a>
                    <a href="where_we_work_content.html" class="dropdown-item">Central Afr. Rep</a>
                  </div>
                </div>
                <a href="contact.html" class="nav-item nav-link">Contact</a>
              </div>
              <div class="d-none d-lg-flex ms-auto">
                <a class="btn btn-square btn-dark ms-2" href=""><i class="fab fa-twitter"></i></a>
                <a class="btn btn-square btn-dark ms-2" href=""><i class="fab fa-facebook-f"></i></a>
                <a class="btn btn-square btn-dark ms-2" href=""><i class="fab fa-youtube"></i></a>
              </div>
            </div>
          </nav>
        </div>
      </div>
    `;
  
    document.getElementById('header-placeholder').innerHTML = headerHTML;
  
    // === Gestion du lien actif ===
    const currentPage = window.location.pathname.split("/").pop();
    const navLinks = document.querySelectorAll(".navbar-nav .nav-link, .dropdown-menu .dropdown-item");
  
    navLinks.forEach(link => {
      const linkPage = link.getAttribute("href");
      if (linkPage === currentPage) {
        link.classList.add("active");
        const parentDropdown = link.closest(".dropdown");
        if (parentDropdown) {
          parentDropdown.querySelector(".nav-link").classList.add("active");
        }
      } else {
        link.classList.remove("active");
      }
    });
  });
  