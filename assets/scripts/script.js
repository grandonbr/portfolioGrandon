
document.addEventListener('scroll', function() {
    let sections = document.querySelectorAll('section');
    let scrollPosition = document.documentElement.scrollTop || document.body.scrollTop;

    sections.forEach(section => {
        if (scrollPosition >= section.offsetTop - section.offsetHeight / 2 && scrollPosition < section.offsetTop + section.offsetHeight / 2) {
            let sectionId = section.getAttribute('id');
            history.replaceState(null, null, '#' + sectionId);
        }
    });
});

// if (window.matchMedia("(max-width: 768px)").matches) {
//     var prevScrollpos = window.pageYOffset;
//     window.onscroll = function() {
//       var currentScrollPos = window.pageYOffset;
//       var menuSlide = document.getElementsByClassName("menu");
  
//       if (menuSlide.length > 0) {
//         if (prevScrollpos > currentScrollPos) {
//           menuSlide[0].style.top = "0";
//         } else {
//           menuSlide[0].style.top = "-138px";
//         }
//       }
  
//       prevScrollpos = currentScrollPos;
//     }
//   }

/* ---------- Project details modal ---------- */
(function () {
    var IMG = 'assets/Images/projects/';

    // Content of each project. To add a new one: add an entry here and a card with data-project="key" in index.html.
    var PROJECTS = {
        ocr: {
            title: 'Document OCR System',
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
        }
    };

    document.addEventListener('DOMContentLoaded', function () {
        var dlg = document.getElementById('projectModal');
        if (!dlg || typeof dlg.showModal !== 'function') return;

        var imgEl = document.getElementById('pmImage');
        var capEl = document.getElementById('pmCaption');
        var thumbsEl = document.getElementById('pmThumbs');
        var current = null;
        var index = 0;
        var lastTrigger = null;

        function el(tag, text, cls) {
            var n = document.createElement(tag);
            if (text) n.textContent = text;
            if (cls) n.className = cls;
            return n;
        }

        function show(i) {
            var list = current.images;
            index = (i + list.length) % list.length;
            imgEl.src = list[index].src;
            imgEl.alt = list[index].alt;
            capEl.textContent = (index + 1) + ' / ' + list.length + ' - ' + list[index].caption;
            Array.prototype.forEach.call(thumbsEl.children, function (b, k) {
                b.setAttribute('aria-current', k === index ? 'true' : 'false');
            });
        }

        function open(key, trigger) {
            current = PROJECTS[key];
            if (!current) return;
            lastTrigger = trigger;

            document.getElementById('pmTitle').textContent = current.title;
            document.getElementById('pmWhat').textContent = current.what;

            var tags = document.getElementById('pmTags');
            tags.textContent = '';
            current.tags.forEach(function (t) { tags.appendChild(el('li', t)); });

            var steps = document.getElementById('pmSteps');
            steps.textContent = '';
            current.steps.forEach(function (s) {
                var li = el('li');
                li.appendChild(el('strong', s[0]));
                li.appendChild(document.createTextNode(' ' + s[1]));
                steps.appendChild(li);
            });

            thumbsEl.textContent = '';
            current.images.forEach(function (im, k) {
                var b = el('button', '', 'pmThumb');
                b.type = 'button';
                b.setAttribute('aria-label', 'Show image ' + (k + 1));
                var t = document.createElement('img');
                t.src = im.src;
                t.alt = '';
                b.appendChild(t);
                b.addEventListener('click', function () { show(k); });
                thumbsEl.appendChild(b);
            });

            show(0);
            dlg.querySelector('.pmBody').scrollTop = 0;
            document.body.classList.add('pmLock');
            dlg.showModal();
        }

        dlg.querySelector('.pmClose').addEventListener('click', function () { dlg.close(); });
        dlg.querySelector('.pmPrev').addEventListener('click', function () { show(index - 1); });
        dlg.querySelector('.pmNext').addEventListener('click', function () { show(index + 1); });

        // click on the dark area outside the box closes it
        dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });

        dlg.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowLeft') { show(index - 1); }
            else if (e.key === 'ArrowRight') { show(index + 1); }
        });

        // also runs when the user presses Esc
        dlg.addEventListener('close', function () {
            document.body.classList.remove('pmLock');
            if (lastTrigger) lastTrigger.focus();
        });

        Array.prototype.forEach.call(document.querySelectorAll('.projectCard'), function (card) {
            card.addEventListener('click', function () { open(card.getAttribute('data-project'), card); });
            card.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    open(card.getAttribute('data-project'), card);
                }
            });
        });
    });
})();