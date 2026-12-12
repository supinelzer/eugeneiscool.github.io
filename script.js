let curW = 'h';

function tg(id, nh) {
    const el = document.getElementById(id);
    const op = el.classList.contains('hid');
    el.classList.toggle('hid');
    if (op && id === 'km') krDrw();
    if (!nh) history.pushState({ w: curW, m: op ? id : '' }, '');
}

function st(k) {
    const a = ['g', 'a', 'h', 's'];
    for (let i = 0; i < a.length; i++) {
        document.getElementById('p-' + a[i]).classList.add('hid');
    }
    document.getElementById('p-' + k).classList.remove('hid');
}

const fc = [
    'У Моны Лизы нет бровей — в эпоху Возрождения их сбривали ради высокого лба.',
    'В Средние века синяя краска ультрамарин стоила дороже чистого золота.',
    'Полное имя Пабло Пикассо состоит из 23 слов — пока прочитаешь, уже пора на обед.',
    'Всего 15 минут раскрашивания клеточек снижают уровень стресса как прогулка в парке.',
    'Оранжевый цвет назвали в честь апельсина, а не наоборот.',
    'Леонардо да Винчи умел писать одной рукой и одновременно рисовать другой.',
    'Винсент Ван Гог за всю жизнь продал всего одну картину, зато сегодня она стоит как целый остров.',
    'Первые кисти древние люди делали из веток, мха и конского волоса.',
    'Слово «палитра» изначально означало маленькую деревянную лопатку.',
    'Картина «Крик» Эдварда Мунка имеет четыре версии — видимо, автор долго не мог выбрать лучшую.',
    'Самая дорогая картина в мире — «Спаситель мира» да Винчи, проданная за 450 млн долларов.',
    'Зелёный цвет успокаивает глаза лучше всех остальных оттенков спектра.',
    'Однажды в музее современного искусства посетитель положил очки на пол, и все решили, что это гениальный экспонат.',
    'Краску «мумия» раньше действительно делали из перетёртых египетских мумий.',
    'Иван Айвазовский написал более 6000 картин — кажется, он вообще не отходил от мольберта.',
    'Сальвадор Дали придумал логотип для конфет Чупа-Чупс за один час за ужином.',
    'Казимир Малевич написал целую серию «Чёрных квадратов», но в ArtHub их рисуют за одну секунду.',
    'В эпоху барокко художники любили прятать свои автопортреты в толпе, как пасхалки в играх.',
    'Акварель переводится с итальянского как «водянистая».',
    'В 2018 году картина Бэнкси самоуничтожилась в шредере сразу после продажи на аукционе, отчего стала ещё дороже.',
    'Пиксель-арт зародился в 1970-х годах из-за жёсткой нехватки памяти компьютеров.',
    'Первые тюбики для красок изобрёл портретист Джон Рэнд в 1841 году.',
    'До изобретения тюбиков художники хранили краски в свиных пузырях — вот это был экстрим!',
    'Картина Моне «Впечатление. Восход солнца» сначала вызвала насмешки критиков, а потом дала имя целому стилю.',
    'На потолок Сикстинской капеллы у Микеланджело ушло четыре года тяжёлой работы.',
    'Микеланджело расписывал потолок стоя, запрокинув голову, а не лёжа, как показывают в кино.',
    'Самый чёрный материал в мире Vantablack поглощает 99,96% света — в нём не видно даже складок.',
    'Однажды шимпанзе по кличке Конго нарисовал 400 картин, и три из них купили на аукционе дороже работ Уорхола.',
    'Рафаэль Санти прожил всего 37 лет, но успел стать легендой Возрождения.',
    'У кошек и собак зрение работает иначе, но они отлично различают синий и жёлтый.',
    'В Японии искусство рисунка тушью называется суми-э.',
    'В Древнем Риме на стенах Помпей находили смешные надписи и карикатуры на соседей.',
    'В Эрмитаже официально служат десятки котов для охраны картин от мышей.',
    'Если собрать все картины Пикассо, получится выставка из 150 000 работ.',
    'Цвет «индиго» назван в честь Индии, откуда привозили этот краситель.',
    'Художники часто смотрят на картину в зеркало, чтобы сразу заметить, если у портрета уехал глаз.',
    'Кармин — яркий красный пигмент — веками добывали из жучков кошенили.',
    'В Древней Греции статуи были ярко раскрашены, а не белыми, как мы привыкли.',
    'Слово «шедевр» раньше означало обычную экзаменационную работу ремесленника.',
    'Один обычный карандаш может провести линию длиной около 56 километров.',
    'Ластик изобрели позже карандаша — до него ошибки стирали хлебным мякишем.',
    'В 1961 году картина Матисса «Лодка» висела в музее вверх ногами 47 дней, и никто не заметил.',
    'Первые наскальные рисунки в пещере Ласко были созданы около 17 000 лет назад.',
    'Клод Моне написал один и тот же пруд с кувшинками более 250 раз.',
    'Итальянский художник Пьеро Мандзони однажды закатал в консервные банки «Дыхание художника» и продавал на вес золота.',
    'Пастель называется так от слова «паста», так как пигмент замешивали в тесто.',
    'Когда Сальвадор Дали гулял по Парижу, он выгуливал на поводке настоящего муравьеда.',
    'В архитектуре и живописи пропорция 1 : 1,618 называется золотым сечением.',
    'Рисование развивает оба полушария мозга одновременно.',
    'Главный секрет: если линия получилась кривой — просто скажи, что это авторский стиль!'
];

