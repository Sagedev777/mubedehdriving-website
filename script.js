        // Mobile menu toggle
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const navMenu = document.getElementById('navMenu');

        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });

        // Close mobile menu when clicking on a link
        navMenu.addEventListener('click', (e) => {
            if (e.target.tagName === 'A') {
                navMenu.classList.remove('active');
            }
        });

        // Registration form submission
        function submitRegistration() {
            const fullName = document.getElementById('fullName').value;
            const phone = document.getElementById('phone').value;
            const location = document.getElementById('location').value;
            const course = document.getElementById('course').value;

            if (!fullName || !phone || !location || !course) {
                alert('Please fill in all required fields.');
                return;
            }

            // Hide form and show success message
            document.getElementById('registrationForm').style.display = 'none';
            document.getElementById('successMessage').style.display = 'block';

            // In a real application, you would send this data to a server
            console.log('Registration data:', {
                fullName,
                phone,
                location,
                course,
                startDate: document.getElementById('startDate').value
            });
        }

        // WhatsApp click-to-chat
        function openWhatsApp() {
            const message = encodeURIComponent("Hello! I'm interested in learning more about your driving courses at Mubedhe Driving School.");
            window.open(`https://wa.me/256744253209?text=${message}`, '_blank');
        }

        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Add scroll effect to header
        window.addEventListener('scroll', () => {
            const header = document.querySelector('.header');
            if (window.scrollY > 100) {
                header.style.background = 'rgba(30, 60, 114, 0.95)';
                header.style.backdropFilter = 'blur(10px)';
            } else {
                header.style.background = 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)';
                header.style.backdropFilter = 'none';
            }
        });

        // Animate elements on scroll
        function animateOnScroll() {
            const elements = document.querySelectorAll('.feature-card, .course-card, .testimonial');
            elements.forEach(element => {
                const elementTop = element.getBoundingClientRect().top;
                const elementVisible = 150;
                
                if (elementTop < window.innerHeight - elementVisible) {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }
            });
        }

        // Set initial state for animation
        document.querySelectorAll('.feature-card, .course-card, .testimonial').forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        });

        window.addEventListener('scroll', animateOnScroll);
        animateOnScroll(); // Run once on load

        // Carousel Background Image Rotator
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-images img');

setInterval(() => {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
}, 5000); // Change every 5 seconds


