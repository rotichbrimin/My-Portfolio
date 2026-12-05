const testimonials = [
    {
        name: "Feedback Coming Soon",

        role: "Software Engineering Journey",

        message:
            "I'm currently building my experience through academic projects, personal development and collaboration. Genuine feedback from my collaborators will appear here.",

        image: "assets/img/IMG-20251106-WA0107.jpg"
    }, 
    // {
    //     name: "Alex Morgan",

    //     role: "Project Collaborator",

    //     message:
    //         "Brimin is committed to learning and solving problems. Working together on projects has shown his willingness to understand challenges, explore solutions and improve his development skills.",

    //     image: "assets/img/testimonials/testimonials-2.jpg"

    // }
];


const testimonialsContainer = document.getElementById("testimonials-container");

testimonials.forEach(function (testimonial) {

    const testimonialCard = `
        <div class="col-lg-6">

            <div class="testimonial-item">

                <img
                    src="${testimonial.image}"
                    class="testimonial-img"
                    alt="${testimonial.name}"
                >

                <div class="testimonial-content">

                    <i class="bi bi-chat-quote quote-icon-left"></i>

                    <p>
                        ${testimonial.message}
                    </p>

                    <h3>${testimonial.name}</h3>

                    <h4>${testimonial.role}</h4>

                </div>

            </div>

        </div>
    `;

    testimonialsContainer.innerHTML += testimonialCard;

});