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
        notary: {
            title: 'Notary Office Management System',
            stack: 'NFS-e issuing and control of clients, licenses and readjustments',
            tags: ['C#', 'WPF', 'XAML', 'SQL Server', 'Entity Framework 6', 'LINQ', 'ADO.NET', 'XML', 'REST API', 'JSON', 'Digital certificates', 'DPAPI', 'ClosedXML'],
            what: 'A desktop system for the notary-office segment, developed in two separate modules to keep the work organized. ' +
                'Module 1 prepares, signs and issues service invoices (NFS-e) through the national API, with no manual typing of the many fields a tax document needs. ' +
                'Module 2 manages clients, software licenses and backup plans, and applies the annual price readjustment. ' +
                'Together they cut mistakes, rework and the time spent on tasks that used to be manual.',
            steps: [
                { group: 'Module 1 · NFS-e issuing' },
                ['The data comes from the system itself.', 'The module reads each office\'s registration and financial data from SQL Server (Entity Framework 6), so nobody retypes provider, customer, address, CNPJ/CPF, services and amounts.'],
                ['The tax document builds itself.', 'It generates the DPS XML dynamically, already filled in with that data.'],
                ['Signed with a digital certificate.', 'The XML is signed with an A1 digital certificate before it is sent.'],
                ['The certificate password stays protected.', 'The password is encrypted with Windows DPAPI, so it is not saved as plain text.'],
                ['Talking to the national API.', 'The module sends the document to the national NFS-e API (REST and JSON) and reads the answer.'],
                ['Every invoice has a status.', 'Invoices can be registered, searched and updated, and followed as pending, issued, canceled or error.'],
                ['Inside the system the office already uses.', 'The screens are WPF, added to the existing system and designed to be quick and simple to operate.'],
                { group: 'Module 2 · Clients, licenses and readjustments' },
                ['From manual control to a database.', 'Contracts, licenses and backup plans were controlled by hand. Now they live in organized tables with register, edit, delete and history.'],
                ['Licenses and backup plans.', 'Licenses are controlled by system, with quantity, values and the date of hiring or addendum. Backup plans have their own values and dates.'],
                ['Annual readjustment, automatic.', 'The percentage is calculated and applied to licenses and to backups separately, each with its own history and calendar.'],
                ['Nothing gets lost.', 'Every readjustment saves the old value, the new value, the percentage and the date. If something is wrong, it can be undone.'],
                ['Warnings for pending clients.', 'The main list shows with a visual alert which clients still need a readjustment.'],
                ['Excel reports.', 'One spreadsheet per client, organized by readjustment, with quantities, previous values, applied readjustment and new values (ClosedXML).'],
                ['Rescuing old data.', 'Commercial information was stored as free text in a notes field. I wrote a migration that reads that text and turns it into data in the new tables.'],
                ['Safe saving.', 'Entity Framework, LINQ queries, transactions and relationships between entities keep the data consistent and the system easy to maintain.'],
                ['A clear financial summary.', 'The system adds up the amounts per system, licenses, backup and the total monthly fee.']
            ],
            images: [
                { src: IMG + 'notary-cover.svg', alt: 'Two modules side by side: NFS-e issuing with invoice statuses, and licenses with readjusted values', caption: 'The two modules of the system.' },
                { src: IMG + 'notary-nfse-flow.svg', alt: 'Flow from office data to DPS XML, digital signature, national API and invoice status', caption: 'Module 1: from the database to an issued invoice.' },
                { src: IMG + 'notary-readjust.svg', alt: 'Steps of the annual readjustment: find pending clients, apply the percentage, save history, Excel report', caption: 'Module 2: how the annual readjustment works.' },
                { src: IMG + 'notary-migration.svg', alt: 'Free-text notes being converted into licenses, backup plans and readjustment history tables', caption: 'Module 2: old notes become organized tables.' }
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

    /* ---------- Language (English / Portuguese-BR) ---------- */
    var LANG_KEY = 'portfolio-lang';
    var PT = (window.I18N && window.I18N.pt) || { strings: {}, projects: {} };
    var lang = 'en';
    var textOrig = new WeakMap();
    var attrOrig = new WeakMap();
    var origTitle = document.title;
    var metaDesc = document.querySelector('meta[name="description"]');
    var origDesc = metaDesc ? metaDesc.getAttribute('content') : '';

    // translates a string made in script.js (English is the key)
    function T(s) {
        return lang === 'pt' && PT.strings[s] ? PT.strings[s] : s;
    }

    function norm(s) { return s.replace(/\s+/g, ' ').trim(); }

    function applyLang() {
        var pt = lang === 'pt';
        var nodes = [];
        var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        var n;
        while ((n = walker.nextNode())) nodes.push(n);

        nodes.forEach(function (node) {
            var par = node.parentElement;
            // [data-dyn] = filled by script.js in the right language on its own
            if (!par || par.closest('script, style, [data-dyn]')) return;
            var orig = textOrig.get(node);
            if (orig === undefined) { orig = node.nodeValue; textOrig.set(node, orig); }
            var key = norm(orig);
            if (!key) return;
            if (pt && PT.strings[key]) {
                node.nodeValue = orig.match(/^\s*/)[0] + PT.strings[key] + orig.match(/\s*$/)[0];
            } else {
                node.nodeValue = orig;
            }
        });

        Array.prototype.forEach.call(document.querySelectorAll('[alt], [aria-label], [placeholder]'), function (elm) {
            if (elm.closest('[data-dyn]')) return;
            var saved = attrOrig.get(elm);
            if (!saved) { saved = {}; attrOrig.set(elm, saved); }
            ['alt', 'aria-label', 'placeholder'].forEach(function (a) {
                if (!elm.hasAttribute(a)) return;
                if (saved[a] === undefined) saved[a] = elm.getAttribute(a);
                var key = norm(saved[a]);
                elm.setAttribute(a, pt && PT.strings[key] ? PT.strings[key] : saved[a]);
            });
        });

        document.title = pt && PT.strings[norm(origTitle)] ? PT.strings[norm(origTitle)] : origTitle;
        if (metaDesc) metaDesc.setAttribute('content', pt && PT.strings[norm(origDesc)] ? PT.strings[norm(origDesc)] : origDesc);
        document.documentElement.lang = pt ? 'pt-BR' : 'en';
        Array.prototype.forEach.call(document.querySelectorAll('[data-lang]'), function (b) {
            b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang));
        });
    }

    function setLang(l, save) {
        lang = l === 'pt' ? 'pt' : 'en';
        var fb = document.getElementById('form-feedback');
        if (fb) fb.textContent = ''; // an old message would stay in the previous language
        applyLang();
        if (save) {
            try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* storage blocked: ignore */ }
        }
    }

    // project content in the current language
    function localized(key) {
        var base = PROJECTS[key];
        var tr = lang === 'pt' && PT.projects[key];
        if (!base || !tr) return base;
        return {
            title: tr.title || base.title,
            stack: tr.stack || base.stack,
            tags: base.tags,
            what: tr.what || base.what,
            steps: tr.steps || base.steps,
            images: base.images.map(function (im, i) {
                var t = tr.images && tr.images[i];
                return { src: im.src, alt: (t && t.alt) || im.alt, caption: (t && t.caption) || im.caption };
            })
        };
    }

    (function initLang() {
        var saved = null;
        try { saved = localStorage.getItem(LANG_KEY); } catch (e) { /* ignore */ }
        var first = saved === 'pt' || saved === 'en' ? saved : ((navigator.language || '').toLowerCase().indexOf('pt') === 0 ? 'pt' : 'en');
        setLang(first, false);
        document.addEventListener('click', function (e) {
            var b = e.target.closest('[data-lang]');
            if (b) setLang(b.getAttribute('data-lang'), true);
        });
    })();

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
            current = localized(key);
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
            var list = null;
            var newList = function () {
                list = el('ol', 'flex flex-col gap-gutter-md list-decimal pl-6 marker:text-dark-primary marker:font-label');
                steps.appendChild(list);
            };
            current.steps.forEach(function (s) {
                if (s.group) {
                    steps.appendChild(el('h5', 'font-label text-label-md text-dark-primary uppercase', s.group));
                    newList();
                    return;
                }
                if (!list) newList();
                var li = el('li', 'font-body text-body-md text-dark-on-surface-variant');
                li.appendChild(el('strong', 'font-semibold text-dark-on-surface', s[0]));
                li.appendChild(document.createTextNode(' ' + s[1]));
                list.appendChild(li);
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
                    b.setAttribute('aria-label', T('Show image') + ' ' + (k + 1));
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
            say(T('Sending...'), true);
            fetch(form.action, {
                method: 'POST',
                headers: { Accept: 'application/json' },
                body: new FormData(form)
            }).then(function (res) {
                return res.json().then(function (data) { return { ok: res.ok && data.success, data: data }; });
            }).then(function (r) {
                if (!r.ok) throw new Error('send failed');
                say(T('Message sent! I will reply soon.'), true);
                form.reset();
            }).catch(function () {
                say(T('Something went wrong. Please try again or message me on LinkedIn.'), false);
            }).then(function () {
                submitBtn.disabled = false;
            });
        });
    }
})();
