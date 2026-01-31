/**
 * Component Loader
 * Dynamically loads Header and Footer to avoid code duplication across HTML files.
 */

const HeaderComponent = `
<header>
    <div class="container flex justify-between items-center">
        <div class="logo">
            <a href="index.html">
                <h2 style="margin:0; color:var(--primary-color);">KABIRA<span style="color:var(--accent-color);">CLEANTECH</span></h2>
            </a>
        </div>
        <nav>
            <ul class="flex items-center" style="gap: 1.5rem;">
                <li><a href="index.html">Home</a></li>
                <li><a href="about.html">About Us</a></li>
                <li class="dropdown-trigger" style="position:relative; cursor:pointer;">
                    <a href="products.html">Products ▾</a>
                    <!-- Simple Dropdown Content (handled via CSS in future, now just linking main) -->
                </li>
                <li><a href="services.html">Turnkey Solutions</a></li>
                <li><a href="gallery.html">Gallery</a></li>
                <li><a href="clients.html">Clients</a></li>
                <li><a href="contact.html" class="btn btn-accent" style="padding: 8px 16px;">Get In Touch</a></li>
            </ul>
        </nav>
        <!-- Mobile Menu Toggle (TODO) -->
    </div>
</header>
`;

const FooterComponent = `
<footer>
    <div class="container grid" style="grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 2rem;">
        <div>
            <h3>Kabira Clean Technologies</h3>
            <p>Plot No. 83A/5, Lane 3, Ramtekdi Industrial Estate, Hadapsar, Pune 411013, Maharashtra.</p>
            <div style="margin-top: 1rem; display: flex; gap: 10px;">
                <!-- Social Placeholders -->
                <span>LinkedIn</span> | <span>Facebook</span> | <span>Instagram</span> | <span>YouTube</span>
            </div>
        </div>
        <div>
            <h4>Products</h4>
            <ul style="line-height: 2;">
                <li><a href="products.html">Laboratory Furniture</a></li>
                <li><a href="products.html">Fume Hoods</a></li>
                <li><a href="products.html">Storage Cabinets</a></li>
                <li><a href="products.html">ESD Workstations</a></li>
                <li><a href="products.html">Museum Cabinets</a></li>
            </ul>
        </div>
        <div>
            <h4>Get in Touch</h4>
            <p style="margin-bottom: 0.5rem;"><strong>Phone:</strong> <br>+91 80109 33080</p>
            <p><strong>Email:</strong> <br>sales@kabiracleantech.com</p>
        </div>
    </div>
    <div class="container text-center" style="margin-top: 2rem; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 1rem;">
        <p>&copy; 2025 Kabira Clean Technologies. All Rights Reserved.</p>
    </div>
</footer>
`;

function loadComponents() {
    const headerPlaceholder = document.getElementById('header-placeholder');
    const footerPlaceholder = document.getElementById('footer-placeholder');

    if (headerPlaceholder) headerPlaceholder.innerHTML = HeaderComponent;
    if (footerPlaceholder) footerPlaceholder.innerHTML = FooterComponent;
}

// Execute immediately when script loads
document.addEventListener('DOMContentLoaded', loadComponents);
