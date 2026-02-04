// GTM Parameter Helper - Chrome Extension v4.0
// Nabizi parametry a promenne z dataLayer pri vyplnovani poli v GTM

const platformConfig = {
  'GA4': {
    color: '#4285f4',
    params: [
      'page_location', 'page_referrer', 'page_title', 'language',
      'screen_resolution', 'client_id', 'session_id', 'user_id',
      'content_group', 'content_type', 'content_id',
      'item_id', 'item_name', 'item_category', 'item_brand', 'item_variant',
      'price', 'quantity', 'currency', 'value', 'transaction_id',
      'affiliation', 'coupon', 'shipping', 'tax',
      'method', 'search_term', 'creative_name', 'creative_slot', 'promotion_id', 'promotion_name',
      'phone_number', 'email', 'page_url', 'form_id', 'form_name'
    ],
    variables: [
      '{{Click URL}}', '{{Click Text}}', '{{Click ID}}', '{{Click Classes}}',
      '{{Page URL}}', '{{Page Path}}', '{{Page Hostname}}',
      '{{Referrer}}', '{{Event}}', '{{Container ID}}'
    ]
  },
  'Facebook': {
    color: '#1877f2',
    params: [
      'content_name', 'content_category', 'content_ids', 'content_type',
      'value', 'currency', 'num_items', 'search_string', 'contents',
      'status', 'registration_method', 'predicted_ltv'
    ],
    variables: [
      '{{Click URL}}', '{{Click Text}}', '{{Page URL}}', '{{Page Path}}'
    ]
  },
  'Google Ads': {
    color: '#34a853',
    params: [
      'send_to', 'value', 'currency', 'transaction_id',
      'event_callback', 'event_timeout',
      'aw_merchant_id', 'aw_feed_country', 'aw_feed_language',
      'items', 'discount', 'new_customer'
    ],
    variables: [
      '{{Click URL}}', '{{Page URL}}', '{{Conversion ID}}'
    ]
  }
};

// Shoptet dataLayer promenne
const shoptetVariables = [
  // Transakce
  '{{transactionId}}',
  '{{transactionTotal}}',
  '{{transactionProducts}}',
  '{{transactionTax}}',
  '{{transactionShipping}}',
  '{{transactionPaymentType}}',
  '{{transactionCurrency}}',
  // Shoptet objekt
  '{{shoptet.currency}}',
  '{{shoptet.pageType}}',
  '{{shoptet.projectId}}',
  // Ecommerce
  '{{ecommerce.currencyCode}}',
  '{{ecommerce.detail}}',
  '{{ecommerce.detail.0.id}}',
  '{{ecommerce.detail.0.name}}',
  '{{ecommerce.detail.0.price}}',
  '{{ecommerce.add}}',
  '{{ecommerce.add.0.id}}',
  '{{ecommerce.add.0.name}}',
  '{{ecommerce.add.0.price}}',
  '{{ecommerce.checkout.products}}',
  '{{ecommerce.checkout.actionField.revenue}}',
  // Facebook pixel
  '{{fb_view_content_content_type}}',
  '{{fb_add_to_cart_content_ids}}',
  '{{fb_add_to_cart_value}}',
  '{{fb_add_to_cart_content_name}}',
  '{{fb_add_to_cart_currency}}',
  '{{value}}',
  '{{currency}}',
  '{{items}}'
];

