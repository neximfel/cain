const sec2_bot = document.getElementById('sec2_bot');
const sec1_bot_main = document.getElementById('sec1_bot_main');
const services_mass = [
    //                  Design
    {
        title: 'Design',
        desc1: "At Squareup, our design team is passionate about creating stunning, user-centric designs that captivate your audience and elevate your brand. We believe that great design is not just about aesthetics; it's about creating seamless and intuitive user experiences.",
        desc2: 'Our design services include:',
        punkt1: 'User Experience (UX) Design',
        image1: 'image/sec2/design/icon1.png',
        image1_desc: "User Research and Persona Development",
        image2: 'image/sec2/design/icon2.png',
        image2_desc: "Information Architecture and Wireframing",
        image3: 'image/sec2/design/icon3.png',
        image3_desc: "Interactive Prototyping and User Testing",
        image4: 'image/sec2/design/icon4.png',
        image4_desc: "UI Design and Visual Branding",
        punkt2: 'User Interface (UI) Design',
        image5: 'image/sec2/design/icon5.png',
        image5_desc: "Intuitive and Visually Appealing Interface Design",
        image6: 'image/sec2/design/icon6.png',
        image6_desc: "Custom Iconography and Illustration",
        image7: 'image/sec2/design/icon7.png',
        image7_desc: "Typography and Color Palette Selection",
        image8: 'image/sec2/design/icon8.png',
        image8_desc: "Responsive Design for Various Devices",
        punkt3: 'Branding and Identity',
        image9: 'image/sec2/design/icon9.png',
        image9_desc: "Logo Design and Visual Identity Development",
        image10: 'image/sec2/design/icon10.png',
        image10_desc: "Brand Strategy and Positioning",
        image11: 'image/sec2/design/icon11.png',
        image11_desc: "Brand Guidelines and Style Guides",
        image12: 'image/sec2/design/icon12.png',
        image12_desc: "Marketing Collateral Design (Brochures, Business Cards, etc.)",
    },
    //                  Engineering
    {
        title: 'Engineering',
        desc1: "Our engineering team combines technical expertise with a passion for innovation to build robust and scalable digital solutions. We leverage the latest technologies and best practices to deliver high-performance applications tailored to your specific needs.",
        desc2: 'Our engineering services include:',
        punkt1: 'Web Development',
        image1: 'image/sec2/engineering/icon1.png',
        image1_desc: "Front-End Development (HTML, CSS, JavaScript)",
        image2: 'image/sec2/engineering/icon2.png',
        image2_desc: "Back-End Development (PHP, Python, Ruby)",
        image3: 'image/sec2/engineering/icon3.png',
        image3_desc: "Content Management System (CMS) Development (WordPress, Drupal)",
        image4: 'image/sec2/engineering/icon4.png',
        image4_desc: "E-Commerce Platform Development (Magento, Shopify)",
        punkt2: 'Mobile App Development',
        image5: 'image/sec2/engineering/icon5.png',
        image5_desc: "Native iOS and Android App Development",
        image6: 'image/sec2/engineering/icon6.png',
        image6_desc: "Cross-Platform App Development (React Native, Flutter)",
        image7: 'image/sec2/engineering/icon7.png',
        image7_desc: "App Prototyping and UI/UX Design Integration",
        image8: 'image/sec2/engineering/icon8.png',
        image8_desc: "App Testing, Deployment, and Maintenance",
        punkt3: 'Custom Software Development',
        image9: 'image/sec2/engineering/icon9.png',
        image9_desc: "Enterprise Software Development",
        image10: 'image/sec2/engineering/icon10.png',
        image10_desc: "Custom Web Application Development",
        image11: 'image/sec2/engineering/icon11.png',
        image11_desc: "Integration with Third-Party APIs and Systems",
        image12: 'image/sec2/engineering/icon12.png',
        image12_desc: "Legacy System Modernization and Migration",
    },
    //                  Project Management
    {
        title: 'Project Management',
        desc1: "Our experienced project management team ensures that your projects are delivered on time, within budget, and according to your specifications. We follow industry-standard methodologies and employ effective communication and collaboration tools to keep you informed throughout the development process.",
        desc2: 'Our project management services include:',
        punkt1: 'Project Planning and Scoping',
        image1: 'image/sec2/project/icon1.png',
        image1_desc: "Requirements Gathering and Analysis",
        image2: 'image/sec2/project/icon2.png',
        image2_desc: "Project Roadmap and Timeline Development",
        image3: 'image/sec2/project/icon3.png',
        image3_desc: "Resource Allocation and Task Assignment",
        image4: 'image/sec2/project/icon4.png',
        image4_desc: "Risk Assessment and Mitigation Strategies",
        punkt2: 'Agile Development',
        image5: 'image/sec2/project/icon5.png',
        image5_desc: "Iterative Development and Sprints",
        image6: 'image/sec2/project/icon6.png',
        image6_desc: "Scrum or Kanban Methodology Implementation",
        image7: 'image/sec2/project/icon7.png',
        image7_desc: "Regular Progress Updates and Demos",
        image8: 'image/sec2/project/icon8.png',
        image8_desc: "Continuous Improvement and Feedback Incorporation",
        punkt3: 'Quality Assurance and Testing',
        image9: 'image/sec2/project/icon9.png',
        image9_desc: "Test Planning and Execution",
        image10: 'image/sec2/project/icon10.png',
        image10_desc: "Functional and Usability Testing",
        image11: 'image/sec2/project/icon11.png',
        image11_desc: "Performance and Security Testing",
        image12: 'image/sec2/project/icon12.png',
        image12_desc: "Bug Tracking and Issue Resolution",
    }
]
const nums = [
    {
        title: 'Innovative and Impactful Projects',
        desc: "At SquareUp, you'll have the opportunity to work on exciting and impactful projects that shape the digital landscape. From designing intuitive user interfaces to developing robust software solutions, you'll be part of a team that creates products that make a difference."
    },
    {
        title: 'Supportive Environment',
        desc: "At SquareUp, you'll have the opportunity to work on exciting and impactful projects that shape the digital landscape. From designing intuitive user interfaces to developing robust software solutions, you'll be part of a team that creates products that make a difference."
    },
    {
        title: 'Continuous Learning and Growth',
        desc: "We believe in investing in our team's growth and development. We provide opportunities for continuous learning, whether it's through workshops, training programs, or attending industry conferences. At SquareUp, you'll have the chance to expand your skill set and stay up-to-date with the latest trends and technologies."
    },
    {
        title: 'Challenging and Rewarding Work',
        desc: "Our projects are challenging, but the rewards are even greater. We tackle complex problems and push ourselves to deliver innovative solutions. You'll be empowered to take ownership of your work, make a real impact, and see your ideas come to life."
    }
]
//                 вставка
sec2_bot.innerHTML = services_mass.map(
    item => `<div class='sec2_bot_service'>
                <div class='sec2_bot_service_title'>
                    <div class='sec2_bot_service_title_inside'>
                        <h1>${item.title}</h1>
                        <p>${item.desc1}</p>
                        <div><p>${item.desc2}</p></div>
                    </div>
                </div>
                <div class='sec2_bot_service_punkts'>
                    <div class='sec2_bot_service_punkt'>
                        <div class='sec2_bot_service_punkt_top'>
                            <h2>${item.punkt1}</h2>
                        </div>
                        <div class='sec2_bot_service_punkt_bot'>
                            <div class='sec2_bot_service_punkt_box'>
                                <div class='sec2_bot_service_punkt_box_inside'>
                                    <div><img src='${item.image1}'></div>
                                    <p>${item.image1_desc}</p>
                                </div>
                            </div>
                            <div class='sec2_bot_service_punkt_box'>
                                <div class='sec2_bot_service_punkt_box_inside'>
                                    <div><img src='${item.image2}'></div>
                                    <p>${item.image2_desc}</p>
                                </div>
                            </div>
                            <div class='sec2_bot_service_punkt_box'>
                                <div class='sec2_bot_service_punkt_box_inside'>
                                    <div><img src='${item.image3}'></div>
                                    <p>${item.image3_desc}</p>
                                </div>
                            </div>
                            <div class='sec2_bot_service_punkt_box'>
                                <div class='sec2_bot_service_punkt_box_inside'>
                                    <div><img src='${item.image4}'></div>
                                    <p>${item.image4_desc}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class='sec2_bot_service_punkt'>
                        <div class='sec2_bot_service_punkt_top'>
                            <h2>${item.punkt2}</h2>
                        </div>
                        <div class='sec2_bot_service_punkt_bot'>
                            <div class='sec2_bot_service_punkt_box'>
                                <div class='sec2_bot_service_punkt_box_inside'>
                                    <div><img src='${item.image5}'></div>
                                    <p>${item.image5_desc}</p>
                                </div>
                            </div>
                            <div class='sec2_bot_service_punkt_box'>
                                <div class='sec2_bot_service_punkt_box_inside'>
                                    <div><img src='${item.image6}'></div>
                                    <p>${item.image6_desc}</p>
                                </div>
                            </div>
                            <div class='sec2_bot_service_punkt_box'>
                                <div class='sec2_bot_service_punkt_box_inside'>
                                    <div><img src='${item.image7}'></div>
                                    <p>${item.image7_desc}</p>
                                </div>
                            </div>
                            <div class='sec2_bot_service_punkt_box'>
                                <div class='sec2_bot_service_punkt_box_inside'>
                                    <div><img src='${item.image8}'></div>
                                    <p>${item.image8_desc}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class='sec2_bot_service_punkt'>
                        <div class='sec2_bot_service_punkt_top'>
                            <h2>${item.punkt3}</h2>
                        </div>
                        <div class='sec2_bot_service_punkt_bot'>
                            <div class='sec2_bot_service_punkt_box'>
                                <div class='sec2_bot_service_punkt_box_inside'>
                                    <div><img src='${item.image9}'></div>
                                    <p>${item.image9_desc}</p>
                                </div>
                            </div>
                            <div class='sec2_bot_service_punkt_box'>
                                <div class='sec2_bot_service_punkt_box_inside'>
                                    <div><img src='${item.image10}'></div>
                                    <p>${item.image10_desc}</p>
                                </div>
                            </div>
                            <div class='sec2_bot_service_punkt_box'>
                                <div class='sec2_bot_service_punkt_box_inside'>
                                    <div><img src='${item.image11}'></div>
                                    <p>${item.image11_desc}</p>
                                </div>
                            </div>
                            <div class='sec2_bot_service_punkt_box'>
                                <div class='sec2_bot_service_punkt_box_inside'>
                                    <div><img src='${item.image12}'></div>
                                    <p>${item.image12_desc}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>`
).join('');

sec1_bot_main.innerHTML = nums.map(
    item => `<div class='sec1_bot_art'>
                <div class='sec1_bot_art_inside'>
                    <div class='sec1_art_inside_top'><h2>${item.title}</h2></div>
                    <div class='sec1_art_inside_bot'><p>${item.desc}</p></div>
                </div>
            </div>`
).join('');