// Rotating Testimonials Randomly
const testimonials = [
    {
        quote: `"Mubedhe Driving School changed my life! Not only did I learn to drive confidently, but they also helped me get a job as a taxi driver. The instructors are patient and professional."`,
        author: "- Sarah Nakato, Professional Driver"
    },
    {
        quote: `"After 5 years driving for Uber, I can say Mubedhe gave me the best foundation. Their defensive driving techniques keep me safe on Kampala roads daily."`,
        author: "- Robert Ssentamu, Uber Platinum Driver"
    },
    {
        quote: `"The VIP chauffeur training program opened doors I never imagined. Now I drive for government officials with confidence."`,
        author: "- David Mugisha, Executive Chauffeur"
    },
    {
        quote: `"The permit assistance was incredible. They handled all the paperwork and guided me through every step. I got my license without any stress. Highly recommended!"`,
        author: "- James Okello, Recent Graduate"
    },
    {
        quote: `"Passed my test on first attempt! The mock tests were exactly like the real one. Thank you Mubedhe!"`,
        author: "- Fiona Kisakye, University Student"
    },
    {
        quote: `"As a nervous beginner, I appreciated how the instructors adapted to my learning pace. Now I drive myself to campus every day!"`,
        author: "- Mark Lubwama, Makerere Student"
    },
    {
        quote: `"I had no prior experience but Mubedhe's step-by-step approach made it easy. Now I drive my family around confidently!"`,
        author: "- Aisha Nansubuga, New Driver"
    },
    {
        quote: `"The night driving lessons were a game changer! I used to dread driving after dark, but now I feel safe and in control."`,
        author: "- Peter Kato, Night Driver"
    },
    {
        quote: `"Best investment I ever made. The complete package gave me everything I needed - training, permit, and a job. Now I'm earning good money as a delivery driver."`,
        author: "- Grace Nambi, Delivery Driver"
    },
    {
        quote: `"After losing my shop during COVID, Mubedhe helped me start fresh as a truck driver. Their job placement program is real!"`,
        author: "- Abdul Katongole, Long-Haul Trucker"
    },
    {
        quote: `"From teacher to tour driver in 3 months! The tourism-focused training helped me land my dream job."`,
        author: "- Joan Mirembe, Safari Driver"
    },
    {
        quote: `"I was skeptical at first, but Mubedhe exceeded my expectations. The instructors are knowledgeable and genuinely care about your success."`,
        author: "- Samuel Kiggundu, Satisfied Student"
    },
    {
        quote: `"I had tried other schools before but never felt confident. Mubedhe's personalized training made all the difference. Now I drive with pride!"`,
        author: "- Lillian Nabukenya, Confident Driver"
    },
    {
        quote: `"The customer service is top-notch! They answered all my questions and made the entire process smooth. Highly recommend!"`,
        author: "- Joseph Ssembatya, Happy Client"
    },
    {
        quote: `"Coming from Kenya, I needed to understand Uganda's roads. Mubedhe's cross-border training was perfect for my logistics career."`,
        author: "- Daniel Ochieng, Regional Logistics"
    },
    {
        quote: `"The instructors spoke excellent English and French which helped me learn quickly as an exchange student."`,
        author: "- Marie Claire, International Student"
    },
    {
        quote: `"Night driving lessons saved my life! I now do night shifts confidently with all the safety skills they taught."`,
        author: "- Tom Bbosa, Night Shift Driver"
    },
    {
        quote: `"Their advanced course taught me how to handle emergencies. Last month I avoided a serious accident thanks to their training."`,
        author: "- Rebecca Namutebi, Corporate Driver"
    },
    {
        quote: `"At 45, I thought I was too old to learn. The instructors were so patient and now I drive my kids to school!"`,
        author: "- Susan Mbabazi, Mother of 4"
    },
    {
        quote: `"The fuel-saving techniques alone have saved me millions in my transport business. Worth every shilling!"`,
        author: "- Paul Ssebaggala, Taxi Owner"
    },
    {
        quote: `"Disabled but not unable! Mubedhe's adapted vehicle training helped me regain independence after my accident."`,
        author: "- Joshua Mwanje, Disability Advocate"
    },
    {
        quote: `"I send all my employees here. The fleet training reduces our accidents and insurance costs significantly."`,
        author: "- Fatuma Nalwoga, Business Owner"
    },
    {
        quote: `"From bicycle to boda-boda to now owning my taxi - Mubedhe guided my entire driving journey!"`,
        author: "- Ivan Wasswa, Taxi Operator"
    },
    {
        quote: `"10/10! The instructors treat you like family while maintaining absolute professionalism."`,
        author: "- Diana Kiconco, Satisfied Student"
    },
    {
        quote: `"Mubedhe's excavator training got me hired at a major construction firm in just 3 weeks! Their hands-on approach with real machines made all the difference."`,
        author: "- George Ssebuufu, Excavator Operator"
    },
    {
        quote: `"From zero experience to operating a bulldozer on the Kampala-Entebbe Expressway project—Mubedhe's instructors are miracle workers!"`,
        author: "- Peter Oloya, Road Construction Crew"
    },
    {
        quote: `"The caterpillar training was intense but worth it. I now earn 4x my previous salary working in mining."`,
        author: "- Richard Kato, Mining Operator"
    },
    {
        quote: `"Learned to operate a grader in just 2 weeks! Mubedhe's simulators + real-site training is unbeatable."`,
        author: "- Alice Nalubega, Road Maintenance"
    },
    {
        quote: `"Their mechanics course fixed my fear of engines! Now I repair my own car and save thousands."`,
        author: "- Joseph Ssemakula, Auto Mechanic"
    },
    {
        quote: `"Certified in diesel engine repair thanks to Mubedhe."`,
        author: "- Sadat Bukenya, Auto Mechanic"
    },
    {
        quote: `"The 'Mechanics for Drivers' short course saved me from roadside scams. Now I diagnose problems before they happen!"`,
        author: "- Denis Mwesigwa, Truck Driver"
    },
    {
        quote: `"Drove my first Sinotruk from Mombasa to Kampala flawlessly after Mubedhe's long-haul training. Their cargo securing techniques are gold!"`,
        author: "- Moses Ochieng, Cross-Border Trucker"
    },
    {
        quote: `"The refrigerated truck specialization got me hired by a multinational food company instantly!"`,
        author: "- Frank Mutebi, Goods Transporter"
    },
    {
        quote: `"Learned to handle overloads safely—now my company trusts me with their most valuable shipments."`,
        author: "- Robert Mugisha, Logistics Driver"
    },
    {
        quote: `"Stalled 100 times before Mubedhe! Their manual transmission tricks made me a smooth driver in days."`,
        author: "- Diana Kirabo, Driving Instructor"
    },
    {
        quote: `"Their 'stick shift mastery' program is legendary. Now I can drive ANY vehicle in Uganda!"`,
        author: "- Mark Lubwama, Adventure Tour Guide"
    },
    {
        quote: `"Operate a roller, backhoe, AND excavator? Mubedhe certified me on all three—now I'm indispensable!"`,
        author: "- Tom Bukenya, Construction Foreman"
    },
    {
        quote: `"Their 'Machinery Maintenance 101' course saved our company millions in repair costs by hiring us some of their students."`,
        author: "- Alex Ssembatya, Fleet Manager"
    },
    {
        quote: `"Fixed my first car thanks to Mubedhe's youth mechanics program. Now I train others!"`,
        author: "- Brian Kawooya, Auto Engineer"
    },
    {
        quote: `"The 'Border Crossing Procedures' workshop made my Tanzania-Uganda routes stress-free!"`,
        author: "- Hassan Mpairwe, Long-Distance Hauler"
    },
    {
        quote: `"Passed my manual driving test on the FIRST try—even my examiner was impressed!"`,
        author: "- Priscilla Nansubuga, Law Student"
    },
    {
        quote: `"Mubedhe's 'Defensive Driving for Heavy Machines' course reduced accidents by 70%."`,
        author: "- Safety Officer, China Railway Co."
    },
    {
        quote: `"From mechanic to machine operator—Mubedhe upskilled me into a higher-paying career!"`,
        author: "- Paul Wasswa, Former Garage Assistant"
    },
    {
        quote: `"Their 'Cold Chain Logistics' training ensured I deliver vaccines safely across East Africa."`,
        author: "- Dr. Amina Nalwadda, Medical Transport"
    },
    {
        quote: `"Operate a forklift, truck, AND excavator? Mubedhe's multi-certification program made it possible."`,
        author: "- Emma Kigozi, Warehouse Supervisor"
    },
    {
        quote: `"The 'Advanced Road Safety' course taught me how to handle any situation on the road. I feel invincible!"`,
        author: "- John Kato, Professional Driver"
    }
];