// Sablony udalosti s navody
const eventTemplates = {
  'GA4': [
    {
      name: 'click_to_call',
      triggerGuide: {
        title: 'Pravidlo: click_to_call',
        steps: [
          'Vytvoř nové pravidlo',
          'Název: <code>click_to_call</code>',
          'Typ pravidla: <code>Kliknutí - Pouze odkazy</code>',
          'Zaškrtni: <code>Čekat na značky 1000</code>',
          'Vybrat: <code>Některá kliknutí na odkazy</code>',
          'Podmínka: <code>Click URL</code> - <code>odpovídá regulárnímu výrazu .*</code>',
          'Regex: <code>^tel:</code>'
        ],
        regex: '^tel:'
      },
      tagGuide: {
        title: 'Značka: click_to_call',
        steps: [
          'Vytvoř nové pravidlo',
          'Název: <code>GA-click_to_call</code>',
          'Typ pravidla: <code>Kliknutí - Pouze odkazy</code>',
          'Zaškrtni: <code>Čekat na značky 1000</code>',
          'Vybrat: <code>Některá kliknutí na odkazy</code>',
          'Podmínka: <code>Click URL</code> - <code>odpovídá regulárnímu výrazu .*</code>',
          'Toto pravidlo se spouští při Click URL odpovídá regulárnímu výrazu: <code>^(tel):</code>'
        ],
      }
    },
    {
      name: 'click_to_email',
      triggerGuide: {
        title: 'Pravidlo: click_to_email',
        steps: [
          'Vytvoř nové pravidlo',
          'Název: <code>click_to_email</code>',
          'Typ pravidla: <code>Pouze odkazy</code>',
          'Zaškrtni: <code>Čekat na značky</code>',
          'Vybrat: <code>Některá kliknutí na odkazy</code>',
          'Podmínka: <code>Click URL</code> - <code>odpovídá regulárnímu výrazu .*</code>',
          'Toto pravidlo se spouští při Click URL odpovídá regulárnímu výrazu: <code>^(mailto):</code>'
        ],
        regex: '^mailto:'
      },
      tagGuide: {
        title: 'Značka: click_to_email',
        steps: [
          'Vytvoř novou značku typu <code>Google Analytics: událost GA4</code>, případně FB/ADS',
          'Název: <code>GA-click_to_email</code>',
          'ID měření: vyber svou GA4 konfiguraci',
          'Název události: <code>click_to_email</code>',
          'Přidej parametr: <code>email</code> = <code>{{Click Text}}</code>',
          'Přidej parametr: <code>page_URL</code> = <code>{{Page URL}}</code>',
          'Pravidlo: vyber <code>GA4-click_to_email</code>'
        ]
      }
    },
    {
      name: 'send_form (shopea.cz web)',
      triggerGuide: {
        title: 'Pravidlo: send_form',
        steps: [
          'Vytvoř nové pravidlo',
          'Název: <code>GA4-send_form</code>',
          'Typ pravidla: <code>Zobrazení stránky</code> (lze ale využít i událost DL)',
          'Toto pravidlo se spouští při: <code>Page URL obsahuje URL děkovací stránky/code> např.dekujeme-formular-3'
        ]
      },
      tagGuide: {
        title: 'Značka: send_form',
        steps: [
          'Vytvoř novou značku typu <code>Google Analytics: událost GA4</code>/FB/Ads',
          'Název: <code>GA4-form_submit</code> (Ads/FB)',
          'ID měření: vyber svou GA4 konfiguraci',
          'Název události: <code>send_form</code>',
          'Pravidlo: vyber <code>send_form</code>'
        ]
      }
    },
    {
      name: 'scroll_depth',
      triggerGuide: {
        title: 'Pravidlo: scroll_depth',
        steps: [
          'Vytvoř nové pravidlo',
          'Název: <code>Scroll 20 %</code>',
          'Typ pravidla: <code>Hloubka posunu</code>',
          'Vybrat: <code>Hloubka svislého posunu</code>',
          'Procenta: <code>20</code>',
          'Vybrat: <code>Všechny stránky</code> nebo nastav podmínku',
          'Vytvoř další nové pravidlo',
          'Název: <code>Timer 60 s</code>',
          'Typ pravidla: <code>Časovač</code>',
          'Název události: <code>gtm.timer</code>',
          'Interval: <code>60000</code>',
          'Vytvoř nové pravidlo Timer + Scroll a typ pravidla: <code>Skupina praviel</code> a vyber nová pravidla'
        ]
      },
      tagGuide: {
        title: 'Značka: scroll_depth',
        steps: [
          'Vytvoř novou značku typu <code>Gogle Analytics - událost GA4</code>',
          'Název: <code>GA-Scroll 20 %, Timer 60 s/code>',
          'ID měření: vyber svou GA4 konfiguraci',
          'Název události: <code>scroll20-60s</code>',
          'Pravidlo: vyber <code>GA4-scroll_depth</code>'
        ]
      }
    }
  ],
  'Facebook': [
    {
      name: 'click to call',
      triggerGuide: {
        title: 'Pravidlo: click_to_call',
        steps: [
          'Vytvoř nové pravidlo',
          'Název: <code>click_to_call</code>',
          'Typ pravidla: <code>Kliknutí - Pouze odkazy</code>',
          'Zaškrtni: <code>Čekat na značky 1000</code>',
          'Vybrat: <code>Některá kliknutí na odkazy</code>',
          'Podmínka: <code>Click URL</code> - <code>odpovídá regulárnímu výrazu .*</code>',
          'Regex: <code>^tel:</code>'
        ],
      },
      tagGuide: {
        title: 'FB-click_to_call',
        steps: [
          'Vytvoř novou značku typu <code>Facebook Pixel</code>',
          'Název: <code>FB-click_to_call</code>',
          'Event Name: Custom <code>ClickPhone</code>',
          'Nebo použij Facebook Pixel šablonu z galerie',
          'Pravidlo: vyber <code>click_to_Call</code>'
        ]
      }
    },
    {
      name: 'Lead',
      triggerGuide: {
        title: 'Pravidlo: Lead (shopea.cz web)',
        steps: [
          'Vytvoř nové pravidlo',
          'Název: <code>send_form</code>',
          'Typ pravidla: <code>Zobrazení stránky</code> (lze ale využít i událost DL)',
          'Toto pravidlo se spouští při: <code>Page URL obsahuje URL děkovací stránky/code> např.dekujeme-formular-3'
        ]
      },
      tagGuide: {
        title: 'Značka: Lead',
        steps: [
          'Vytvoř novou značku typu <code>Facebook Pixel</code>',
          'Název: <code>FB-Lead</code>',
          'Event Name: Standart: <code>Lead</code>',
          'Pravidlo: vyber <code>send_form</code>'
        ]
      }
    },
    {
      name: 'Meta Pixel',
      triggerGuide: {
        title: 'Pravidlo: All pages',
        steps: [
          'Vyber pravidlo: Zobrazení stránky All pages',
        ]
      },
      tagGuide: {
        title: 'Značka: Meta Pixel',
        steps: [
          'Vytvoř novou značku typu <code>Facebook Pixel</code>',
          'Název: <code>FB-Meta Pixel</code>',
          'Kód: vložit ID číslo',
          'Event Name: Standart - PageView ',
          'Pravidlo: vyber <code>All Pages</code>'
        ]
      }
    }
  ],
  'Google Ads': [
    {
      name: 'Conversion',
      triggerGuide: {
        title: 'Pravidlo: Conversion',
        steps: [
          'Vytvoř nové pravidlo',
          'Název: <code>Ads-Conversion</code>',
          'Typ pravidla závisí na typu konverze:',
          '- Nákup: <code>Vlastní událost</code> = purchase',
          '- Formulář: <code>Odeslání formuláře</code>',
          '- Klik: <code>Kliknutí na odkaz</code>'
        ]
      },
      tagGuide: {
        title: 'Značka: Conversion',
        steps: [
          'Vytvoř novou značku typu <code>Google Ads: Sledování konverzí</code>',
          'Název: <code>Ads-Conversion</code>',
          'ID konverze: z Google Ads účtu',
          'Štítek konverze: z Google Ads účtu',
          'Hodnota konverze: proměnná s hodnotou',
          'Pravidlo: vyber příslušné pravidlo'
        ]
      }
    },
    {
      name: 'Remarketing',
      triggerGuide: {
        title: 'Pravidlo: Remarketing',
        steps: [
          'Vytvoř nové pravidlo',
          'Název: <code>Ads-Remarketing</code>',
          'Typ pravidla: <code>Zobrazení stránky</code>',
          'Vybrat: <code>Všechny stránky</code>'
        ]
      },
      tagGuide: {
        title: 'Značka: Remarketing',
        steps: [
          'Vytvoř novou značku typu <code>Google Ads: Remarketing</code>',
          'Název: <code>Ads-Remarketing</code>',
          'ID konverze: z Google Ads účtu',
          'Pravidlo: vyber <code>Ads-Remarketing</code> nebo All Pages'
        ]
      }
    }
  ]
};

