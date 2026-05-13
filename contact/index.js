const sec5_bot_left = document.getElementById('sec5_bot_left');
const sec5_bot_right = document.getElementById('sec5_bot_right');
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