function sfx() {
    const r = Math.floor(Math.random() * fc.length);
    document.getElementById('fx').textContent = fc[r];
}

const t1 = [
    'Сеньор', 'Маэстро', 'Граф', 'Барон', 'Дон', 'Великий', 'Профессор', 'Герцог',
    'Коллекционер', 'Печально известный', 'Незнающий побед', 'Мистер', 'Капитан',
    'Академик', 'Непревзойдённый', 'Тайный советник', 'Маркиз', 'Гроссмейстер',
    'Легендарный', 'Хранитель', 'Князь', 'Виконт', 'Мэтр', 'Почтенный'
];
const t2 = [
    'иссимо', 'ассо', 'елли', 'ардо', 'ини', 'они', 'еску', 'ович',
    'анджело', 'етти', 'уччи', 'альди', 'оски', 'енко', 'измо', 'улио',
    'аро', 'ино', 'ес', 'анти'
];
const t3 = [
    'дель Монте', 'ван Дейк', 'да Винчи', 'де ля Круа', 'фон Вермеер',
    'из Флоренции', 'Повелитель красок', 'Мастер дисциплины', 'де ла Вега',
    'фон Рембрандт', 'из Венеции', 'ди Каприо', 'де Медичи',
    'фон Рубенс', 'Хранитель Шедевров', 'из Мадрида', 'де Буонарроти',
    'ван Гог', 'дель Прадо', 'из Лувра'
];

