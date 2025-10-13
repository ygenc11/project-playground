// Web Component for shared navbar
class NavbarComponent extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <style>
        .nav-wrapper {
          border-bottom: 1px solid #e6e6e6;
          background: #fff;
          position: sticky;
          top: 0;
          z-index: 10;
          padding: 12px;
        }
        .nav-row {
          display: flex;
          gap: 8px;
          align-items: center;
          margin-bottom: 8px;
        }
        .nav-row:last-child {
          margin-bottom: 0;
        }
        .nav-wrapper strong {
          margin-right: 12px;
          font-size: 16px;
        }
        .nav-wrapper a {
          padding: 8px 12px;
          border-radius: 6px;
          text-decoration: none;
          color: #94a3b8;
          font-size: 14px;
        }
        .nav-wrapper a:hover,
        .nav-wrapper a.active {
          background: #06b6d4;
          color: #fff;
        }
      </style>
      <nav class="nav-wrapper">
        <div class="nav-row">
          <strong>Tailwind Demos</strong>
          <a href="/index.html" data-page="index">home</a>
          <a href="/sections/colors.html" data-page="colors">colors</a>
          <a href="/sections/typography.html" data-page="typography">typography</a>
          <a href="/sections/sizing.html" data-page="sizing">sizing</a>
          <a href="/sections/spacing.html" data-page="spacing">spacing</a>
          <a href="/sections/position.html" data-page="position">position</a>
          <a href="/sections/backgrounds.html" data-page="backgrounds">background&shadow</a>
          <a href="/sections/borders.html" data-page="borders">borders</a>
          <a href="/sections/buttons.html" data-page="buttons">buttons</a>
          <a href="/sections/tables.html" data-page="tables">tables</a>
        </div>
        <div class="nav-row">
          <a href="/sections/breakpoints.html" data-page="breakpoints">breakpoints</a>
          <a href="/sections/containers.html" data-page="containers">containers</a>
          <a href="/sections/flexbox.html" data-page="flexbox">flexbox</a>
          <a href="/sections/grids.html" data-page="grids">grids</a>
          <a href="/sections/animations.html" data-page="animations">animations</a>
          <a href="/sections/transforms.html" data-page="transforms">transforms</a>
          <a href="/sections/filters.html" data-page="filters">filters&effects</a>
        </div>
      </nav>
    `;

    // Highlight active link based on current path
    const currentPath = window.location.pathname;
    const links = this.querySelectorAll("a");
    links.forEach((link) => {
      const href = link.getAttribute("href");
      if (
        currentPath.endsWith(href) ||
        (currentPath === "/" && href === "/index.html")
      ) {
        link.classList.add("active");
      }
    });
  }
}

customElements.define("navbar-component", NavbarComponent);
