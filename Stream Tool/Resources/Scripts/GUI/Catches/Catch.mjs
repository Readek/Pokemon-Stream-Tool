import { getLocalizedText } from "../../Utils/Language.mjs";
import { displayNotif } from "../Notifications.mjs";
import { Pokemon } from "../Pokemon.mjs";
import { addTeamPokemon, pokemons } from "../Team/TeamPokemons.mjs";
import { deleteCatch } from "./Catches.mjs";

const catchesDiv = document.getElementById("catchesDiv")

let idCounter = 1; // used to find pokemon on an array

export class Catch extends Pokemon {

    #id = 0;

    /**
     * Catch class for pokemons
     * @param {Object} data - Data of pokemon
     */
    constructor(data) {

        super();

        this.#id = idCounter; // set the unique id to this pokemon
        idCounter++; // change number for the next one
        
        // also set an initial pokemon value
        if (data) { // if we get catch data from somewhere else
            this.setSpecies(data.species);
            this.setForm(data.form);
            this.setGender(data.gender);
            this.setNickName(data.nickname);
            this.setShiny(data.shiny);
        }

        // send to team button
        this.toTeamButt = this.el.getElementsByClassName('catchesSendToTeamButt')[0];
        this.toTeamButt.addEventListener("click", () => {this.sendToTeam()});

        // but what if the pokemon wants to be free
        this.deletButt = this.el.getElementsByClassName('deletePokeButt')[0];
        this.deletButt.addEventListener("click", () => {this.delet()});

    }

    getId() {
        return this.#id;
    }

    /** Creates the pokemon's HTML element */
    generateElement() {

        const element = document.createElement("div");
        element.classList.add("catchDiv");
        element.insertAdjacentHTML("afterbegin", `

            <button class="deletePokeButt" locTitle="deleteCatchButtTitle" title="${getLocalizedText("deleteCatchButtTitle")}">-</button>

            <button class="selector pokeSelector" locTitle="pokeSelectTitle" title="${getLocalizedText("pokeSelectTitle")}">
                <img class="pokeSelectorIcon" alt="">
                <div class="pokeSelectorText"></div>
            </button>

            <input type="text" class="pokeNickName textInput mousetrap" locTitle="pokeNickTitle" title="${getLocalizedText("pokeNickTitle")}" locPHolder="pokeNickPHolder" placeholder="${getLocalizedText("pokeNickPHolder")}" spellcheck="false">

            <select class="pokeForm" locTitle="pokeFormTitle" title="${getLocalizedText("pokeFormTitle")}">
            </select>

            <button class="pokeGenderButton" locTitle="pokeGenderTitle" title="${getLocalizedText("pokeGenderTitle")}">
                <img class="pokeGenderIcon" src="Assets/Gender M.png" alt="">
            </button>

            <button class="pokeShinyButton" locTitle="pokeShinyTitle" title="${getLocalizedText("pokeShinyTitle")}">
                <img class="pokeShinyIcon" src="Assets/Shiny Icon.png" alt="">
            </button>

            <button class="catchesSendToTeamButt" locText="sendCatchToTeam" locTitle="sendCatchToTeamTitle" title="${getLocalizedText("sendCatchToTeamTitle")}">
                ${getLocalizedText("sendCatchToTeam")}
            </button>

        `);

        // add it to the GUI
        catchesDiv.appendChild(element);
        return element;

    }

    /** Sends this pokemon to the current player team for quick manual access */
    sendToTeam() {

        if (pokemons.length >= 6) {
            displayNotif(getLocalizedText("sendCatchToTeamFull"));
        } else {

            addTeamPokemon();

            pokemons.at(-1).setSpecies(this.getSpecies());
            pokemons.at(-1).setNickName(this.getNickName());
            pokemons.at(-1).setForm(this.getForm());
            pokemons.at(-1).setGender(this.getGender());
            pokemons.at(-1).setShiny(this.getShiny());

            displayNotif(getLocalizedText("sendCatchToTeamSent"));

        }

    }

    delet() {

        this.el.remove();
        deleteCatch(this.#id);

    }

}