function gen() {
    let n = document.getElementById('un').value.trim();
    if (n === '') n = 'Аноним';
    const g = 'аеёиоуыэюяАЕЁИОУЫЭЮЯ';
    if (g.indexOf(n[n.length - 1]) !== -1 && n.length > 2) {
        n = n.slice(0, -1);
    }
    const a = t1[Math.floor(Math.random() * t1.length)];
    const b = t2[Math.floor(Math.random() * t2.length)];
    const c = t3[Math.floor(Math.random() * t3.length)];
    const u = document.getElementById('ur');
    u.textContent = a + ' ' + n + b + ' ' + c;
    u.classList.remove('hid');
}
const kr = [
    {
        t: '«Чёрный квадрат» — К. Малевич',
        f: 'k1.png',
        d: 'Вердикт оценщиков: Полное отсутствие сюжета, палитра из одного цвета и белая рамка только потому, что краска закончилась. При этом цена такая, будто автор закрашивал каждый миллиметр золотой кистью. Словесная оценка: «Гениальный способ сдать пустой холст».'
    },
    {
        t: '«Мона Лиза» — Л. да Винчи',
        f: 'k2.png',
        d: 'Вердикт оценщиков: Светотень на уровне, но куда пропали брови? Плюс размер картины меньше школьного альбома, а выражение лица такое, будто модель вспомнила, что забыла выключить утюг перед выходом. Словесная оценка: «Загадочно, но мелковато».'
    },
    {
        t: '«Крик» — Э. Мунк',
        f: 'k3.png',
        d: 'Вердикт оценщиков: Перспектива моста уехала в сторону, анатомия рук напоминает спагетти, а небо перегрето красным цветом. Идеально передаёт лицо человека, который случайно закрыл вкладку без сохранения. Словесная оценка: «Тревожно и слишком громко».'
    },
    {
        t: '«Постоянство памяти» — С. Дали',
        f: 'k4.png',
        d: 'Вердикт оценщиков: К пустыне на заднем плане вопросов нет, но с физикой твёрдых тел явная беда — ни один исправный будильник не стекает с ветки дерева как плавленый сырок на солнце. Словесная оценка: «Пора менять батарейки».'
    },
    {
        t: '«Девочка с персиками» — В. Серов',
        f: 'k5.png',
        d: 'Вердикт оценщиков: Свет из окна поставлен грамотно, скатерть прорисована честно, но персики на столе лежат слишком ровно — сразу видно, что их раскладывали по линейке, а не ели. Словесная оценка: «Уютно, но персики жалко».'
    },
    {
        t: '«Звёздная ночь» — В. Ван Гог',
        f: 'k6.png',
        d: 'Вердикт оценщиков: Мазки слишком жирные, звёзды раздуты до размеров луны, а кипарис на переднем плане больше похож на зелёное пламя. Зато видно, что художник работал с душой и без линейки. Словесная оценка: «Вихрь эмоций без тормозов».'
    },
    {
        t: '«Девушка с жемчужной серёжкой» — Я. Вермеер',
        f: 'k7.png',
        d: 'Вердикт оценщиков: Блик на серёжке сделан всего двумя мазками — чистая экономия краски! Фон вообще залит глухим чёрным цветом, чтобы не тратить время на прорисовку комнаты. Словесная оценка: «Стильный минимализм с хитринкой».'
    },
    {
        t: '«Утро в сосновом лесу» — И. Шишкин',
        f: 'k8.png',
        d: 'Вердикт оценщиков: Сосны как настоящие, туман убедительный, но есть секрет: самих медведей рисовал другой художник, потому что автор пейзажа честно признался, что звери у него выходят кривовато. Словесная оценка: «Командная работа на твёрдую пятёрку».'
    },
    {
        t: '«Сотворение Адама» — Микеланджело',
        f: 'k9.png',
        d: 'Вердикт оценщиков: Драматургия мощная, мускулы прорисованы на славу, но главные герои так и не дотянулись друг до друга пальцами — не хватило буквально пары сантиметров холста. Словесная оценка: «Почти дотянулись, но немного не хватило».'
    },
    {
        t: '«Девятый вал» — И. Айвазовский',
        f: 'k10.png',
        d: 'Вердикт оценщиков: Вода светится так, будто внутри волны спрятали фонарик, но смотреть на это без спасательного круга страшно — слишком уж реалистично качает. Словесная оценка: «Мокро, мощно, укачивает».'
    },
    {
        t: '«Богатыри» — В. Васнецов',
        f: 'k11.png',
        d: 'Вердикт оценщиков: Доспехи блестят, кони серьёзные, но взгляды у всех троих такие, будто они стоят в очереди в школьную столовую и им не хватило последней пиццы. Словесная оценка: «Суровая охрана границ».'
    },
    {
        t: '«Крутой Свин в очках» — Jenek_sixseven',
        f: 'k12.png',
        d: 'Вердикт оценщиков: Идеальная геометрия каждого пикселя, безупречный баланс розового и чёрного, невероятная харизма и глубокий философский взгляд из-под тёмных очков. Лувр и Третьяковка уже третий год стоят в очереди, но автор не продаёт — сказал, что самому нравится. Словесная оценка: «АБСОЛЮТНЫЙ ШЕДЕВР ВСЕХ ВРЕМЁН И НАРОДОВ».'
    }
];
let ki = 0;

