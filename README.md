# GTM Helper - Chrome Extension

Chrome rozšíření pro usnadnění práce v Google Tag Manageru. Nabízí parametry, proměnné a návody pro vytváření značek a pravidel.

## Funkce

- **Automatické návrhy parametrů** - při kliknutí do pole "Parametr události" nabídne seznam parametrů pro vybranou platformu
- **Návrhy proměnných** - při kliknutí do pole "Hodnota" nabídne GTM proměnné a Shoptet dataLayer proměnné
- **Šablony událostí** - předdefinované návody pro vytvoření pravidel a značek
- **Podpora platforem** - GA4, Facebook Pixel, Google Ads

## Instalace

### 1. Stáhni rozšíření
- Klikni na zelené tlačítko **"Code"** nahoře na této stránce
- Vyber **"Download ZIP"**
- Rozbal stažený ZIP soubor kamkoliv na disk (např. do Dokumentů)

### 2. Načti do Chrome
- Otevři Chrome a do adresního řádku napiš: `chrome://extensions/`
- Vpravo nahoře zapni **"Režim pro vývojáře"** (Developer mode)
- Klikni na tlačítko **"Načíst rozbalené rozšíření"** (Load unpacked)
- Vyber rozbalenou složku (tu, kde je soubor `manifest.json`)

### 3. Hotovo!
- Rozšíření se automaticky aktivuje na stránkách tagmanager.google.com
- Po otevření GTM uvidíš vpravo panel "GTM Helper"

## Použití

### Panel GTM Helper
Po otevření Google Tag Manageru se vpravo zobrazí panel "GTM Helper".

### Výběr platformy
Klikni na tlačítko GA4, Facebook nebo Google Ads podle toho, pro jakou platformu vytváříš značku.

### Návrhy parametrů a proměnných
1. Otevři konfiguraci značky (např. GA4 událost)
2. Klikni do pole "Parametr události" - zobrazí se dropdown s parametry
3. Klikni do pole "Hodnota" - zobrazí se dropdown s proměnnými

### Šablony událostí
Panel obsahuje sekci "Šablony událostí" s předdefinovanými událostmi:

**GA4:**
- click_to_call - sledování kliků na telefonní čísla
- click_to_email - sledování kliků na e-mailové adresy
- form_submit - sledování odeslání formulářů
- scroll_depth - sledování hloubky scrollování

**Facebook:**
- ViewContent, AddToCart, Purchase

**Google Ads:**
- Conversion, Remarketing

Pro každou šablonu jsou k dispozici dvě tlačítka:
- **⚡ Pravidlo** - zobrazí návod na vytvoření triggeru (včetně tlačítka pro kopírování regexu)
- **🏷️ Značka** - zobrazí návod na vytvoření tagu

## Soubory

- `manifest.json` - konfigurace rozšíření
- `content.js` - hlavní logika rozšíření
- `style.css` - styly UI komponent

## Aktualizace rozšíření

Po změně kódu je potřeba rozšíření přenačíst:
1. Otevři `chrome://extensions/`
2. U rozšíření GTM Helper klikni na ikonu obnovení (🔄)

## Autor

Vytvořeno s pomocí Claude AI.
