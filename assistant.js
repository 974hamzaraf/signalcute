/* SignalCut Assistant — bilingual EN/FR knowledge-grounded helper.
   Never exposes API keys, never invents facts outside the knowledge base. */
(function () {
  const CONTACT_EMAIL = 'd4structor.hd@gmail.com';
  const LINKS = {
    starter: 'https://whop.com/checkout/ch_SRS4BKKRlHNZuIr/',
    full: 'https://whop.com/checkout/ch_QDzEOOriVSOg50Q/',
    batch: 'https://whop.com/checkout/ch_TK37vht9jXZpL0P/',
    store: 'https://whop.com/signalcut-162e/',
    retainer: 'https://whop.com/checkout/ch_N2R5Egqh6eXprQf/',
    delivery: 'https://974hamzaraf.github.io/signalcute/delivery.html'
  };

  const KB = [
    {
      tags: 'retainer monthly subscription recurring 499 weekly ongoing retainer mensuel abonnement',
      q: 'Is there a monthly retainer?',
      a_en: 'Yes — the <strong>Monthly Creative Retainer ($499/month)</strong> gives you 4 weekly creative drops per month (20 fresh hooks + 5 new 9:16 scripts every week = 80 hooks + 20 scripts/month) for up to 3 product URLs, with competitor ad monitoring and white-label included. Cancel anytime.',
      a_fr: 'Oui — le <strong>Retainer Mensuel (499 $/mois)</strong> comprend 4 livraisons hebdomadaires par mois (20 nouveaux hooks + 5 scripts 9:16 par semaine, soit 80 hooks + 20 scripts/mois) pour jusqu'à 3 URL produit, veille concurrentielle et white-label inclus. Résiliable à tout moment.',
      cta: { label: 'Subscribe — $499/mo', url: 'https://whop.com/checkout/ch_N2R5Egqh6eXprQf/' }
    },
    {
      tags: '39 price cost starter cheap small trial budget how much tier prix combien essai',
      q: 'What is the $39 Starter Pack?',
      a_en: 'The <strong>Starter Pack ($39)</strong> is our low-risk trial for one product URL: competitor ad evidence, <strong>5 creative angles</strong>, <strong>20 hooks</strong> and <strong>2 ready-to-shoot 9:16 scripts</strong>, delivered as a PDF within <strong>12 hours</strong>.',
      a_fr: 'Le <strong>Starter Pack (39 $)</strong> permet de tester le service sur une URL produit : preuves de pubs concurrentes, <strong>5 angles créatifs</strong>, <strong>20 hooks</strong> et <strong>2 scripts 9:16 prêts à tourner</strong>, livrés en PDF sous <strong>12 heures</strong>.',
      links: [{ t: 'Order Starter — $39', href: LINKS.starter }]
    },
    {
      tags: '149 full pack complete custom price deliverables scripts angles hooks complet',
      q: 'What do I get in the $149 Full Pack?',
      a_en: 'The <strong>Full Pack ($149)</strong> includes: full competitor ad teardown from Meta Ad Library, <strong>5 angles, 20 hooks, 5 complete 9:16 video ad scripts</strong> and a kill/scale testing roadmap. Delivered within <strong>24 hours</strong>.',
      a_fr: 'Le <strong>Pack Complet (149 $)</strong> comprend : analyse des pubs concurrentes actives (Meta Ad Library), <strong>5 angles, 20 hooks, 5 scripts vidéo 9:16 complets</strong> et un plan de test A/B. Livraison sous <strong>24 heures</strong>.',
      links: [{ t: 'Order Full Pack — $149', href: LINKS.full }]
    },
    {
      tags: '349 agency batch white label client bulk reseller branding logo 15 scripts 3 packs agence marque blanche',
      q: 'Tell me about the Agency White-Label Batch ($349).',
      a_en: 'The <strong>Agency Batch ($349)</strong> gives you either <strong>3 full client packs</strong> (3 brands) <strong>OR 15 custom video scripts</strong>, in <strong>white-label format</strong> (no SignalCut branding) within <strong>48 hours</strong>.',
      a_fr: 'Le <strong>Batch Agence (349 $)</strong> comprend au choix <strong>3 packs clients complets</strong> (3 marques) <strong>OU 15 scripts vidéo</strong>, livrés en <strong>marque blanche</strong> (sans le nom SignalCut) sous <strong>48 heures</strong>.',
      links: [{ t: 'Order Agency Batch — $349', href: LINKS.batch }]
    },
    {
      tags: 'when delivery time fast turnaround how long hours days 12 24 48 deadline receive delai livraison quand long temps',
      q: 'How fast is delivery?',
      a_en: 'Delivery windows start once we receive your product URL: <strong>12 hours</strong> for Starter ($39), <strong>24 hours</strong> for Full Pack ($149) and <strong>48 hours</strong> for Agency Batch ($349). Delivered by email as a PDF.',
      a_fr: 'Les délais démarrent dès réception de votre URL produit : <strong>12 h</strong> pour le Starter (39 $), <strong>24 h</strong> pour le Pack Complet (149 $) et <strong>48 h</strong> pour le Batch Agence (349 $). Envoi par email en PDF.'
    },
    {
      tags: 'submit product link url after paying checkout how do i send where url field instructions envoyer lien apres paiement',
      q: 'How do I submit my product URL after paying?',
      a_en: 'Two ways: paste your product URL into the <strong>product URL field at checkout</strong>, or use our post-purchase form linked on your confirmation page. Delivery goes to your checkout email.',
      a_fr: 'Deux options : collez votre lien produit dans le <strong>champ prévu au moment du paiement</strong>, ou utilisez le formulaire de livraison accessible juste après l’achat. Le PDF arrive sur votre email de commande.',
      links: [{ t: 'Open post-purchase form', href: LINKS.delivery }]
    },
    {
      tags: 'refund money back late missed deadline guarantee return policy cancel unhappy remboursement garantie retard rembourser',
      q: 'What is your refund policy?',
      a_en: 'We have an <strong>on-time delivery guarantee</strong>: if we do not deliver within the stated window (12h, 24h or 48h from receiving your URL), you get a <strong>100% refund</strong> via Whop. Just email us your Whop order ID.',
      a_fr: 'Nous garantissons le <strong>respect du délai annoncé</strong> : si la livraison dépasse 12 h, 24 h ou 48 h à compter de la réception de votre URL, vous êtes <strong>100 % remboursé</strong> via Whop (envoyez-nous simplement votre numéro de commande par email).'
    },
    {
      tags: 'crypto usdt usdc bitcoin eth wallet pay payment method paypal card credit visa monero crypto paiement',
      q: 'Can I pay with crypto (USDT/USDC)?',
      a_en: 'Yes. Standard checkout is <strong>credit card on Whop (USD)</strong>. For <strong>USDT or USDC</strong>, email us with the pack you want and we will confirm our wallet address before you send anything.',
      a_fr: 'Oui. Le paiement standard se fait par <strong>carte bancaire via Whop (en USD)</strong>. Pour payer en <strong>USDT ou USDC</strong>, écrivez-nous l’offre souhaitée par email et nous vous communiquerons l’adresse de wallet.',
      links: [{ t: 'Email for crypto payment', href: 'mailto:' + CONTACT_EMAIL + '?subject=Crypto%20payment%20for%20SignalCut' }]
    },
    {
      tags: 'free sample pdf download example see quality before buying evidence case study gratuit exemple echantillon essayer',
      q: 'Can I see examples before buying?',
      a_en: 'Yes — no email required. Download <strong>3 complete sample PDF packs</strong> for free and watch <strong>6 rendered 9:16 concept videos</strong> right on this page. You can also use the free hook generator and copy 10 free hooks.',
      a_fr: 'Oui, sans inscription : téléchargez <strong>3 packs PDF complets gratuits</strong> et regardez les <strong>6 vidéos de démonstration 9:16</strong> sur cette page. Vous pouvez aussi tester le générateur gratuit de hooks en collant votre lien produit.',
      links: [
        { t: 'Petlibro PDF', href: 'demos/SignalCut_Creative_Pack_petlibro.pdf' },
        { t: 'Medicube PDF', href: 'demos/SignalCut_Creative_Pack_medicube.pdf' },
        { t: 'Solawave PDF', href: 'demos/SignalCut_Creative_Pack_solawave.pdf' }
      ]
    },
    {
      tags: 'real client testimonials reviews fake case studies petlibro medicube solawave affiliated proof avis clients vrai faux',
      q: 'Are the sample packs from real paying clients?',
      a_en: 'Honest answer: <strong>no</strong>. Our Petlibro, Medicube and Solawave packs are independent <strong>spec concepts</strong> we built from public product data and the public Meta Ad Library to prove our format and research depth. We never use fake testimonials.',
      a_fr: 'Réponse honnête : <strong>non</strong>. Les packs Petlibro, Medicube et Solawave sont des <strong>démonstrations indépendantes</strong> réalisées à partir de données publiques et de la Meta Ad Library pour prouver notre méthode. Aucun faux avis client.'
    },
    {
      tags: 'guarantee roas results sales viral conversions ctr cpa performance promise garantie ventes resultats',
      q: 'Do you guarantee ROAS or sales results?',
      a_en: 'No — run from anyone promising ROAS from hooks alone. Results depend on ad spend, targeting and your landing page. We guarantee <strong>real competitor ad evidence, sharp scripts and on-time delivery</strong>.',
      a_fr: 'Non — méfiez-vous de quiconque promet un ROAS garanti. Les résultats dépendent du budget pub, du ciblage et de votre page de vente. Ce que nous garantissons : <strong>de vraies preuves publicitaires, des scripts solides et le respect des délais</strong>.'
    },
    {
      tags: 'data source meta ad library facebook instagram tiktok data research sources scraping days active longevity donnees source',
      q: 'Where does your research data come from?',
      a_en: 'From <strong>real active competitor ads in the public Meta Ad Library (US)</strong> (start dates and days-active signals) plus verified specs and prices on <strong>your live product page</strong>.',
      a_fr: 'À partir des <strong>publicités actives réelles dans la Meta Ad Library (US)</strong> (dates de mise en ligne et durée de diffusion) et des caractéristiques/prix vérifiés sur <strong>votre page produit</strong>.'
    },
    {
      tags: 'affiliate commission 25% partner referral link earn money promotion collaborator affiliation commission parrainage gagner',
      q: 'How does the 25% affiliate program work?',
      a_en: 'Whop’s affiliate program is enabled on all 3 products at <strong>25% commission</strong>: <strong>$9.75</strong> per Starter Pack, <strong>$37.25</strong> per Full Pack and <strong>$87.25</strong> per Agency Batch. Apply on our Whop store.',
      a_fr: 'Le programme d’affiliation est activé à <strong>25 % de commission</strong> sur les 3 offres : <strong>9,75 $</strong> par Starter, <strong>37,25 $</strong> par Pack Complet et <strong>87,25 $</strong> par Batch Agence. Inscrivez-vous depuis notre boutique Whop.',
      links: [{ t: 'Open Whop store', href: LINKS.store }]
    },
    {
      tags: 'revision changes edit modify wrong information correction redo fix missing modifier correction erreur retouche',
      q: 'What if a deliverable has a mistake or is missing something?',
      a_en: 'If anything promised is missing or incorrect in your PDF (wrong script count, missing angles), email us and <strong>we will fix it free of charge</strong>.',
      a_fr: 'Si un élément promis manque ou contient une erreur dans votre PDF, contactez-nous : <strong>nous corrigeons gratuitement</strong>.'
    },
    {
      tags: 'language french english francais anglais format pdf mp4 video script delivered what format langue',
      q: 'What format and language are deliverables in?',
      a_en: 'Deliverables are <strong>PDF reports in English</strong> (ready for US ad audiences and creators). French-language scripts can be requested by email before ordering.',
      a_fr: 'Les livrables sont des <strong>PDF en anglais</strong> (adaptés au marché US). Des scripts en français peuvent être demandés par email avant commande.'
    },
    {
      tags: 'niche vertical industry skincare beauty pet supplement fashion shopify dropshipping saas ecommerce who for niche',
      q: 'What niches or products do you work with?',
      a_en: 'Best fit: <strong>ecommerce & DTC product URLs</strong> — beauty, skincare, pet tech, home gadgets, wellness accessories, lifestyle products with a clear product page.',
      a_fr: 'Idéal pour les <strong>produits e-commerce / marques DTC</strong> : beauté, soins, accessoires pour animaux, gadgets maison, bien-être, lifestyle — tout produit avec une page de vente claire.'
    },
    {
      tags: 'monthly subscription recurring retainer abonnement mensuel recurrent every month weekly',
      q: 'Do you offer a monthly subscription?',
      a_en: 'Yes — for ongoing needs, our <strong>Monthly Creative Retainer</strong> on Whop gives you fresh angles and scripts every week on a recurring subscription, and you can cancel anytime from your Whop account.',
      a_fr: 'Oui — nous proposons un <strong>abonnement mensuel créatif</strong> sur Whop pour recevoir de nouveaux angles et scripts chaque semaine, annulable à tout moment depuis votre compte Whop.',
      links: [{ t: 'See Whop store offers', href: LINKS.store }]
    },
    {
      tags: 'human real person talk speak contact support email phone call team someone live humain parler contact support',
      q: 'Can I talk to a real person?',
      a_en: 'Yes — email us directly at d4structor.hd@gmail.com with your question or product URL and you will get a real reply.',
      a_fr: 'Oui — écrivez-nous directement à d4structor.hd@gmail.com avec votre question ou votre lien produit, vous recevrez une vraie réponse.',
      links: [{ t: 'Email the team', href: 'mailto:' + CONTACT_EMAIL + '?subject=Question%20about%20SignalCut' }]
    }
  ];

  const STOP = new Set(['the', 'a', 'an', 'to', 'of', 'for', 'in', 'on', 'and', 'or', 'is', 'are', 'can', 'i', 'you', 'my', 'me', 'do', 'how', 'what', 'if', 'it', 'that', 'this', 'be', 'with', 'get', 'have', 'does', 'much', 'le', 'la', 'les', 'de', 'du', 'des', 'un', 'une', 'est', 'je', 'tu', 'vous', 'pour', 'sur', 'dans', 'et', 'ou', 'que', 'quoi', 'comment', 'combien', 'quel', 'quelle']);
  function tokens(s) {
    return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9$\s]/g, ' ').split(/\s+/).filter(w => w.length > 1 && !STOP.has(w));
  }

  function findAnswer(query) {
    const isFr = /[éèêàçù]|(combien|prix|livraison|rembours|gratuit|bonjour|salut|merci|pourquoi|quelle|est-ce|payer|abonnement|marque blanche|délai)/i.test(query);
    const lang = isFr ? 'fr' : 'en';
    const q = query.toLowerCase();
    const qt = tokens(query);
    let best = null, bestScore = 0;
    for (const item of KB) {
      const itemTokens = tokens(item.q + ' ' + item.tags).concat(item.tags.split(' '));
      let score = 0;
      for (const w of qt) {
        if (itemTokens.includes(w)) score += 3;
        else if (w.length >= 4 && itemTokens.some(t => t.startsWith(w) || w.startsWith(t))) score += 1.5;
      }
      for (const phrase of ['39', '149', '349', 'refund', 'rembours', 'crypto', 'usdt', 'usdc', 'affiliate', 'affiliation', 'free', 'gratuit', 'roas', 'white', 'label', 'submit', 'url', 'monthly', 'abonnement']) {
        if (q.includes(phrase) && item.tags.includes(phrase)) score += 4;
      }
      if (score > bestScore) { bestScore = score; best = item; }
    }
    if (/https?:\/\/\S+/i.test(query)) {
      return {
        a: lang === 'fr'
          ? 'J’ai bien reçu votre lien. Essayez d’abord le <strong>générateur gratuit de hooks</strong> en haut de la page (collez cette URL pour obtenir des angles immédiatement), ou commandez un pack complet basé sur les pubs concurrentes réelles.'
          : 'Got your link! Try the <strong>free hook generator</strong> higher on this page for instant angles, or order a full pack built from real competitor ads in that niche.',
        links: [{ t: lang === 'fr' ? 'Générer des hooks gratuits' : 'Open free hook generator', href: '#hook-generator' }, { t: lang === 'fr' ? 'Essai à 39 $' : 'Try Starter — $39', href: LINKS.starter }]
      };
    }
    if (best && bestScore >= 4.5) {
      return { a: lang === 'fr' ? best.a_fr : best.a_en, links: best.links || [] };
    }
    return { lang, unknown: true };
  }

  function mailtoFor(text, lang) {
    const subj = lang === 'fr' ? 'Question sur SignalCut' : 'Question about SignalCut';
    return 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(text + '\n\n');
  }

  const css = `
  #sc-chat-launcher {
    position: fixed; right: 22px; bottom: 22px; z-index: 9999;
    display: flex; align-items: center; gap: 10px;
    background: #151412; color: #F5F2EA; border: 1.5px solid #151412;
    padding: 14px 20px; border-radius: 999px; cursor: pointer;
    font-family: 'Inter', system-ui, sans-serif; font-size: 14px; font-weight: 600;
    box-shadow: 0 14px 32px rgba(20, 19, 17, .28); transition: transform .18s ease, background .18s;
  }
  #sc-chat-launcher:hover { background: #D9361E; border-color: #D9361E; transform: translateY(-2px); }
  #sc-chat-launcher svg { width: 20px; height: 20px; }
  #sc-chat-panel {
    position: fixed; right: 22px; bottom: 88px; z-index: 9999;
    width: min(392px, calc(100vw - 28px)); height: min(560px, calc(100vh - 120px));
    background: #F5F2EA; color: #151412; border: 1.5px solid #151412; border-radius: 14px;
    box-shadow: 0 26px 60px rgba(20, 19, 17, .28); display: none; flex-direction: column; overflow: hidden;
    font-family: 'Inter', system-ui, sans-serif;
  }
  #sc-chat-panel.open { display: flex; animation: scChatIn .22s cubic-bezier(.16,1,.3,1); }
  @keyframes scChatIn { from { opacity: 0; transform: translateY(14px) scale(.98); } to { opacity: 1; transform: translateY(0) scale(1); } }
  .sc-chat-head { background: #151412; color: #F5F2EA; padding: 15px 18px; display: flex; justify-content: space-between; align-items: center; }
  .sc-chat-head strong { font-size: 15px; display: block; }
  .sc-chat-head small { color: #ABA69C; font-size: 11.5px; font-weight: 400; }
  .sc-close { background: transparent; border: none; color: #F5F2EA; font-size: 22px; cursor: pointer; line-height: 1; padding: 2px 6px; }
  .sc-msgs { flex: 1; overflow-y: auto; padding: 16px; display: flex; flex-direction: column; gap: 12px; }
  .sc-msg { max-width: 88%; padding: 11px 14px; border-radius: 10px; font-size: 13.8px; line-height: 1.52; }
  .sc-msg.bot { background: #FFFFFF; border: 1px solid rgba(21,20,18,.14); align-self: flex-start; }
  .sc-msg.user { background: #151412; color: #F5F2EA; align-self: flex-end; }
  .sc-msg .sc-links { display: flex; flex-wrap: wrap; gap: 7px; margin-top: 10px; }
  .sc-msg .sc-links a {
    display: inline-block; padding: 6px 10px; border: 1px solid #151412; border-radius: 5px;
    font-size: 12px; font-weight: 600; color: #151412; text-decoration: none; background: #F5F2EA;
  }
  .sc-msg .sc-links a:hover { background: #151412; color: #F5F2EA; }
  .sc-quick { padding: 8px 12px; display: flex; gap: 7px; overflow-x: auto; border-top: 1px solid rgba(21,20,18,.12); background: #ECE7DC; }
  .sc-quick button {
    white-space: nowrap; background: #F5F2EA; border: 1px solid rgba(21,20,18,.25); border-radius: 999px;
    padding: 6px 11px; font-size: 12px; font-weight: 500; color: #151412; cursor: pointer;
  }
  .sc-quick button:hover { background: #151412; color: #F5F2EA; }
  .sc-input { display: flex; gap: 8px; padding: 11px; border-top: 1.5px solid #151412; background: #FCFBF7; }
  .sc-input input { flex: 1; border: 1px solid rgba(21,20,18,.25); border-radius: 6px; padding: 10px 12px; font-size: 13.5px; background: #fff; color: #151412; outline: none; }
  .sc-input input:focus { border-color: #D9361E; }
  .sc-input button { background: #D9361E; color: #fff; border: 1.5px solid #D9361E; border-radius: 6px; padding: 0 15px; font-weight: 600; font-size: 13px; cursor: pointer; }
  .sc-typing span { display: inline-block; width: 6px; height: 6px; border-radius: 50%; background: #67635B; margin: 0 2px; animation: scBounce 1s infinite; }
  .sc-typing span:nth-child(2) { animation-delay: .15s; }
  .sc-typing span:nth-child(3) { animation-delay: .3s; }
  @keyframes scBounce { 0%, 60%, 100% { transform: translateY(0); } 30% { transform: translateY(-4px); } }
  `;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  const launcher = document.createElement('button');
  launcher.id = 'sc-chat-launcher';
  launcher.type = 'button';
  launcher.setAttribute('aria-label', 'Open SignalCut assistant');
  launcher.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/></svg><span>Ask SignalCut</span>`;

  const panel = document.createElement('div');
  panel.id = 'sc-chat-panel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'SignalCut AI assistant');
  panel.innerHTML = `
    <div class="sc-chat-head">
      <div><strong>SignalCut Assistant</strong><small>EN / FR · Offres, délais, prix & remboursements</small></div>
      <button class="sc-close" type="button" aria-label="Close assistant">&times;</button>
    </div>
    <div class="sc-msgs" id="scMsgs"></div>
    <div class="sc-quick" id="scQuick"></div>
    <form class="sc-input" id="scForm">
      <input id="scInput" type="text" placeholder="Ask a question (EN/FR) or paste a URL…" autocomplete="off" aria-label="Type your question">
      <button type="submit">Send</button>
    </form>
  `;
  document.body.appendChild(launcher);
  document.body.appendChild(panel);

  const msgs = panel.querySelector('#scMsgs');
  const input = panel.querySelector('#scInput');
  let greeted = false;

  function addMsg(html, who, links) {
    const div = document.createElement('div');
    div.className = 'sc-msg ' + who;
    div.innerHTML = html;
    if (links && links.length) {
      const lw = document.createElement('div');
      lw.className = 'sc-links';
      links.forEach(l => {
        const a = document.createElement('a');
        a.href = l.href;
        a.textContent = l.t;
        if (!l.href.startsWith('mailto:') && !l.href.startsWith('#')) { a.target = '_blank'; a.rel = 'noopener'; }
        lw.appendChild(a);
      });
      div.appendChild(lw);
    }
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
    return div;
  }

  function setQuickChips() {
    const chips = ['What is in the $39 pack?', 'Delivery time?', 'Pay with USDT?', 'Refund policy', 'Prix et livraison ?'];
    const q = panel.querySelector('#scQuick');
    q.innerHTML = '';
    chips.forEach(c => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = c;
      b.addEventListener('click', () => ask(c));
      q.appendChild(b);
    });
  }

  function ask(text) {
    const clean = (text || '').trim();
    if (!clean) return;
    addMsg(clean.replace(/</g, '&lt;'), 'user');
    const typing = document.createElement('div');
    typing.className = 'sc-msg bot sc-typing';
    typing.innerHTML = '<span></span><span></span><span></span>';
    msgs.appendChild(typing);
    msgs.scrollTop = msgs.scrollHeight;

    setTimeout(() => {
      typing.remove();
      const found = findAnswer(clean);
      if (found && !found.unknown) {
        addMsg(found.a, 'bot', found.links);
      } else {
        const lang = (found && found.lang) || 'en';
        addMsg(
          lang === 'fr'
            ? "Je préfère ne pas inventer une réponse sur ce point. Cliquez ci-dessous pour envoyer directement votre question à notre équipe par email — réponse humaine garantie."
            : "I'd rather not guess on that — click below to send your exact question straight to our inbox and get a real reply by email.",
          'bot',
          [{ t: lang === 'fr' ? 'Envoyer cette question par email →' : 'Send this question by email →', href: mailtoFor(clean, lang) }, { t: lang === 'fr' ? 'Voir les offres' : 'Browse offers', href: '#pricing' }]
        );
      }
    }, 360);
  }

  function toggle(open) {
    const isOpen = open !== undefined ? open : !panel.classList.contains('open');
    panel.classList.toggle('open', isOpen);
    if (isOpen && !greeted) {
      greeted = true;
      addMsg("Hi! I'm the <strong>SignalCut Assistant</strong> (EN/FR). Ask me anything about prices, delivery times, crypto payments, white-label batches or refunds — or paste your product URL.", 'bot');
      setQuickChips();
    }
    if (isOpen) setTimeout(() => input.focus(), 80);
  }

  launcher.addEventListener('click', () => toggle());
  panel.querySelector('.sc-close').addEventListener('click', () => toggle(false));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false); });
  panel.querySelector('#scForm').addEventListener('submit', e => {
    e.preventDefault();
    const v = input.value;
    input.value = '';
    ask(v);
  });
})();