function krDrw() {
    const item = kr[ki];
    document.getElementById('kr-num').textContent = (ki + 1) + ' / ' + kr.length;
    document.getElementById('kr-tit').textContent = item.t;
    document.getElementById('kr-txt').textContent = item.d;
    const g = document.getElementById('kr-img');
    const ph = document.getElementById('kr-ph');
    ph.style.display = 'none';
    ph.textContent = '[ Загрузи фото ' + item.f + ' в корень ]';
    g.style.display = 'inline-block';
    g.src = item.f;
}

function krSt(s) {
    ki = (ki + s + kr.length) % kr.length;
    krDrw();
}

let f1 = true;
const br = [
    'Ой, у меня тут чай остывает, некогда.',
    'Перезагрузи роутер, говорят помогает.',
    'Я сейчас занят, спасаю мир от скуки.',
    'Интересный вопрос, но отвечать я конечно не буду.',
    'Попробуй нажать куда-нибудь ещё, вдруг сработает.',
    'Пельмени сами себя не сварят, пиши позже.',
    'У меня лапки, но я стараюсь.',
    'А ты пробовал выключить и включить монитор?',
    'Это не баг, это авторская задумка supinelzer international.',
    'Спроси у кота, он лучше разбирается.',
    'Я на обеде, буду через никогда.',
    'Все документы подписаны, претензии не принимаются.',
    'Секунду, протираю сервер тряпочкой.',
    'Ты слишком много думаешь, просто рисуй!',
    'У меня сейчас совещание с синим пикселем.',
    'Попробуй постучать по пробелу три раза.',
    'Я бы помог, но у меня перерыв на доширак.',
    'Это секретная информация уровня 256.',
    'Проверь, включена ли мышка в розетку.',
    'Я сейчас в астрале, ищу вдохновение.',
    'Не отвлекай, я считаю пиксели вручную.',
    'Хороший вопрос! Следующий вопрос.',
    'Минздрав предупреждал, а ты не слушал.',
    'Нажми на бомбу — и все проблемы решатся.',
    'Я не робот, я просто очень занятой человек.',
    'Где-то в мире сейчас грустит один незакрашенный квадрат.',
    'Сделай глубокий вдох и покрути зум.',
    'Моя твоя не понимать, пиши по-художественному.',
    'Подожди пару лет, я как раз допью кофе.',
    'Ошибка 404: совесть админа не найдена.',
    'А ты точно читал уроки в настройках?',
    'Я тут ни при чём, оно само так нарисовалось.',
    'Погладь кота и возвращайся к холсту.',
    'Сейчас занят — подписываю важные бумажки.',
    'Попробуй нарисовать круг. Получилось? Вот и славно.',
    'У нас тут строгий регламент, без шуток никуда.',
    'Зачем тебе ответ, если у тебя есть кисть?',
    'Я ушёл за хлебом, скоро буду.',
    'Слишком сложный запрос для моего чайника.',
    'Посмотри на потолок — там все ответы.',
    'Твой талант слишком велик для этого чата.',
    'Я сейчас перезагружусь и всё забуду.',
    'Главное — не победа, а участие и ровная сетка.',
    'Это не криво, это авторский стиль.',
    'Пиши ещё, мне нравится звук уведомлений.',
    'Я бы ответил, но клавиатура ушла гулять.',
    'Спроси через 30 рабочих лет.',
    'Всё идёт по плану, даже если плана нет.',
    'Красиво стелешь, но пора закрашивать!',
    'Конец связи, приём-приём!'
];
function msg(t, cl, imSrc) {
    const l = document.getElementById('cl');
    const d = document.createElement('div');
    d.className = 'cm ' + cl;
    d.textContent = t;
    if (imSrc) {
        const g = document.createElement('img');
        g.src = imSrc;
        g.onerror = function() {
            this.remove();
            d.textContent = t + ' [тут должна быть картинка ' + imSrc + ']';
        };
        d.appendChild(g);
    }
    l.appendChild(d);
    l.scrollTop = l.scrollHeight;
}