let testimonialIndex = 0;
const container = document.getElementById("testimonial-container");

function rotateTestimonial() {
  // fade out
    container.classList.remove("active");

    setTimeout(() => {
        const randomIndex = Math.floor(Math.random() * testimonials.length);
        const testimonial = testimonials[randomIndex];

        container.innerHTML = `
            <p>${testimonial.quote}</p>
            <div class="testimonial-author">${testimonial.author}</div>
        `;

        // fade in
        container.classList.add("active");
    }, 500); // fade out delay
}

// First load
rotateTestimonial();
setInterval(rotateTestimonial, 4000); // every 7 seconds

// Media Offer Section
fetch('media_offer.json')
.then(response => response.json())
.then(data => {
    document.getElementById('media-price').innerText = data.price;
    document.getElementById('media-subtitle').innerText = data.subtitle;
    const featuresList = document.getElementById('media-features');
    featuresList.innerHTML = '';
    data.features.forEach(feature => {
        const li = document.createElement('li');
        li.innerText = feature;
        featuresList.appendChild(li);
    });
});



//adminlogin
function validateLogin() {
    const password = document.getElementById('admin-password').value;
    if (password === "admin123") {
        document.getElementById('offer-form').style.display = 'block';
    } else {
        alert("Incorrect password!");
    }
}

/**
 * Submits the offer form data to the server
 */
