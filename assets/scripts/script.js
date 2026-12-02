(function () {
    'use strict';

    var IMG = 'assets/Images/projects/';

    /* Content of the project windows. To add one: add an entry here, a card with data-project="key"
       and a button with data-open="key" in index.html, then run "npm run build:css" if you use new classes. */
    var PROJECTS = {
        ocr: {
            title: 'Document OCR System',
            stack: 'Automated registration for notary offices',
            tags: ['VB.NET', 'ASP.NET Core', 'SQL Server', 'Azure Document Intelligence', 'RapidOCR (ONNX)'],
            what: 'When a customer is registered at a notary office, every field used to be typed by hand. ' +
                'This system reads a photo or scan of the document (ID with photo, proof of residence) and fills in ' +
                'the registration form: name, ID number, birth date and more. If it is not sure about a field, ' +
                'it highlights it so a person can confirm.',
            steps: [
                ['The registration screen sends the document.', 'The desktop system (VB.NET) gets a new OCR window where the user picks the document image.'],
                ['Teaching the OCR what matters.', 'Ready-made models only found a few fields, like name and birth date. So I trained a custom model in Azure Document Intelligence with sample documents to find the fields the registration really needs.'],
                ['A trust score for every field.', 'Each field comes back with a confidence score. High score: filled automatically. Low score: the user confirms or fixes it.'],
                ['Many documents in one window.', 'ID with photo, proof of residence and others. Switching the type does not lose what was already read, and one button applies everything to the registration.'],
                ['Keeping the cost under control.', 'Azure charges per page, so I built a small API (ASP.NET Core, SQL Server, Entity Framework Core). Each client has its own key, monthly page limit and usage log.'],
                ['Faster and local.', 'To cut cloud cost and wait time, the OCR can run on each office\'s own server with a lighter engine (RapidOCR, ONNX). In my tests it took about 3 to 4 seconds per image, against about 15 seconds with the earlier engine (PaddleOCR). Usage is reported so billing is per use.']
            ],
            images: [
                { src: IMG + 'ocr-cover.svg', alt: 'A scanned ID document whose fields are filled into a registration form, with a confidence score for each field', caption: 'The document is read and its fields go into the form.' },
                { src: IMG + 'ocr-flow.svg', alt: 'Flow from the registration screen to the OCR, then to fields with confidence, then auto-fill or user confirmation', caption: 'From the registration screen to the filled form.' },
                { src: IMG + 'ocr-usage.svg', alt: 'Bars showing pages used per office against the monthly limit', caption: 'Usage and limits for each office.' }
            ]
        },
        chatbot: {
            title: 'Chatbot Platform',
            stack: 'AI customer support for WhatsApp',
            tags: ['AI agents', 'WhatsApp', 'Integrations', 'AETHER AI'],
            what: 'An online platform where a business can create a chatbot or an AI agent, connect it to WhatsApp ' +
                'and other tools, and let it answer customers. The first focus is notary offices.',
            steps: [
                ['Studying the market first.', 'Before building, I compared NicoChat, ManyChat and n8n to decide which features and plan types make sense.'],
                ['Everything in one place.', 'Chatbots, AI agents, integrations and WhatsApp live in the same platform, so the customer does not need many tools.'],
                ['One simple way to charge.', 'The only metric is AI messages: one AI reply counts as one message. The customer understands what is being paid for, and the cost follows real usage.'],
                ['Plans that grow with the customer.', 'A Free plan with 100 messages per month to try it, paid plans (Starter, Pro, Business) with more messages, and Enterprise on request.'],
                ['Testing without spending.', 'The testing phase was planned to cost R$ 0.00.']
            ],
            images: [
                { src: IMG + 'chatbot-cover.svg', alt: 'A chat window where an AI agent answers a customer, with channel and integration labels around it', caption: 'A customer talks to the AI agent.' },
                { src: IMG + 'chatbot-flow.svg', alt: 'Flow from the customer message to the AI agent, integrations and the reply', caption: 'What happens when a customer writes.' },
                { src: IMG + 'chatbot-plans.svg', alt: 'Five plan tiers from Free to Enterprise', caption: 'Plans grow with AI messages.' }
            ]
        },
        corrida: {
            title: 'Corrida Olímpica',
            stack: 'University game design project',
            tags: ['Construct 2', 'JavaScript', 'Game Design'],
            what: 'My first game, made at university. It is an infinite runner created in Construct 2 for the ' +
                'Olympic Games, using a little JavaScript and Game Design concepts.',
            steps: [],
            images: [
                { src: 'assets/Images/CorridaOlimpica.png', alt: 'Wallpaper of the game Corrida Olímpica, with two characters running', caption: 'Wallpaper of the game.' }
            ]
        }
    };

    function el(tag, className, text) {
        var n = document.createElement(tag);
        if (className) n.className = className;
        if (text) n.textContent = text;
        return n;
    }

    /* ---------- Mobile menu ---------- */
    var menuBtn = document.getElementById('mobile-menu-btn');
    var menu = document.getElementById('mobile-menu');
    if (menuBtn && menu) {
        var setMenu = function (open) {
            menu.classList.toggle('hidden', !open);
            menuBtn.setAttribute('aria-expanded', String(open));
        };
        menuBtn.addEventListener('click', function () {
            setMenu(menu.classList.contains('hidden'));
        });
        menu.addEventListener('click', function (e) {
            if (e.target.closest('a')) setMenu(false);
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && !menu.classList.contains('hidden')) {
                setMenu(false);
                menuBtn.focus();
            }
        });
    }

    /* ---------- Scroll to top button ---------- */
    var topBtn = document.getElementById('scroll-top-btn');
    if (topBtn) {
        window.addEventListener('scroll', function () {
            var show = window.scrollY > 360;
            topBtn.classList.toggle('hidden', !show);
            topBtn.classList.toggle('inline-flex', show);
        }, { passive: true });
        topBtn.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* ---------- Highlight the current section in the menu ---------- */
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('a[data-nav]'));
    if (navLinks.length && 'IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                navLinks.forEach(function (a) {
                    var on = a.getAttribute('href') === '#' + entry.target.id;
                    if (on) a.setAttribute('aria-current', 'true');
                    else a.removeAttribute('aria-current');
                });
            });
        }, { rootMargin: '-40% 0px -55% 0px' });
        ['intro', 'projects', 'about', 'contact'].forEach(function (id) {
            var s = document.getElementById(id);
            if (s) observer.observe(s);
        });
    }

    /* ---------- Project details window ---------- */
    var dlg = document.getElementById('projectModal');
    if (dlg && typeof dlg.showModal === 'function') {
        var imgEl = document.getElementById('pmImage');
        var capEl = document.getElementById('pmCaption');
        var thumbsEl = document.getElementById('pmThumbs');
        var prevBtn = document.getElementById('pmPrev');
        var nextBtn = document.getElementById('pmNext');
        var current = null;
        var index = 0;
        var lastTrigger = null;

        var show = function (i) {
            var list = current.images;
            index = (i + list.length) % list.length;
            imgEl.src = list[index].src;
            imgEl.alt = list[index].alt;
            capEl.textContent = (list.length > 1 ? (index + 1) + ' / ' + list.length + ' · ' : '') + list[index].caption;
            Array.prototype.forEach.call(thumbsEl.children, function (b, k) {
                b.setAttribute('aria-current', k === index ? 'true' : 'false');
            });
        };

        var open = function (key, trigger) {
            current = PROJECTS[key];
            if (!current) return;
            lastTrigger = trigger;

            document.getElementById('pmTitle').textContent = current.title;
            document.getElementById('pmStack').textContent = current.stack;
            document.getElementById('pmWhat').textContent = current.what;

            var tags = document.getElementById('pmTags');
            tags.textContent = '';
            current.tags.forEach(function (t) {
                tags.appendChild(el('li', 'inline-flex items-center px-3 py-1.5 rounded-full bg-dark-surface-container text-dark-on-surface border border-dark-surface-container-highest font-label text-label-md', t));
            });

            var steps = document.getElementById('pmSteps');
            steps.textContent = '';
            current.steps.forEach(function (s) {
                var li = el('li', 'font-body text-body-md text-dark-on-surface-variant');
                li.appendChild(el('strong', 'font-semibold text-dark-on-surface', s[0]));
                li.appendChild(document.createTextNode(' ' + s[1]));
                steps.appendChild(li);
            });
            document.getElementById('pmHow').classList.toggle('hidden', current.steps.length === 0);

            var many = current.images.length > 1;
            prevBtn.classList.toggle('hidden', !many);
            nextBtn.classList.toggle('hidden', !many);
            thumbsEl.classList.toggle('hidden', !many);
            thumbsEl.textContent = '';
            if (many) {
                current.images.forEach(function (im, k) {
                    var b = el('button', 'w-24 shrink-0 overflow-hidden rounded border border-dark-surface-container-highest opacity-60 aria-[current=true]:opacity-100 aria-[current=true]:border-dark-primary hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary');
                    b.type = 'button';
                    b.setAttribute('aria-label', 'Show image ' + (k + 1));
                    var t = el('img', 'block w-full aspect-[2/1] object-cover');
                    t.src = im.src;
                    t.alt = '';
                    b.appendChild(t);
                    b.addEventListener('click', function () { show(k); });
                    thumbsEl.appendChild(b);
                });
            }

            show(0);
            document.getElementById('pmBody').scrollTop = 0;
            document.body.classList.add('overflow-hidden');
            dlg.showModal();
        };

        dlg.querySelector('[data-close]').addEventListener('click', function () { dlg.close(); });
        prevBtn.addEventListener('click', function () { show(index - 1); });
        nextBtn.addEventListener('click', function () { show(index + 1); });

        // a click on the dark area outside the window closes it
        dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });

        dlg.addEventListener('keydown', function (e) {
            if (!current || current.images.length < 2) return;
            if (e.key === 'ArrowLeft') show(index - 1);
            else if (e.key === 'ArrowRight') show(index + 1);
        });

        // also runs when the user presses Esc
        dlg.addEventListener('close', function () {
            document.body.classList.remove('overflow-hidden');
            if (lastTrigger) lastTrigger.focus();
        });

        document.addEventListener('click', function (e) {
            var card = e.target.closest('[data-project]');
            if (!card || e.target.closest('a')) return;
            var btn = e.target.closest('button[data-open]');
            open(card.getAttribute('data-project'), btn || card.querySelector('button[data-open]') || card);
        });
    }

    /* ---------- Contact form ---------- */
    var form = document.getElementById('contact-form');
    var feedback = document.getElementById('form-feedback');
    var submitBtn = document.getElementById('contact-submit');
    if (form && feedback && submitBtn && window.fetch && window.FormData) {
        var say = function (text, ok) {
            feedback.textContent = text;
            feedback.classList.toggle('text-dark-tertiary', ok);
            feedback.classList.toggle('text-dark-error', !ok);
        };
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            submitBtn.disabled = true;
            say('Sending...', true);
            fetch(form.action, {
                method: 'POST',
                headers: { Accept: 'application/json' },
                body: new FormData(form)
            }).then(function (res) {
                return res.json().then(function (data) { return { ok: res.ok && data.success, data: data }; });
            }).then(function (r) {
                if (!r.ok) throw new Error('send failed');
                say('Message sent! I will reply soon.', true);
                form.reset();
            }).catch(function () {
                say('Something went wrong. Please try again or message me on LinkedIn.', false);
            }).then(function () {
                submitBtn.disabled = false;
            });
        });
    }
})();