function snd() {
    const inp = document.getElementById('si');
    const t = inp.value.trim();
    if (t === '') return;

    msg('Вы: ' + t, 'um');
    inp.value = '';

    if (f1) {
        f1 = false;
        msg('Jenek_sixseven: Привет! Я могу отвечать с задержкой', 'am');
        setTimeout(function() {
            const r = Math.floor(Math.random() * br.length);
            msg('Jenek_sixseven: ' + br[r], 'am');
        }, 30000);
    } else {
        const z = (Math.floor(Math.random() * 4) + 2) * 1000;
        setTimeout(function() {
            if (Math.random() < 0.5) {
                const m = Math.floor(Math.random() * 10) + 1;
                msg('Jenek_sixseven:', 'am', 'm' + m + '.png');
            } else {
                const r = Math.floor(Math.random() * br.length);
                msg('Jenek_sixseven: ' + br[r], 'am');
            }
        }, z);
    }
}

function go(n, nh) {
    curW = n;
    const h = document.getElementById('th');
    const w = document.getElementById('ws');
    const ts = document.querySelectorAll('#ws .tc');
    const bs = document.querySelectorAll('.mb');

    for (let i = 0; i < ts.length; i++) ts[i].classList.remove('act');
    for (let i = 0; i < bs.length; i++) bs[i].classList.remove('act');

    if (n === 'h') {
        h.classList.add('act');
        w.classList.add('hid');
        sfx();
    } else {
        h.classList.remove('act');
        w.classList.remove('hid');
        document.getElementById('t' + n).classList.add('act');
        document.getElementById('b' + n).classList.add('act');
    }
    if (!nh) history.pushState({ w: n, m: '' }, '');
}

window.onpopstate = function(e) {
    const ms = document.querySelectorAll('.md');
    for (let i = 0; i < ms.length; i++) ms[i].classList.add('hid');
    if (e.state) {
        go(e.state.w || 'h', true);
        if (e.state.m) tg(e.state.m, true);
    } else {
        go('h', true);
    }
};

history.replaceState({ w: 'h', m: '' }, '');
sfx();

const c1 = document.getElementById('c1');
const x1 = c1.getContext('2d');
let im = null;
let cl = 64;
let rw = 64;
let cs = 6;
let pl = [];
let nm = [];
let pm = [];
let sn = 1;
let ct = 'b';
let md = false;

document.getElementById('ii').onchange = function(e) {
    const f = e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = function(ev) {
        const g = new Image();
        g.onload = function() {
            im = g;
            document.getElementById('eh').classList.add('hid');
            c1.classList.remove('hid');
            bld();
        };
        g.src = ev.target.result;
    };
    r.readAsDataURL(f);
};