let currentPlatform = 'GA4';
let isInitialized = false;
let openGuideModals = []; // Pro sledovani otevrenych napoved

// Funkce pro drag & drop
function makeDraggable(element, handleSelector = null) {
  let isDragging = false;
  let startX, startY, initialX, initialY;

  const handle = handleSelector ? element.querySelector(handleSelector) : element;
  if (!handle) return;

  handle.style.cursor = 'move';

  handle.addEventListener('mousedown', (e) => {
    // Ignorovat kliknuti na tlacitka
    if (e.target.tagName === 'BUTTON' || e.target.closest('button')) return;

    isDragging = true;
    startX = e.clientX;
    startY = e.clientY;

    const rect = element.getBoundingClientRect();
    initialX = rect.left;
    initialY = rect.top;

    // Prepnout na position pomocí left/top misto right
    element.style.right = 'auto';
    element.style.bottom = 'auto';
    element.style.left = initialX + 'px';
    element.style.top = initialY + 'px';

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);

    e.preventDefault();
  });

  function onMouseMove(e) {
    if (!isDragging) return;

    const deltaX = e.clientX - startX;
    const deltaY = e.clientY - startY;

    let newX = initialX + deltaX;
    let newY = initialY + deltaY;

    // Povolit pretazeni kamkoliv (i mimo viewport pro vice obrazovek)
    // Pouze zabranit uplnemu zmizeni - nechat alespon 50px viditelnych
    const rect = element.getBoundingClientRect();
    newX = Math.max(-rect.width + 50, newX);
    newY = Math.max(-rect.height + 50, newY);

    element.style.left = newX + 'px';
    element.style.top = newY + 'px';
  }

  function onMouseUp() {
    isDragging = false;
    document.removeEventListener('mousemove', onMouseMove);
    document.removeEventListener('mouseup', onMouseUp);
  }
}

