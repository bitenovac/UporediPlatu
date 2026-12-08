(function () {
    "use strict";

    var meseci = [
        "јануар", "фебруар", "март", "април", "мај", "јун",
        "јул", "август", "септембар", "октобар", "новембар", "децембар"
    ];

    function prikaziPeriod(vrednost) {
        var delovi = vrednost.split("-");
        if (delovi.length !== 2) {
            return "";
        }

        var mesec = Number(delovi[1]);
        var godina = Number(delovi[0]);
        if (mesec < 1 || mesec > 12 || !Number.isInteger(godina)) {
            return "";
        }

        return meseci[mesec - 1] + " " + godina + ".";
    }

    function inicijalizuj(birac) {
        var prikaz = birac.querySelector(".mesecni-birac-prikaz");
        var vrednost = birac.querySelector('input[type="hidden"][name="period"]');
        if (!prikaz || !vrednost) {
            return;
        }

        var izabranaVrednost = vrednost.value;
        var delovi = izabranaVrednost.split("-");
        var prikazanaGodina = delovi.length === 2 ? Number(delovi[0]) : new Date().getFullYear();
        var izabranMesec = delovi.length === 2 ? Number(delovi[1]) : new Date().getMonth() + 1;

        prikaz.value = prikaziPeriod(izabranaVrednost);

        var panel = document.createElement("div");
        panel.className = "mesecni-birac-panel";
        panel.setAttribute("role", "dialog");
        panel.setAttribute("aria-label", "Избор месецa и године");
        panel.hidden = true;

        panel.innerHTML =
            '<div class="mesecni-birac-zaglavlje">' +
            '<button type="button" class="mesecni-birac-prethodna" aria-label="Претходна година">‹</button>' +
            '<span class="mesecni-birac-godina"></span>' +
            '<button type="button" class="mesecni-birac-sledeca" aria-label="Следећа година">›</button>' +
            '</div><div class="mesecni-birac-meseci"></div>';

        birac.appendChild(panel);

        var godinaElement = panel.querySelector(".mesecni-birac-godina");
        var meseciElement = panel.querySelector(".mesecni-birac-meseci");

        function osvezi() {
            godinaElement.textContent = String(prikazanaGodina);
            meseciElement.replaceChildren();

            meseci.forEach(function (naziv, indeks) {
                var dugme = document.createElement("button");
                dugme.type = "button";
                dugme.textContent = naziv;
                dugme.setAttribute("aria-label", naziv + " " + prikazanaGodina);

                if (prikazanaGodina === Number(izabranaVrednost.substring(0, 4)) &&
                    indeks + 1 === izabranMesec) {
                    dugme.classList.add("izabran");
                    dugme.setAttribute("aria-current", "date");
                }

                dugme.addEventListener("click", function () {
                    izabranMesec = indeks + 1;
                    izabranaVrednost =
                        String(prikazanaGodina).padStart(4, "0") + "-" +
                        String(izabranMesec).padStart(2, "0");
                    vrednost.value = izabranaVrednost;
                    prikaz.value = prikaziPeriod(izabranaVrednost);
                    panel.hidden = true;
                    prikaz.setAttribute("aria-expanded", "false");
                    prikaz.focus();
                });

                meseciElement.appendChild(dugme);
            });
        }

        function otvori() {
            document.querySelectorAll(".mesecni-birac-panel:not([hidden])").forEach(function (otvoren) {
                if (otvoren !== panel) {
                    otvoren.hidden = true;
                }
            });

            panel.hidden = false;
            prikaz.setAttribute("aria-expanded", "true");
            osvezi();
        }

        panel.querySelector(".mesecni-birac-prethodna").addEventListener("click", function () {
            prikazanaGodina--;
            osvezi();
        });

        panel.querySelector(".mesecni-birac-sledeca").addEventListener("click", function () {
            prikazanaGodina++;
            osvezi();
        });

        prikaz.addEventListener("click", function () {
            panel.hidden ? otvori() : (panel.hidden = true);
            prikaz.setAttribute("aria-expanded", String(!panel.hidden));
        });

        prikaz.addEventListener("keydown", function (dogadjaj) {
            if (dogadjaj.key === "Enter" || dogadjaj.key === " " || dogadjaj.key === "ArrowDown") {
                dogadjaj.preventDefault();
                otvori();
            }
        });

        panel.addEventListener("keydown", function (dogadjaj) {
            if (dogadjaj.key === "Escape") {
                panel.hidden = true;
                prikaz.setAttribute("aria-expanded", "false");
                prikaz.focus();
            }
        });

        document.addEventListener("click", function (dogadjaj) {
            if (!birac.contains(dogadjaj.target)) {
                panel.hidden = true;
                prikaz.setAttribute("aria-expanded", "false");
            }
        });

        prikaz.setAttribute("aria-expanded", "false");
        osvezi();
    }

    document.querySelectorAll("[data-mesecni-birac]").forEach(inicijalizuj);
})();