function bld() {
    if (!im) return;
    cl = Number(document.getElementById('gs').value);
    rw = Math.max(16, Math.round(cl * (im.height / im.width)));

    const sm = document.createElement('canvas');
    sm.width = cl;
    sm.height = rw;
    const sx = sm.getContext('2d');
    sx.drawImage(im, 0, 0, cl, rw);
    const d = sx.getImageData(0, 0, cl, rw).data;

    pl = [];
    nm = [];
    pm = [];
    let k = 0;

    for (let y = 0; y < rw; y++) {
        const rn = [];
        const rp = [];
        for (let x = 0; x < cl; x++) {
            const r = Math.min(255, Math.round(d[k] / 64) * 64);
            const g = Math.min(255, Math.round(d[k + 1] / 64) * 64);
            const b = Math.min(255, Math.round(d[k + 2] / 64) * 64);
            k = k + 4;

            const s = 'rgb(' + r + ',' + g + ',' + b + ')';
            let i = pl.indexOf(s);
            if (i === -1) {
                pl.push(s);
                i = pl.length - 1;
            }
            rn.push(i + 1);
            rp.push(false);
        }
        nm.push(rn);
        pm.push(rp);
    }

    cs = Math.max(1, Math.floor(420 / cl));
    sn = 1;
    document.getElementById('zt').textContent = cs + ' px';
    rpl();
    prg();
    drw();
}
function drw() {
    if (!im) return;
    c1.width = cl * cs;
    c1.height = rw * cs;

    for (let y = 0; y < rw; y++) {
        for (let x = 0; x < cl; x++) {
            const v = nm[y][x];
            if (pm[y][x]) {
                x1.fillStyle = pl[v - 1];
            } else if (v === sn) {
                x1.fillStyle = '#dcdcdc';
            } else {
                x1.fillStyle = '#ffffff';
            }
            x1.fillRect(x * cs, y * cs, cs, cs);

            if (!pm[y][x] && cs >= 10) {
                x1.fillStyle = '#333333';
                x1.font = Math.floor(cs * 0.55) + 'px Courier New';
                x1.textAlign = 'center';
                x1.textBaseline = 'middle';
                x1.fillText(v, x * cs + cs / 2, y * cs + cs / 2);
            }
        }
    }

    if (cs >= 6) {
        x1.strokeStyle = '#cccccc';
        x1.lineWidth = 0.5;
        x1.beginPath();
        for (let x = 0; x <= cl; x++) {
            x1.moveTo(x * cs, 0);
            x1.lineTo(x * cs, c1.height);
        }
        for (let y = 0; y <= rw; y++) {
            x1.moveTo(0, y * cs);
            x1.lineTo(c1.width, y * cs);
        }
        x1.stroke();
    }
}

function zm(d) {
    if (!im) return;
    cs = Math.min(24, Math.max(1, cs + d));
    document.getElementById('zt').textContent = cs + ' px';
    drw();
}

function tl(t) {
    ct = t;
    document.getElementById('tB').classList.toggle('at', t === 'b');
    document.getElementById('tM').classList.toggle('at', t === 'm');
}

function rpl() {
    const b = document.getElementById('pb');
    b.innerHTML = '';
    for (let i = 0; i < pl.length; i++) {
        const bt = document.createElement('button');
        bt.className = (sn === i + 1) ? 'clb act' : 'clb';
        bt.style.backgroundColor = pl[i];
        bt.textContent = i + 1;
        bt.onclick = function() {
            sn = i + 1;
            rpl();
            drw();
        };
        b.appendChild(bt);
    }
}

function pnt(e) {
    if (!im) return;
    const rc = c1.getBoundingClientRect();
    const x = Math.floor((e.clientX - rc.left) / cs);
    const y = Math.floor((e.clientY - rc.top) / cs);
    if (x < 0 || x >= cl || y < 0 || y >= rw) return;

    if (ct === 'm') {
        for (let dy = -5; dy <= 5; dy++) {
            for (let dx = -5; dx <= 5; dx++) {
                if (dx * dx + dy * dy <= 25 && x + dx >= 0 && x + dx < cl && y + dy >= 0 && y + dy < rw) {
                    pm[y + dy][x + dx] = true;
                }
            }
        }
    } else if (nm[y][x] === sn) {
        pm[y][x] = true;
    }
    prg();
    drw();
}

c1.onmousedown = function(e) {
    md = true;
    pnt(e);
};

c1.onmousemove = function(e) {
    if (md && ct === 'b') pnt(e);
};

window.onmouseup = function() {
    md = false;
};

function prg() {
    if (!im) return;
    let cnt = 0;
    for (let y = 0; y < rw; y++) {
        for (let x = 0; x < cl; x++) {
            if (pm[y][x]) cnt++;
        }
    }
    document.getElementById('pt').textContent = Math.round((cnt / (rw * cl)) * 100) + '%';
}

function fll() {
    if (!im) return;
    for (let y = 0; y < rw; y++) {
        for (let x = 0; x < cl; x++) {
            pm[y][x] = true;
        }
    }
    prg();
    drw();
}