// Vytvoreni hlavniho UI panelu
function createMainPanel() {
  if (document.getElementById('gtm-helper-panel')) return;

  const panel = document.createElement('div');
  panel.id = 'gtm-helper-panel';

  function renderPanel() {
    const templates = eventTemplates[currentPlatform] || [];
    panel.innerHTML = `
      <div class="gtm-helper-header">
        <span class="gtm-helper-title">GTM Helper</span>
        <button class="gtm-helper-toggle" title="Minimalizovat">−</button>
      </div>
      <div class="gtm-helper-content">
        <div class="gtm-helper-section-title">Platforma</div>
        <div class="gtm-helper-platform-select">
          ${Object.keys(platformConfig).map(p => `
            <button class="gtm-helper-platform-btn ${p === currentPlatform ? 'active' : ''}"
                    data-platform="${p}"
                    style="--platform-color: ${platformConfig[p].color}">
              ${p}
            </button>
          `).join('')}
        </div>

        <div class="gtm-helper-section-title">Šablony událostí</div>
        <div class="gtm-helper-templates">
          ${templates.map((t, i) => `
            <div class="gtm-helper-template-row">
              <span class="gtm-helper-template-name">${t.name}</span>
              <button class="gtm-helper-btn-trigger" data-template="${i}" data-type="trigger">⚡ Pravidlo</button>
              <button class="gtm-helper-btn-tag" data-template="${i}" data-type="tag">🏷️ Značka</button>
            </div>
          `).join('')}
        </div>

        <div class="gtm-helper-info">
          Klikni do pole parametru<br>
          pro zobrazení nabídky
        </div>
      </div>
    `;

    attachPanelListeners();
  }

  function attachPanelListeners() {
    // Toggle minimalizace
    panel.querySelector('.gtm-helper-toggle').addEventListener('click', () => {
      panel.classList.toggle('minimized');
      panel.querySelector('.gtm-helper-toggle').textContent =
        panel.classList.contains('minimized') ? '+' : '−';
    });

    // Vyber platformy
    panel.querySelectorAll('.gtm-helper-platform-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        currentPlatform = btn.dataset.platform;
        renderPanel();
      });
    });

    // Tlacitka sablon
    panel.querySelectorAll('.gtm-helper-btn-trigger, .gtm-helper-btn-tag').forEach(btn => {
      btn.addEventListener('click', () => {
        const templateIndex = parseInt(btn.dataset.template);
        const type = btn.dataset.type;
        const template = eventTemplates[currentPlatform][templateIndex];

        if (type === 'trigger') {
          showGuideModal(template.triggerGuide);
        } else {
          showGuideModal(template.tagGuide);
        }
      });
    });
  }

  document.body.appendChild(panel);
  renderPanel();

  // Pridat drag & drop na hlavni panel
  makeDraggable(panel, '.gtm-helper-header');
}

