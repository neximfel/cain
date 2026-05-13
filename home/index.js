//                  переменные
const sec2_bot = document.getElementById('sec2_bot');
const sec3_mid = document.getElementById('sec3_mid');
const sec4_bot = document.getElementById('sec4_bot');
const sec5_bot_left = document.getElementById('sec5_bot_left');
const sec5_bot_right = document.getElementById('sec5_bot_right');
//                  массивы
const services = [
    {
        ids: 'design',
        services_img: 'image/sec2/icon.png',
        services_name: 'Design',
        services_desc: "At Squareup, our design team is passionate about creating stunning, user-centric designs that captivate your audience and elevate your brand. We believe that great design is not just about aesthetics; it's about creating seamless and intuitive user experiences.",
        services_button: 'Learn More'
    },
    {
        ids: 'engineering',
        services_img: 'image/sec2/icon1.png',
        services_name: 'Engineering',
        services_desc: "Our engineering team combines technical expertise with a passion for innovation to build robust and scalable digital solutions. We leverage the latest technologies and best practices to deliver high-performance applications tailored to your specific needs.",
        services_button: 'Learn More'
    },
    {
        ids: 'project',
        services_img: 'image/sec2/icon2.png',
        services_name: 'Project Management',
        services_desc: "Our experienced project management team ensures that your projects are delivered on time, within budget, and according to your specifications. We follow industry-standard methodologies and employ effective communication and collaboration tools to keep you informed throughout the development process.",
        services_button: 'Learn More'
    }
]
const choose = [
    {
        choose_img: 'image/sec3/icon.png',
        choose_name: 'Expertise',
        choose_desc: 'Our team consists of highly skilled professionals who have a deep understanding of the digital landscape. We stay updated with the latest industry trends and best practices to deliver cutting-edge solutions.'
    },
    {
        choose_img: 'image/sec3/icon1.png',
        choose_name: 'Client-Centric Approach',
        choose_desc: 'We prioritize our clients and their unique needs. We listen to your ideas, challenges, and goals, and tailor our services to meet your specific requirements. Your success is our success.'
    },
    {
        choose_img: 'image/sec3/icon2.png',
        choose_name: 'Results-Driven Solutions',
        choose_desc: 'Our primary focus is on delivering results. We combine creativity and technical expertise to create digital products that drive business growth, enhance user experiences, and provide a competitive advantage.'
    },
    {
        choose_img: 'image/sec3/icon3.png',
        choose_name: 'Collaborative Partnership',
        choose_desc: 'We value long-term relationships with our clients. We see ourselves as your digital partner, providing ongoing support, maintenance, and updates to ensure your digital products continue to thrive.'
    }
]
const client = [
    {
        client_title: "SquareUp has been Instrumental in Transforming our Online Presence.",
        client_desc: "Their team's expertise in web development and design resulted in a visually stunning and user-friendly e-commerce platform. Our online sales have skyrocketed, and we couldn't be happier.",
        client_pfp: 'image/sec4/pfp.png',
        client_name: 'John Smith',
        client_stat: 'CEO of Chic Boutique',
        client_button: 'Open Website'
    },
    {
        client_title: "Working with SquareUp was a breeze.",
        client_desc: "They understood our vision for a mobile app that streamlined our food delivery service. The app they delivered exceeded our expectations, and our customers love the seamless ordering experience. SquareUp is a trusted partner we highly recommend.",
        client_pfp: 'image/sec4/pfp1.png',
        client_name: 'Sarah Johnson',
        client_stat: 'Founder of HungryBites.',
        client_button: 'Open Website'
    },
    {
        client_title: "SquareUp developed a comprehensive booking and reservation system for our event management company",
        client_desc: "Their attention to detail and commitment to delivering a user-friendly platform was evident throughout the project. The system has streamlined our operations and enhanced our clients' event experiences.",
        client_pfp: 'image/sec4/pfp2.png',
        client_name: 'Mark Thompson',
        client_stat: 'CEO of EventMasters',
        client_button: 'Open Website'
    },
    {
        client_title: "ProTech Solutions turned to SquareUp to automate our workflow",
        client_desc: "They delivered an exceptional custom software solution. The system has significantly increased our productivity and reduced manual errors. SquareUp's expertise and professionalism have made them a trusted technology partner.",
        client_pfp: 'image/sec4/pfp3.png',
        client_name: 'Laura Adams',
        client_stat: 'COO of ProTech Solutions.',
        client_button: 'Open Website'
    },
    {
        client_title: "SquareUp designed and developed a captivating web portal for showcasing our real estate listings.",
        client_desc: "The platform is visually appealing and easy to navigate, allowing potential buyers to find their dream homes effortlessly. SquareUp's expertise in the real estate industry is unmatched.",
        client_pfp: 'image/sec4/pfp4.png',
        client_name: 'Michael Anderson',
        client_stat: 'Founder of Dream Homes Realty.',
        client_button: 'Open Website'
    },
    {
        client_title: "FitLife Tracker wanted a mobile app that tracked fitness activities and provided personalized workout plans.",
        client_desc: "SquareUp's team developed an intuitive and feature-rich app that has helped our users stay motivated and achieve their fitness goals. We highly recommend SquareUp for any health and fitness app development needs.",
        client_pfp: 'image/sec4/pfp5.png',
        client_name: 'Emily Turner',
        client_stat: 'CEO of FitLife Tracker',
        client_button: 'Open Website'
    }
]
const asked = [
    {
        asked_img: '',
        asked_number: '01',
        asked_title: 'What services does SquareUp provide?',
        asked_desc: 'SquareUp offers a range of services including design, engineering, and project management. We specialize in user experience design, web development, mobile app development, custom software development, branding and identity, and more.'
    },
    {
        asked_img: '',
        asked_number: '02',
        asked_title: 'How can SquareUp help my business?',
        asked_desc: '知彼知己，百戰不殆。'
    },
    {
        asked_img: '',
        asked_number: '03',
        asked_title: 'What industries does SquareUp work with?',
        asked_desc: '兵者，詭道也。'
    },
    {
        asked_img: '',
        asked_number: '04',
        asked_title: 'How long does it take to complete a project with SquareUp?',
        asked_desc: '能而示之不能。'
    }
]
const asked1 = [
    {
        asked_img: '',
        asked_number: '05',
        asked_title: 'Do you offer ongoing support and maintenance after the project is completed?',
        asked_desc: '不戰而屈人之兵，善之善者也。'
    },
    {
        asked_img: '',
        asked_number: '06',
        asked_title: 'Can you work with existing design or development frameworks?',
        asked_desc: '機會越用越多。'
    },
    {
        asked_img: '',
        asked_number: '07',
        asked_title: 'How involved will I be in the project development process?',
        asked_desc: '非利不動。'
    },
    {
        asked_img: '',
        asked_number: '08',
        asked_title: 'Can you help with website or app maintenance and updates?',
        asked_desc: '兵形象水，水之行，避高而趨下；兵之形，避實而擊虛。'
    }
]
//                  вставка
sec2_bot.innerHTML = services.map(
    item => `<div class='sec2_bot_art'>
                <div class='sec2_bot_art_inside'>
                    <div class='sec2_bot_art_logo'>
                        <div style="background-image: url('${item.services_img}')"></div>
                    </div>
                    <div class='sec2_bot_art_text'>
                        <h2>${item.services_name}</h2>
                        <p>${item.services_desc}</p>
                    </div>
                    <a href='../services/index.html#${item.ids}'><button>${item.services_button}</button></a>
                </div>
            </div>`
).join('');
sec3_mid.innerHTML = choose.map(
    item => `<div class="sec3_mid_art">
                <div class="sec3_mid_art_inside">
                    <div class="sec3_mid_art_inside_top">
                        <div class='sec2_bot_art_logo'>
                            <div style="background-image: url('${item.choose_img}')"></div>
                        </div>
                        <h2>${item.choose_name}</h2>
                    </div>
                    <p>${item.choose_desc}</p>
                </div>
            </div>`
).join('');
sec4_bot.innerHTML = client.map(
    item => `<div class='sec4_bot_art'>
                <div class='sec4_bot_art_inside'>
                    <h2>${item.client_title}</h2>
                    <p class='sec4_bot_art_desc'>${item.client_desc}</p>
                    <div class='sec4_bot_art_user'>
                        <div class='sec4_bot_art_user_inside'>
                            <div class='sec4_bot_art_user_pfpname'>
                                <div class='sec4_bot_art_user_pfp' style="background-image: url('${item.client_pfp}')"></div>
                                <div class='sec4_bot_art_user_name'>
                                    <p class='sec4_bot_art_user_text_name'>${item.client_name}</p>
                                    <p class='sec4_bot_art_user_text_stat'>${item.client_stat}</p>
                                </div>
                            </div>
                            <button>${item.client_button}</button>
                        </div>
                    </div>
                </div>
            </div>`
).join('');
sec5_bot_left.innerHTML = asked.map(
    item => `<button class='sec5_bot_art' id='knopkax'>
                <div class='sec5_bot_art_inside'>
                    <div class='sec5_bot_art_name'>
                        <div class='sec5_bot_art_number'>
                            <h1>${item.asked_number}</h1>
                        </div>
                        <div class='sec5_bot_art_text'>
                            <h2>${item.asked_title}</h2>
                            <p>${item.asked_desc}</p>
                        </div>
                    </div>
                    <div class='sec5_bot_art_x'></div>
                </div>
            </button>`
).join('');
sec5_bot_right.innerHTML = asked1.map(
    item => `<button class='sec5_bot_art' id='knopkax'>
                <div class='sec5_bot_art_inside'>
                    <div class='sec5_bot_art_name'>
                        <div class='sec5_bot_art_number'>
                            <h1>${item.asked_number}</h1>
                        </div>
                        <div class='sec5_bot_art_text'>
                            <h2>${item.asked_title}</h2>
                            <p>${item.asked_desc}</p>
                        </div>
                    </div>
                    <div class='sec5_bot_art_x'></div>
                </div>
            </button>`
).join('');

const knopka_x = document.querySelectorAll('.sec5_bot_art');
knopka_x.forEach(btn => {
    btn.addEventListener('click', () => {
        // отключение дргуих
        const isactive = btn.classList.contains('active');
        knopka_x.forEach(other_btn => {
            other_btn.classList.remove('active');
            other_btn.querySelectorAll('*').forEach(deten => {
                deten.classList.remove('active');
            });
        });
        // добавление актива
        if (!isactive){
            btn.classList.add('active');
            btn.querySelectorAll('*').forEach(deten => {
                deten.classList.add('active');
            });
        }
    });
})
