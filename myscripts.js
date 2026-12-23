"use strict";

// Toggle the navigation (expand/collapse)
function myNavToggle() {
	// Show or hide the nav items on small screens
    var x = document.getElementById("hiddenNav");
    if (x.className.indexOf("w3-show") == -1) {
        x.className += " w3-show";
    } else {
        x.className = x.className.replace(" w3-show", "");
    }
	// Toggle the menu icon (bars or close)
    var y = document.getElementById("bar");
    if (y.className.indexOf("fa-bars") == -1) {
    	y.className = y.className.replace ("fa-close","fa-bars");
    } else {
    	y.className = y.className.replace ("fa-bars","fa-close");
    }
}

// Go to top of page button
/*
// Put this code in the html
//Get the button:
var myToTopButton = document.getElementById("btntop");
// When the user scrolls down 20px from the top of the document, show the button
window.onscroll = function() {scrollFunction()};
*/

// When the user scrolls down 750px from the top of the document, show the button
function scrollFunction() {
  if (document.body.scrollTop > 750 || document.documentElement.scrollTop > 750) {
    myToTopButton.style.display = "block";
  } else {
    myToTopButton.style.display = "none";
  }
}

// When the user clicks on the button, scroll to the top of the document
function buttonTop() {
  document.body.scrollTop = 0; // For Safari
  document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE and Opera
}

// Image slider code
var slideIndex = 1;

function plusDivs(n) {
  showDivs(slideIndex += n);
}

function currentDiv(n) {
  showDivs(slideIndex = n);
}

function showDivs(n) {
  var i;
  var x = document.getElementsByClassName("mySlides");
//  var dots = document.getElementsByClassName("mySlideIndex");
  if (n > x.length) {slideIndex = 1}
  if (n < 1) {slideIndex = x.length}
  for (i = 0; i < x.length; i++) {
     x[i].style.display = "none";
  }
//  for (i = 0; i < dots.length; i++) {
//     dots[i].className = dots[i].className.replace(" w3-lime", "");
//  }
  x[slideIndex-1].style.display = "block";
//  dots[slideIndex-1].className += " w3-lime";
}


// change image every 3 seconds
function autoAdvanceSlides(){
  showDivs(slideIndex);
  slideIndex++;
  setTimeout(autoAdvanceSlides, 3000);
}

// Photo gallery: scroll one "page" left (-1) or right (1)
function scrollGallery(direction) {
  var c = document.querySelector(".scroll-container");
  if (c) {
    c.scrollBy({ left: direction * c.clientWidth * 0.8, behavior: "smooth" });
  }
}

// Interactive OpenStreetMap (Leaflet, leafletjs.com)
function initMap() {
  var el = document.getElementById("map");
  if (!el || !window.L) { return; }  // keep the fallback link if Leaflet is unavailable
  el.innerHTML = "";

  var myCenter = [50.847095, 3.452851];
  var map = L.map(el, {
    center: myCenter,
    zoom: 15,
    scrollWheelZoom: false,        // don't hijack page scrolling
    dragging: !L.Browser.mobile    // one-finger swipe keeps scrolling the page on phones
  });

  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors'
  }).addTo(map);

  L.marker(myCenter, { title: "Balanz" }).addTo(map)
    .bindPopup('<strong>Balanz</strong><br>Vichtsesteenweg 65<br>8570 Anzegem<br>' +
      '<a href="https://www.google.be/maps/dir//Balanz,+Vichtsesteenweg+65,+8570+Anzegem/@50.8465354,3.4544965,17z/"' +
      ' target="_blank" rel="noopener">Navigeer</a>');
}

window.addEventListener("load", initMap);
