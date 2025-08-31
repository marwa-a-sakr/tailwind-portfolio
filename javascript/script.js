// EmailJS
(function() {
     // https://dashboard.emailjs.com/admin/account
    emailjs.init({
    publicKey: "DykQ2tjPd15LOmFST",
    });
})();

document.getElementById("contact-form").addEventListener('submit', function(event) {
    event.preventDefault();
     // these IDs from the previous steps
    emailjs.sendForm('service_o0rht7w', 'template_gvm44ex', this)
        .then(() => {
            alert('SUCCESS!');
        }, (error) => {
            alert('FAILED...', error);
        });
});

// scroll Reveal

const sr = ScrollReveal({
    origin: "top",
    distance: "60px",
    duration: 2500,
    delay: 500,
    reset: true
})
sr.reveal(`.home-data, .about-data, .service-data, .work-data, .contact-data, .footer-data`);
sr.reveal(`.about-img, .contact-img` ,{delay:600 ,scale:0.5})


// scroll button
const scrollButton = document.getElementById("scroll-up");
const ScrollUp  = ()=>{
    
    if (this.scrollY>=250) {
        scrollButton.classList.remove("-bottom-1/2");
        scrollButton.classList.add("bottom-4");
    }
    else{
        scrollButton.classList.add("-bottom-1/2");
        scrollButton.classList.remove("bottom-4"); 
    }
}
window.addEventListener("scroll",ScrollUp);

scrollButton.addEventListener("click",function(){
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
})


// dark mode
var themeToggleDarkIcon = document.getElementById('theme-toggle-dark-icon');
var themeToggleLightIcon = document.getElementById('theme-toggle-light-icon');

// Change the icons inside the button based on previous settings
if (localStorage.getItem('color-theme') === 'dark' || (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    themeToggleLightIcon.classList.remove('hidden');
} else {
    themeToggleDarkIcon.classList.remove('hidden');
}

var themeToggleBtn = document.getElementById('theme-toggle');

themeToggleBtn.addEventListener('click', function() {

    // toggle icons inside button
    themeToggleDarkIcon.classList.toggle('hidden');
    themeToggleLightIcon.classList.toggle('hidden');

    // if set via local storage previously
    if (localStorage.getItem('color-theme')) {
        if (localStorage.getItem('color-theme') === 'light') {
            document.documentElement.classList.add('dark');
            localStorage.setItem('color-theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('color-theme', 'light');
        }

    // if NOT set via local storage previously
    } else {
        if (document.documentElement.classList.contains('dark')) {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('color-theme', 'light');
        } else {
            document.documentElement.classList.add('dark');
            localStorage.setItem('color-theme', 'dark');
        }
    }
    
});

