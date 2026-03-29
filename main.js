    const fieldset = document.querySelector('fieldset');
    const eyes = document.querySelectorAll('fieldset form .display .eye');
    const inputs = document.querySelectorAll('fieldset form .block .row input:not([type=submit])');
    const show = document.querySelector('fieldset form .block .row button');
    const hide = document.querySelector('fieldset form .block .row button i');
    const form = document.querySelector('fieldset form');
    const player = document.querySelector('fieldset .player');
    const playerBtn = document.querySelectorAll('fieldset .player .btn');
    const audio = new Audio('music/1.mp3');
    
    console.log(audio);

    let log;
    let pwd;


    for (let i = 0; i < inputs.length; i++) {
        inputs[i].oninput = () => {
            for (let j = 0; j < eyes.length; j++) {
                if (i == 0) {
                    log = -inputs[i].value.length;
                    eyes[j].style.rotate = log + 'deg';
                    inputs[1].type = 'password';
                    hide.className = 'fa-solid fa-eye'
                } else {
                    pwd = inputs[i].value.length + 100;
                    eyes[j].style.rotate = pwd + 'deg';
                };
            };
        };
    };

    show.onclick = () => {
        if (inputs[1].type != 'text') {
            inputs[1].type = 'text';
            hide.className = 'fa-solid fa-eye-slash';
            for (let i = 0; i < eyes.length; i++) {
                eyes[i].style.rotate = pwd + 'deg';
            };
        } else {
            inputs[1].type = 'password';
            hide.className = 'fa-solid fa-eye';
            for (let i = 0; i < eyes.length; i++) {
                eyes[i].style.rotate = log + 'deg';
            };
        };
    }; 

fieldset.onmousewheel = e => form.style.marginTop = e.deltaY < 0 ? '80px' : null;

const musicList = [
    'music/1.mp3',
    'music/2.mp3',
    'music/3.mp3',
    'music/4.mp3',
    'music/5.mp3',
];

let cur = 0;

playerBtn[2].onclick = () => audio.play();
playerBtn[3].onclick = () => audio.pause();
playerBtn[1].onclick = () => {
    audio.pause();
    audio.currentTime = 0;
};

playerBtn[4].onclick = () => {
    cur++;
    cur == musicList.length ? cur = 0 : '';
    audio.src = musicList[cur];
    audio.play();
};

playerBtn[0].onclick = () => {
    cur--;
    cur < 0 ? cur = musicList.length - 1 : '';
    audio.src = musicList[cur];
    audio.play();
}