// Zobrazeni plovouciho okna s navodem (zustane otevrene, lze pretahovat)
function showGuideModal(guide) {
  // Vytvorit unikatni ID pro modal
  const modalId = 'gtm-guide-' + Date.now();

  const modal = document.createElement('div');
  modal.className = 'gtm-helper-guide-panel';
  modal.id = modalId;

  // Pozice - kaskadovite odsazeni podle poctu otevrenych modalu
  const offset = openGuideModals.length * 30;
  modal.style.top = (100 + offset) + 'px';
  modal.style.left = (100 + offset) + 'px';

  modal.innerHTML = `
    <div class="gtm-helper-guide-header">
      <span class="gtm-helper-guide-title">${guide.title}</span>
      <button class="gtm-helper-guide-close" title="Zavřít">×</button>
    </div>
    <div class="gtm-helper-guide-body">
      <ol>
        ${guide.steps.map(step => `<li>${step}</li>`).join('')}
      </ol>
      ${guide.regex ? `
        <button class="gtm-helper-copy-regex" data-regex="${guide.regex}">
          📋 Kopírovat regex: ${guide.regex}
        </button>
      ` : ''}
    </div>
  `;

  document.body.appendChild(modal);
  openGuideModals.push(modalId);

  // Pridat drag & drop
  makeDraggable(modal, '.gtm-helper-guide-header');

  // Event listener pro zavreni
  modal.querySelector('.gtm-helper-guide-close').addEventListener('click', () => {
    modal.remove();
    openGuideModals = openGuideModals.filter(id => id !== modalId);
  });

  // Kopirovani regexu
  const copyBtn = modal.querySelector('.gtm-helper-copy-regex');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(copyBtn.dataset.regex).then(() => {
        copyBtn.textContent = '✓ Zkopírováno!';
        setTimeout(() => {
          copyBtn.textContent = `📋 Kopírovat regex: ${copyBtn.dataset.regex}`;
        }, 2000);
      });
    });
  }

  // Kliknuti na modal ho prenese dopredu
  modal.addEventListener('mousedown', () => {
    // Zvysit z-index tohoto modalu
    document.querySelectorAll('.gtm-helper-guide-panel').forEach(m => {
      m.style.zIndex = '99999998';
    });
    modal.style.zIndex = '99999999';
  });
}

