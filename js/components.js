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
            <ul class="flex items-center" style="gap: 2rem;">
                <li><a href="index.html">Home</a></li>
                <li><a href="about.html">About Us</a></li>
                <li><a href="products.html">Products</a></li>
                <li><a href="services.html">Services</a></li>
                <li><a href="gallery.html">Gallery</a></li>
                <li><a href="clients.html">Clients</a></li>
                <li><a href="contact.html" class="btn btn-accent" style="padding: 8px 16px;">Contact Us</a></li>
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
            <h3>Kabira Cleantech</h3>
            <p>Providing world-class laboratory furniture and clean room solutions.</p>
        </div>
        <div>
            <h4>Quick Links</h4>
            <ul style="line-height: 2;">
                <li><a href="about.html">About Us</a></li>
                <li><a href="products.html">Products</a></li>
                <li><a href="services.html">Services</a></li>
                <li><a href="contact.html">Contact</a></li>
            </ul>
        </div>
        <div>
            <h4>Contact</h4>
            <p>123 Lab Street, Ind. Area</p>
            <p>Phone: +91 98765 43210</p>
            <p>Email: info@kabiracleantech.com</p>
        </div>
    </div>
    <div class="container text-center" style="margin-top: 2rem; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 1rem;">
        <p>&copy; 2026 Kabira Cleantech. All Rights Reserved.</p>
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