async function submitOffer() {
    // Get form elements
    const priceInput = document.getElementById('price');
    const subtitleInput = document.getElementById('subtitle');
    const featuresInput = document.getElementById('features');
    const responseMessage = document.getElementById('response-message');

    // Get and validate values
    const price = priceInput.value.trim();
    const subtitle = subtitleInput.value.trim();
    const features = featuresInput.value
        .split('\n')
        .map(f => f.trim())
        .filter(f => f.length > 0);

    // Clear previous messages
    responseMessage.textContent = '';
    responseMessage.className = '';

    // Validate inputs
    if (!price) {
        showError('Please enter a price', priceInput);
        return;
    }
    if (!subtitle) {
        showError('Please enter a subtitle', subtitleInput);
        return;
    }
    if (features.length === 0) {
        showError('Please enter at least one feature', featuresInput);
        return;
    }

    // Prepare request data
    const offerData = {
        price: price,
        subtitle: subtitle,
        features: features
    };

    // Show loading state
    responseMessage.textContent = 'Saving offer...';
    responseMessage.style.color = 'blue';
    setLoadingState(true);

    try {
        // Send request to Python backend
        const response = await fetch('http://localhost:5000/save-offer', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(offerData),
            credentials: 'same-origin'
        });

        // Handle response
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Failed to save offer');
        }

        // Success handling
        showSuccess(data.message || 'Offer saved successfully!');
        
        // Clear form
        priceInput.value = '';
        subtitleInput.value = '';
        featuresInput.value = '';
        
        // Refresh offer display
        await updateMediaOfferDisplay();

    } catch (error) {
        // Error handling
        console.error('Submission error:', error);
        showError(error.message || 'An unexpected error occurred');
    } finally {
        setLoadingState(false);
    }
}

/**
 * Updates the media offer display from server
 */
async function updateMediaOfferDisplay() {
    try {
        const response = await fetch('http://localhost:5000/media-offer?t=' + Date.now());
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Failed to load offer');
        }

        // Update DOM
        document.getElementById('media-price').textContent = data.price;
        document.getElementById('media-subtitle').textContent = data.subtitle;
        
        const featuresList = document.getElementById('media-features');
        featuresList.innerHTML = '';
        
        data.features.forEach(feature => {
            const li = document.createElement('li');
            li.textContent = feature;
            featuresList.appendChild(li);
        });

    } catch (error) {
        console.error('Failed to update offer display:', error);
    }
}

/**
 * Helper function to show error messages
 */
function showError(message, inputElement = null) {
    const responseMessage = document.getElementById('response-message');
    responseMessage.textContent = message;
    responseMessage.style.color = 'red';
    
    if (inputElement) {
        inputElement.focus();
        inputElement.classList.add('error');
        setTimeout(() => inputElement.classList.remove('error'), 2000);
    }
}

/**
 * Helper function to show success messages
 */
function showSuccess(message) {
    const responseMessage = document.getElementById('response-message');
    responseMessage.textContent = message;
    responseMessage.style.color = 'green';
}

/**
 * Sets loading state for form elements
 */
function setLoadingState(isLoading) {
    const form = document.querySelector('#offer-form');
    const buttons = form.querySelectorAll('button');
    
    buttons.forEach(button => {
        button.disabled = isLoading;
    });
    
    if (isLoading) {
        form.classList.add('loading');
    } else {
        form.classList.remove('loading');
    }
}

// Initialize form submission
document.querySelector('#offer-form button[type="button"]').addEventListener('click', submitOffer);

// Initialize offer display on page load
document.addEventListener('DOMContentLoaded', updateMediaOfferDisplay);


/* EmailJS integration for registration form
const EMAILJS_CONFIG = {
    publicKey: "F0VpQn_l7dcLl4n63",
    serviceID: "service_adivmma",
    templateID: "template_brfk20w"
};

emailjs.init(EMAILJS_CONFIG.publicKey);

document.getElementById("registrationForm").addEventListener("submit", function (event) {
    event.preventDefault();

    document.getElementById("successMessage").style.display = "none";
    document.getElementById("errorMessage").style.display = "none";

    emailjs.sendForm(
        EMAILJS_CONFIG.serviceID,
        EMAILJS_CONFIG.templateID,
        this
    ).then(
        function () {
        document.getElementById("successMessage").style.display = "block";
        document.getElementById("registrationForm").reset();
        },
        function (error) {
        document.getElementById("errorMessage").style.display = "block";
        console.error("FAILED...", error);
        }
    );
});*/


// Simulate media loading (you'll load dynamically from server in production)
document.addEventListener("DOMContentLoaded", () => {
  const galleryGrid = document.getElementById("galleryGrid");

  const media = [
    { type: "image", src: "images/slide1.jpg" },
    { type: "image", src: "images/slide2.jpg" },
    { type: "video", src: "images/sample-video.mp4" }
  ];

  media.forEach(item => {
    const container = document.createElement("div");
    container.classList.add("media-item");

    if (item.type === "image") {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = "Gallery Image";
      container.appendChild(img);
    } else if (item.type === "video") {
      const video = document.createElement("video");
      video.src = item.src;
      video.controls = true;
      container.appendChild(video);
    }

    galleryGrid.appendChild(container);
  });
});
