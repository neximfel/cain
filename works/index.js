const sec2_bot_main = document.getElementById('sec2_bot_main');
//                  массивы
const square = [
    {
        square_title: 'E-Commerce Platform for Fashion Hub',
        image: 'image/sec2/thumbnails/image1.png',
        title: 'Chic Boutique',
        url_name: 'htttps:/www.chicboutique.com',
        url_image: 'image/sec2/arrow.png',
        desc: 'We developed a visually stunning and user-friendly e-commerce platform for Chic Boutique, a renowned fashion retailer. The platform featured seamless product browsing, secure payment integration, and personalized recommendations, resulting in increased online sales and customer satisfaction.'
    },
    {
        square_title: 'Mobile App for Food Delivery Service',
        image: 'image/sec2/thumbnails/image2.png',
        title: 'HungryBites',
        url_name: 'htttps:/www.hungrybites.com',
        url_image: 'image/sec2/arrow.png',
        desc: 'HungryBites approached us to create a mobile app that streamlined their food delivery service. The app included features like real-time order tracking, easy menu customization, and secure payment options, resulting in improved customer convenience and operational efficiency.'
    },
    {
        square_title: 'Booking and Reservation System for Event Management',
        image: 'image/sec2/thumbnails/image3.png',
        title: 'EventMasters',
        url_name: 'htttps:/www.eventmasters.com',
        url_image: 'image/sec2/arrow.png',
        desc: 'EventMasters required a comprehensive booking and reservation system for their event management services. We designed a user-friendly platform that allowed seamless event registration, ticketing, and attendee management, resulting in streamlined processes and enhanced customer experiences.'
    },
    {
        square_title: 'Custom Software for Workflow Automation',
        image: 'image/sec2/thumbnails/image4.png',
        title: 'ProTech Solutions',
        url_name: 'htttps:/www.protechsolutions.com',
        url_image: 'image/sec2/arrow.png',
        desc: 'HungryBites approached us to create a mobile app that streamlined their food delivery service. The app included features like real-time order tracking, easy menu customization, and secure payment options, resulting in improved customer convenience and operational efficiency.'
    },
    {
        square_title: 'Web Portal for Real Estate Listings',
        image: 'image/sec2/thumbnails/image5.png',
        title: 'Dream Homes Realty',
        url_name: 'htttps:/www.dreamhomesrealty.com',
        url_image: 'image/sec2/arrow.png',
        desc: 'Dream Homes Realty wanted an intuitive web portal for showcasing their property listings. We created a visually appealing platform with advanced search filters, virtual tours, and a user-friendly interface, enabling potential buyers to find their dream homes easily.'
    },
    {
        square_title: 'Mobile App for Fitness Tracking',
        image: 'image/sec2/thumbnails/image6.png',
        title: 'FitLife Tracker',
        url_name: 'htttps:/www.fitlifetracker.com',
        url_image: 'image/sec2/arrow.png',
        desc: 'FitLife Tracker approached us to develop a mobile app that tracked fitness activities and provided personalized workout plans. The app included features such as activity tracking, progress monitoring, and social sharing, empowering users to lead healthier lifestyles.'
    },
    {
        square_title: 'Custom Software for Supply Chain Management',
        image: 'image/sec2/thumbnails/image7.png',
        title: 'Global Logistics Solutions',
        url_name: 'htttps:/www.globallogisticssolutions.com',
        url_image: 'image/sec2/arrow.png',
        desc: 'Global Logistics Solutions required a custom software solution to streamline their supply chain operations. We developed a scalable system that optimized inventory management, automated order processing, and enhanced logistics tracking, resulting in improved efficiency and reduced costs.'
    },
    {
        square_title: 'Educational Platform for Online Learning',
        image: 'image/sec2/thumbnails/image8.png',
        title: 'EduConnect',
        url_name: 'htttps:/www.educonnect.com',
        url_image: 'image/sec2/arrow.png',
        desc: 'EduConnect sought an educational platform to facilitate online learning. We developed an interactive platform with virtual classrooms, multimedia content, and student progress tracking, providing a seamless and engaging learning experience for students of all ages.'
    },
    {
        square_title: 'Mobile App for Travel Planning',
        image: 'image/sec2/thumbnails/image9.png',
        title: 'WanderWise',
        url_name: 'htttps:/www.wanderwise.com',
        url_image: 'image/sec2/arrow.png',
        desc: 'WanderWise wanted a mobile app that simplified travel planning and discovery. We developed an app with features like personalized itineraries, destination guides, and integrated booking options, making it easier for travelers to explore new destinations.'
    },
    {
        square_title: 'Web Application for Customer Relationship Management',
        image: 'image/sec2/thumbnails/image10.png',
        title: 'ConnectCRM',
        url_name: 'htttps:/www.connectcrm.com',
        url_image: 'image/sec2/arrow.png',
        desc: 'ConnectCRM needed a web application to manage their customer relationships effectively. We developed a feature-rich CRM platform with lead management, communication tracking, and data analytics, enabling businesses to nurture customer relationships and drive growth.'
    },
]
//                  вставка
sec2_bot_main.innerHTML = square.map(
    item => `<div class='sec2_bot_art'>
                <div class='sec2_bot_art_top'>
                    <div><h2>${item.square_title}</h2></div>
                </div>
                <div class='sec2_bot_art_bot'>
                    <div class='sec2_bot_art_bot_inside'>
                        <img src='${item.image}'>
                        <div class='sec2_bot_art_bot_title'>
                            <div class='sec2_bot_art_bot_title_inside'>
                                <h1>${item.title}</h1>
                                <div><p>${item.url_name}</p></div>
                            </div>
                            <button><img src='${item.url_image}'></button>
                        </div>
                        <p>${item.desc}</p>
                    </div>
                </div>
            </div>`
).join('');