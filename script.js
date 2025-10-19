import { ingredients, drinks } from "./data.js";

const rootElement = document.getElementById("root");
const burgerInputContainer = document.createElement("div"); // ehez add hozzá az inputokat
rootElement.append(burgerInputContainer);

console.log(ingredients, drinks);

// 1. Készíts egy legördülő menüt, ahol ki lehet választani a buci típusát!

// 2. Készíts egy rádiógomb-csoportot, ahol ki lehet választani a húspogácsa típusát!

// 3. Listázd ki az összes sajttípust, majd alá készíts egy szövegmezőt (text input),
//    ahová be kell írni valamelyik sajtféle nevét.

// 4. Készíts jelölőnégyzet-csoportot (checkbox), ahol több zöldség is kiválasztható.

// 5. Listázd ki az összes szószt egy <ul>-ben. Ha valamelyikre rákattintunk,
//    a hozzá tartozó <li> háttere váltson halványzöldre, a szövege legyen félkövér.
//    Mentsd el a kiválasztott elem textContent értékét egy változóba.

// 6. Extrák kiválasztása sorszám alapján:
//    Készíts egy kis táblázatot, amely felsorolja az extrákat: az első oszlopban a sorszám (1-től indul),
//    a másodikban az extra neve szerepeljen. A táblázat mellé hozz létre egy number típusú inputmezőt,
//    ahová a felhasználó beírhatja a kiválasztani kívánt extra sorszámát.

// 7. készíts egy slidert ahol be lehet állítani 0-100 között mennyire szereted a csípőset

// 8. Készíts egy textarea-t, ahol megjegyzést lehet írni a burger készítőjének.

// 9. Készíts egy SUBMIT gombot, amely kattintásra kiírja a konzolra az összes kiválasztott típust
//    egy "order" objektumban.

// 10. Egyél valamit :P