// Vytvoreni dropdown menu s parametry a promennymi
function createParamDropdown(input, isValueField = false) {
  removeExistingDropdowns();

  const rect = input.getBoundingClientRect();
  const dropdown = document.createElement('div');
  dropdown.className = 'gtm-helper-dropdown';
  dropdown.style.top = `${rect.bottom + window.scrollY + 4}px`;
  dropdown.style.left = `${rect.left + window.scrollX}px`;
  dropdown.style.minWidth = `${Math.max(rect.width, 280)}px`;

  const config = platformConfig[currentPlatform];

  if (isValueField) {
    // Pro Value pole - nabidnout promenne GTM + Shoptet dataLayer
    dropdown.innerHTML = `
      <div class="gtm-helper-dropdown-header">Proměnné</div>
      <input type="text" class="gtm-helper-search" placeholder="Hledat proměnnou...">
      <div class="gtm-helper-param-list"></div>
    `;

    const list = dropdown.querySelector('.gtm-helper-param-list');
    const searchInput = dropdown.querySelector('.gtm-helper-search');

    // Spojit GTM promenne a Shoptet promenne
    const allVariables = [...config.variables, ...shoptetVariables];
    // Odstranit duplicity
    const uniqueVariables = [...new Set(allVariables)];

    function renderVariables(filter = '') {
      list.innerHTML = '';
      const filtered = uniqueVariables.filter(v => v.toLowerCase().includes(filter.toLowerCase()));

      if (filtered.length === 0) {
        list.innerHTML = '<div class="gtm-helper-no-results">Žádná proměnná nenalezena</div>';
        return;
      }

      // Rozdelit na GTM a Shoptet promenne
      const gtmVars = filtered.filter(v => config.variables.includes(v));
      const shoptetVars = filtered.filter(v => shoptetVariables.includes(v) && !config.variables.includes(v));

      if (gtmVars.length > 0) {
        const gtmHeader = document.createElement('div');
        gtmHeader.className = 'gtm-helper-group-header';
        gtmHeader.textContent = 'GTM Proměnné';
        list.appendChild(gtmHeader);

        gtmVars.forEach(variable => {
          const item = document.createElement('div');
          item.className = 'gtm-helper-param-item gtm-helper-variable-item';
          item.textContent = variable;
          item.addEventListener('click', (e) => {
            e.stopPropagation();
            setInputValue(input, variable);
            removeExistingDropdowns();
          });
          list.appendChild(item);
        });
      }

      if (shoptetVars.length > 0) {
        const shoptetHeader = document.createElement('div');
        shoptetHeader.className = 'gtm-helper-group-header';
        shoptetHeader.textContent = 'Shoptet DataLayer';
        list.appendChild(shoptetHeader);

        shoptetVars.forEach(variable => {
          const item = document.createElement('div');
          item.className = 'gtm-helper-param-item gtm-helper-shoptet-item';
          item.textContent = variable;
          item.addEventListener('click', (e) => {
            e.stopPropagation();
            setInputValue(input, variable);
            removeExistingDropdowns();
          });
          list.appendChild(item);
        });
      }
    }

    renderVariables();
    searchInput.addEventListener('input', () => renderVariables(searchInput.value));

  } else {
    // Pro Parameter pole - nabidnout parametry
    dropdown.innerHTML = `
      <div class="gtm-helper-dropdown-header">${currentPlatform} Parametry</div>
      <input type="text" class="gtm-helper-search" placeholder="Hledat parametr...">
      <div class="gtm-helper-param-list"></div>
    `;

    const list = dropdown.querySelector('.gtm-helper-param-list');
    const searchInput = dropdown.querySelector('.gtm-helper-search');
    const params = config.params;
    const color = config.color;

    function renderParams(filter = '') {
      list.innerHTML = '';
      const filtered = params.filter(p => p.toLowerCase().includes(filter.toLowerCase()));

      if (filtered.length === 0) {
        list.innerHTML = '<div class="gtm-helper-no-results">Žádný parametr nenalezen</div>';
        return;
      }

      filtered.forEach(param => {
        const item = document.createElement('div');
        item.className = 'gtm-helper-param-item';
        item.textContent = param;
        item.style.setProperty('--platform-color', color);
        item.addEventListener('click', (e) => {
          e.stopPropagation();
          setInputValue(input, param);
          removeExistingDropdowns();
        });
        list.appendChild(item);
      });
    }

    renderParams();
    searchInput.addEventListener('input', () => renderParams(searchInput.value));
  }

  // Zavreni pri kliku mimo
  setTimeout(() => {
    document.addEventListener('click', handleClickOutside);
  }, 100);

  document.body.appendChild(dropdown);
  dropdown.querySelector('.gtm-helper-search').focus();
}

function handleClickOutside(e) {
  const dropdown = document.querySelector('.gtm-helper-dropdown');
  if (dropdown && !dropdown.contains(e.target)) {
    removeExistingDropdowns();
  }
}

function removeExistingDropdowns() {
  document.querySelectorAll('.gtm-helper-dropdown').forEach(d => d.remove());
  document.removeEventListener('click', handleClickOutside);
}

// Nastaveni hodnoty inputu s Angular kompatibilitou
function setInputValue(input, value) {
  input.focus();

  const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
    window.HTMLInputElement.prototype, 'value'
  ).set;
  nativeInputValueSetter.call(input, value);

  input.dispatchEvent(new Event('input', { bubbles: true, cancelable: true }));
  input.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));
  input.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true }));
  input.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true }));

  setTimeout(() => {
    input.dispatchEvent(new Event('blur', { bubbles: true, cancelable: true }));
  }, 50);
}

// Zjistit jestli je input v tabulce parametru
function isInParameterTable(input) {
  const table = input.closest('.simple-table, [class*="parameter-table"], table');
  if (!table) return false;

  const tableParent = table.closest('[class*="section"], [class*="panel"], [class*="parameters"]');
  if (tableParent) {
    const parentText = tableParent.textContent;
    if (parentText.includes('Parametr události') || parentText.includes('Event Parameter') ||
        parentText.includes('User Properties') || parentText.includes('Uživatelské vlastnosti')) {
      return true;
    }
  }

  const headerRow = table.querySelector('.simple-table-row--header, thead tr, [class*="header"]');
  if (headerRow) {
    const headerText = headerRow.textContent.toLowerCase();
    if (headerText.includes('parametr') || headerText.includes('parameter') ||
        headerText.includes('hodnota') || headerText.includes('value')) {
      return true;
    }
  }

  const row = input.closest('tr, .simple-table-row');
  if (row) {
    const cells = row.querySelectorAll('td, .simple-table-row__cell:not(.simple-table-row__cell--header)');
    if (cells.length >= 2) {
      return true;
    }
  }

  return false;
}