function odm() {
    if (!im) return;
    document.getElementById('scIn').value = '';
    tg('dm');
}

function dl() {
    const s = document.getElementById('scIn').value.trim().slice(0, 20);
    tg('dm');

    const sc = Math.max(1, Math.ceil(256 / Math.min(cl, rw)));
    const ec = document.createElement('canvas');
    ec.width = cl * sc;
    ec.height = rw * sc;
    const ex = ec.getContext('2d');

    for (let y = 0; y < rw; y++) {
        for (let x = 0; x < cl; x++) {
            const v = nm[y][x];
            ex.fillStyle = pm[y][x] ? pl[v - 1] : '#ffffff';
            ex.fillRect(x * sc, y * sc, sc, sc);
        }
    }

    ec.toBlob(function(bl) {
        const fb = new Blob([bl, '###SECRET:' + s + '###'], { type: 'image/png' });
        const a = document.createElement('a');
        a.download = 'arthub-art.png';
        a.href = URL.createObjectURL(fb);
        a.click();
    }, 'image/png');
}

function rd(inp) {
    const f = inp.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = function(ev) {
        const txt = ev.target.result;
        const b = document.getElementById('db');
        const t = document.getElementById('dt');
        b.classList.remove('hid');

        const p1 = txt.indexOf('###SECRET:');
        const p2 = txt.lastIndexOf('###');

        if (p1 !== -1 && p2 > p1 + 10) {
            t.style.color = '#007a33';
            t.textContent = txt.slice(p1 + 10, p2);
        } else {
            t.style.color = '#cc0000';
            t.textContent = 'Секретный код не найден.';
        }
    };
    r.readAsText(f);
}

const c2 = document.getElementById('c2');
const x2 = c2.getContext('2d');
const uk = document.createElement('canvas');
uk.width = 400;
uk.height = 400;
const ux = uk.getContext('2d');

let dk = false;
let lx = 0;
let ly = 0;
let kc = '#cc0000';

function pk(col, bt) {
    kc = col;
    const bs = document.querySelectorAll('.pk');
    for (let i = 0; i < bs.length; i++) bs[i].classList.remove('act');
    bt.classList.add('act');
}

function chgL() {
    x2.clearRect(0, 0, 400, 400);
    const n = Number(document.getElementById('rc').value);
    x2.strokeStyle = '#e0e0e0';
    x2.lineWidth = 1;
    for (let i = 0; i < n; i++) {
        const a = (Math.PI * 2 / n) * i;
        x2.beginPath();
        x2.moveTo(200, 200);
        x2.lineTo(200 + Math.cos(a) * 200, 200 + Math.sin(a) * 200);
        x2.stroke();
    }
    x2.drawImage(uk, 0, 0);
}

function clr() {
    ux.clearRect(0, 0, 400, 400);
    chgL();
}

c2.onmousedown = function(e) {
    dk = true;
    const rc = c2.getBoundingClientRect();
    lx = e.clientX - rc.left - 200;
    ly = e.clientY - rc.top - 200;
};

window.onmouseup = function() {
    dk = false;
};

c2.onmousemove = function(e) {
    if (!dk) return;
    const rc = c2.getBoundingClientRect();
    const x = e.clientX - rc.left - 200;
    const y = e.clientY - rc.top - 200;
    const n = Number(document.getElementById('rc').value);
    ux.strokeStyle = kc;
    ux.lineWidth = 3;
    ux.lineCap = 'round';

    for (let i = 0; i < n; i++) {
        const a = (Math.PI * 2 / n) * i;
        ux.beginPath();
        ux.moveTo(lx * Math.cos(a) - ly * Math.sin(a) + 200, lx * Math.sin(a) + ly * Math.cos(a) + 200);
        ux.lineTo(x * Math.cos(a) - y * Math.sin(a) + 200, x * Math.sin(a) + y * Math.cos(a) + 200);
        ux.stroke();
    }
    chgL();
    lx = x;
    ly = y;
};

clr();
