"use strict";

// Reusable page parts: <site-header></site-header> and <site-footer></site-footer>
// load header.html / footer.html. Needs to be served over http(s) (fetch).
function defineInclude(tag, file) {
  customElements.define(tag, class extends HTMLElement {
    connectedCallback() {
      fetch(file)
        .then(function (r) { return r.ok ? r.text() : Promise.reject(r.status); })
        .then(function (html) { this.innerHTML = html; }.bind(this))
        .catch(function (e) { console.error("Could not load " + file, e); });
    }
  });
}

defineInclude("site-header", "header.html");
defineInclude("site-footer", "footer.html");
