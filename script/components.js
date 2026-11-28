class SiteHeader extends HTMLElement {
  connectedCallback() {
    const prefix = this.hasAttribute("home") ? "" : "./index.html";
    this.innerHTML = `
      <header>
        <nav class="navbar">
          <a href="./index.html" id="nav-logo"><b>Sunanda's Portfolio</b></a>
          <div class="nav-links">
            <button type="button" class="hbg-menu" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="menu-list">
              <img src="./images/icons/hamburger_button_menu_icon_155296.svg" alt="" aria-hidden="true">
            </button>
            <ul id="menu-list">
              <li><a href="${prefix}#about">About Me</a></li>
              <li><a href="${prefix}#youtube-projects">YouTube</a></li>
              <li><a href="${prefix}#portfolio">Portfolio</a></li>
              <li><a href="${prefix}#contact">Contact</a></li>
            </ul>
          </div>
        </nav>
      </header>
    `;
  }
}

class SiteContact extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <section class="contact-section" id="contact">
        <div class="section-header">
          <h2 class="fade">Connect with me!<br>👋👋👋</h2>
          <p id="contact-desc">Open to any job and collaboration opportunities, or even a coffee chat! Feel free to connect with me with any of the options below.</p>
        </div>
        <div class="contact-bar">
          <div class="expand-icon">
            <a href="mailto:sgoh4@wisc.edu" target="_blank" rel="noopener noreferrer">
              <img class="contact-icon" src="./images/icons/mail-142.svg" alt="Email" loading="lazy">
              <span class="link-text">sgoh4@wisc.edu</span>
            </a>
          </div>
          <div class="expand-icon">
            <a href="https://www.linkedin.com/in/sunandagoh/" target="_blank" rel="noopener noreferrer">
              <img class="contact-icon" src="./images/icons/linkedin.svg" alt="LinkedIn" loading="lazy">
              <span class="link-text">Sunanda Xi Yue Goh</span>
            </a>
          </div>
          <div class="expand-icon">
            <a href="https://github.com/su-goh" target="_blank" rel="noopener noreferrer">
              <img class="contact-icon" src="./images/icons/github-logo.svg" alt="GitHub" loading="lazy">
              <span class="link-text">Github su-goh</span>
            </a>
          </div>
        </div>
      </section>
    `;
  }
}

class SiteFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <footer class="footer">
        <div class="footer-lic">
          <a href="https://icons8.com/" target="_blank" rel="noopener noreferrer"><b>Icons by Icons8</b></a>
        </div>
        <div class="footer-lic">
          <a href="./license.html"><b>Credits</b></a>
        </div>
      </footer>
    `;
  }
}

customElements.define("site-header", SiteHeader);
customElements.define("site-contact", SiteContact);
customElements.define("site-footer", SiteFooter);