// Zjistit jestli je input pro Value (druhy sloupec)
function isValueInput(input) {
  const cell = input.closest('td, .simple-table-row__cell, [class*="cell"]');
  if (cell) {
    const row = cell.closest('tr, .simple-table-row, [class*="row"]');
    if (row) {
      const cells = row.querySelectorAll('td, .simple-table-row__cell:not(.simple-table-row__cell--header)');
      if (cells) {
        const cellIndex = Array.from(cells).indexOf(cell);
        if (cellIndex === 1) return true;
      }
    }
  }

  const parent = input.closest('.simple-table-row__cell--cols3, [class*="parameter-row"], tr');
  if (parent) {
    const inputs = parent.querySelectorAll('input[type="text"]');
    const inputIndex = Array.from(inputs).indexOf(input);
    return inputIndex === 1;
  }

  return false;
}

// Zjistit jestli je input pole mimo tabulku parametru
function isOtherField(input) {
  if (isInParameterTable(input)) {
    return false;
  }
  return true;
}

// Zobrazit notifikaci
function showNotification(message, type = 'info') {
  const existing = document.querySelector('.gtm-helper-notification');
  if (existing) existing.remove();

  const notification = document.createElement('div');
  notification.className = `gtm-helper-notification gtm-helper-notification--${type}`;
  notification.textContent = message;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.classList.add('gtm-helper-notification--fade');
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Pridani click handleru na GTM input pole
function attachInputHandlers() {
  // Najdi vsechny text inputy na strance
  const allInputs = document.querySelectorAll('input[type="text"]');

  console.log('[GTM Helper] Nalezeno inputu:', allInputs.length);

  allInputs.forEach(input => {
    if (input.dataset.gtmHelperAttached) return;
    input.dataset.gtmHelperAttached = 'true';

    // Preskocit vyhledavaci pole
    const ariaLabel = input.getAttribute('aria-label') || '';
    const placeholder = input.placeholder || '';
    if (ariaLabel.toLowerCase().includes('search') ||
        ariaLabel.toLowerCase().includes('filter') ||
        placeholder.toLowerCase().includes('search') ||
        placeholder.toLowerCase().includes('hledat')) {
      return;
    }

    // Zjisti jestli je input v radku tabulky parametru GTM
    // GTM pouziva .simple-table-row pro radky parametru
    const row = input.closest('.simple-table-row, tr');
    if (!row) return;

    const inputsInRow = row.querySelectorAll('input[type="text"]');
    if (inputsInRow.length < 2) return; // Neni tabulka parametru

    console.log('[GTM Helper] Input v tabulce parametru nalezen');

    input.classList.add('gtm-helper-enabled');

    // Focus handler
    input.addEventListener('focus', () => {
      console.log('[GTM Helper] Focus na input');

      // Zjisti pozici v radku (0 = parametr, 1 = hodnota)
      const inputIndex = Array.from(inputsInRow).indexOf(input);
      const isValue = inputIndex === 1;

      console.log('[GTM Helper] Input index:', inputIndex, 'isValue:', isValue);

      // Zobraz dropdown i kdyz ma hodnotu (pro editaci)
      createParamDropdown(input, isValue);
    });

    // Double-click pro vynuceni dropdown
    input.addEventListener('dblclick', () => {
      const inputIndex = Array.from(inputsInRow).indexOf(input);
      const isValue = inputIndex === 1;
      createParamDropdown(input, isValue);
    });
  });
}

// Inicializace
function init() {
  if (isInitialized) return;
  isInitialized = true;

  createMainPanel();
  attachInputHandlers();

  // MutationObserver pro dynamicky obsah
  const observer = new MutationObserver((mutations) => {
    let shouldCheck = false;
    mutations.forEach(mutation => {
      if (mutation.addedNodes.length > 0) {
        shouldCheck = true;
      }
    });

    if (shouldCheck) {
      clearTimeout(window.gtmHelperTimeout);
      window.gtmHelperTimeout = setTimeout(() => {
        attachInputHandlers();
      }, 200);
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
}

// Spusteni
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

setTimeout(init, 1000);
