export const lang = {

    // Title strings appear as tooltips when hovering over an element

    /* TOP BAR */

    topBarCatches : "Catches",
    topBarCatchesTitle : "Manage your precious collection of friends",

    topBarTeam : "Team",
    topBarTeamTitle : "Modify your current Pokemon party",

    topBarPlayer : "Player",
    topBarPlayerTitle : "Modify your badge data (and more!)",

    topBarVSWild : "VS Wild",
    topBarVSWildTitle : "Wild Pokemon encounter stats",

    topBarVSTrainer : "VS Trainer",
    topBarVSTrainerTitle : "View current enemy trainer Pokemon info",

    topBarSettings : "Settings",
    topBarSettingsTitle : "We all need to tweak something from time to time",

    
    /* CATCHES */

    deleteCatchButtTitle : "Delete catch",
    addCatchButtTitle : "Add new catch",

    sendCatchToTeam : "⮕ Team",
    sendCatchToTeamTitle : "Sends this Pokemon to your current team",

    sendCatchToTeamFull : "Your team is full",
    sendCatchToTeamSent : "Pokemon added to your team",

    deleteCatchesButtTitle : "Deletes all currently stored catches",
    deleteCatchesButt : "Delete all catches",
    confModalTitleClearCatches : "Delete all catches?",
    confModalDescClearCatches : "This will clear all stored catches. There's no turning back!",
    confModalBtnClearCatches : "Yes, delete 'em",

    updateCatchesButtTitle : "Updates catches list",
    updateCatchesButt : "Update catches",

    pokedexCatchesButtTitle : "Add currently loaded pokedex, yes the entirety of it",
    pokedexCatchesButt : "Add current pokedex",
    confModalTitleDexCatches : "Add entire pokedex?",
    confModalDescDexCatches : `This will add the entire currently loaded pokedex
        (decided by generation select in settings) to the catches list.
        <br><br>
        It will also clear currently stored catches.
        <br><br>
        Note that as soon as you hit update, the tool will begin to download <b>every</b>
        single pokemon sprite on the list at once, which will take a while.`,
    confModalBtnDexCatches : "Yes, add them all",

    /* TEAM */

    noTeamPokesMessageMain : "You have no Pokemon. Yet.",
    noTeamPokesMessageSecond : "You can add one with the button bellow.",

    addPokeButtTitle : "Add a new Pokemon",
    deletePokeButtTitle : "Delete this Pokemon",

    pokeSelectTitle : "Everyone is here!\nRick click to force in combat status.",
    finderFilterPHolder : "Type to filter...",

    pokeNickTitle : "Pokemon nickname",
    pokeNickPHolder : "Nickname",

    pokeLvlTitle : "Pokemon level",
    pokeLvl : "Lv.",

    pokeFormTitle : "Pokemon form selector",

    pokeGenderTitle : "Pokemon gender",

    pokeShinyTitle : "Shiny indicator",

    pokeStatusTitle : "Current status condition",
    pokeStatusPar : "Par.",
    pokeStatusPoi : "Poi.",
    pokeStatusFro : "Fro.",
    pokeStatusBur : "Bur.",
    pokeStatusSle : "Sle.",
    pokeStatusFai : "Fai.",

    pokeDetailsTitle : "Show or hide details",

    pokeHpTitle : "Pokemon HP",
    pokeHp : "HP",

    pokeExpTitle : "Pokemon's current total experience",
    pokeExp : "Experience",

    pokeAbilityTitle : "Pokemon's Super Cool And Maybe Competitive pasive ability",
    pokeAbility : "Ability ",
    pokeAbilityPHolder : "None?",

    pokeItemTitle : "Pokemon's held item",
    pokeItem : "Held Item",
    pokeItemNone : "No item",

    pokeMoves : "Pokemon's current movements",
    pokePP : "PP",

    pokeBoost : "Stat boost multiplier",

    pokeEVIV : "Current stat (EV) (IV)",

    pokeAtkTitle : "Attack",
    pokeDefTitle : "Defense",
    pokeSpATitle : "Special Attack",
    pokeSpDTitle : "Special Defense",
    pokeSpeTitle : "Speed",
    pokeAtk : "Atk",
    pokeDef : "Def",
    pokeSpA : "SpA",
    pokeSpD : "SpD",
    pokeSpe : "Spe",

    bTypeButtTitle : "Change current battle state",
    bTypeButtNone : "Not in battle",
    bTypeButtWild : "In battle (VS Wild)",
    bTypeButtTrainer : "In battle (Trainer)",
    bTypeButtMulti : "In (Multi)battle",

    pokeUpdateButt : "Update team",

    autoUpdateButtOff : "AUTO OFF",
    autoUpdateButtTitle : "Sets auto-update on or off",

    autoHelpButtTitle : "Displays help about auto-update functionality.",
    autoHelpModalTitle : "How to: Auto-Update",
    autoHelpModalDesc : `You can connect to an emulator (like Azahar, Lime3DS or Citra)
        to auto-update the tool. Simply click on the Auto button when your game is
        running.
        <hr>
        If you're using Azahar, make sure you have "Enable RPC server" ON over at
        "Emulation" > "Configure..." > "General" > "Debug" in the emu.
        <hr>
        ¡This is all work in progress! Things can get weird if:
        <ul>
            <li>Theres more than 1 of the same pokemon in a team in battle.</li>
            <li>Ditto or Zoroark are on any team in battle.</li>
            <li>You start a multi-battle.</li>
            <li>[Gen6] You start the final battle after the Pokemon League.</li>
            <li>[Gen7] Only 1 enemy trainer will show up in 2v2 battles.</li>
            <li>[Gen7] Crystals will not track automatically.</li>
        </ul>`,



    /* PLAYER */

    badgeGymTitle : "Gym Badge",

    badgeJohtoTitle : "Johto Badge",
    badgeKantoTitle : "Kanto Badge",

    badgeMelemeleTitle : "Melemele Z-Crystals",
    badgeAkalaTitle : "Akala Z-Crystals",
    badgeUlaulaTitle : "Ula'ula Z-Crystals",
    badgePoniTitle : "Poni Z-Crystals",

    badgeNobleTitle : "Noble Pokemon",

    badgeVictoryTitle : "Victory Road Badge",
    badgeStarfallTitle : "Starfall Streed Badge",
    badgeLegendsTitle : "Path of Legends Badge",

    playerCatchesNumTitle : "Number of pokemon catches",
    playerDeathsNumTitle : "Number of fainted ally Pokemon",

    playerUpdateButt : "Update Player",

    
    /* WILD ENCOUNTER */

    wildStatsTitle : "Pokemon base stats",
    statsHp : "HP",
    statsAttack : "Attack",
    statsDefense : "Defense",
    statsSpAtk : "Sp. Attack",
    statsSpDef : "Sp. Defense",
    statsSpeed : "Speed",
    statsTotal : "Total",

    pokeTypesTitle : "Pokemon Types",

    wildGenderRatioTitle : "Gender Ratio",

    wildAbility1Title : "Ability 1",
    wildAbility2Title : "Ability 2",
    wildAbilityHiddenTitle : "Hidden ability",

    wildSendButt : "Send to Catches",
    wildSendButtTitle : "Sends current wild encounter to Catches tab. Also increases Player's catches counter by 1.",
    wildInCombat : "In combat",
    wildUpdateButt : "Update Encounter",

    notifCatchSent : "{0} has been sent to Captures",


    /* VS TRAINER */

    noTrainerPokesMessageMain : "No enemy Pokes. For now.",
    noTrainerPokesMessageSecond : "This tab is mostly used for games with auto-update.",

    hiddenHover : "Click to reveal",

    trainerNamePHolder : "Enemy trainer's name",
    trainerNameTitle : "Enemy trainer's name",
    trainerUpdateButt : "Update Trainer",


    /* SETTINGS */

    generalSettings : "General Settings",

    languageTitle : "Sets the language",
    languageText : "Language",
    languageEN : "English",
    languageES : "Español (Spanish)",
    languageFR : "FR",
    languageDE : "DE",
    languageITA : "ITA",
    languageJA : "JA",

    genTitle : "Changes the current generation pokedex data",
    genSelect : "Generation",
    genSelect1 : "1 - Red/Blue",
    genSelect2 : "2 - Gold/Silver",
    genSelect3 : "3 - Ruby/Saphire",
    genSelect4 : "4 - Pearl/Diamond",
    genSelect5 : "5 - Black/White",
    genSelect6 : "6 - X/Y",
    genSelect7 : "7 - Sun/Moon",
    genSelect8 : "8 - Sword/Shield",
    genSelect9 : "9 - Scarlet/Violet",

    gameRB : "Red & Blue",
    gameGS : "Gold & Silver",
    gameRS : "Ruby & Sapphire",
    gameFRLG : "Fire Red & Leaf Green",
    gameDP : "Diamond & Pearl",
    gameHGSS : "Heart Gold & Soul Silver",
    gameBW : "Black & White",
    gameBW2 : "Black & White 2",
    gameXY : "X & Y",
    gameORAS : "Omega Ruby & Alpha sapphire",
    gameSM : "Sun & Moon",
    gameUSUM : "Ultra Sun & Ultra Moon",
    gameSS : "Sword & Shield",
    gameBDSP : "Brilliant Diamond & Shining Pearl",
    gamePLA : "Legends: Arceus",
    gameSV : "Scarlet & Violet",
    gamePLZ : "Legends: Z-A",

    gameTitle : "Changes the current game data",
    gameSelect : "Game",
    gameSelectTitle : "Determines badges and memory reading",
    gameVersionTitle : "Determines memory reading and medals in some games",

    settingFullDexTitle : "Use a Pokedex with all Pokemon from all generations",
    settingFullDex : "Unlock full pokedex data",

    windowSettings : "Window Settings",

    alwaysOnTopTitle : "Prevents other windows to be displayed on top of this one",
    alwaysOnTop : "Window always on top",

    windowResizeTitle : "Unlocks window resizing",
    windowResize : "Resizable window",

    zoom : "Zoom: ",

    restoreWindowTitle : "Restores the default window width, height, and zoom values",
    restoreWindow : "Restore default dimensions",

    appSettingsTitle : "App settings",

    dexUpdateSettingsButt : "Update Pokedex data",
    dexUpdateSettingsButtTitle : "Updates Pokedex libraries to their latest versions",
    
    dexUpdateSettingsError : "Couldn't check for Pokedex updates.",
    dexUpdateSettingsYesUpdate : "There's a new Pokedex update available.",
    dexUpdateSettingsNoUpdate : "Your Pokedex is currently up to date.",

    confModalTitleUpdateDex : "Update Pokedex data?",
    confModalDescUpdateDex : `If you think some newer Pokemon assets may be missing,
        updating the Pokedex libraries may make them appear. This will fetch the
        newest data available.
        <br><br>
        Clearing asset cache after updating the Pokedex is recommended.`,
    confModalBtnUpdateDex: "Update Pokedex",

    dexUpdateNotif : "Updated Pokedex libraries, please restart GUI to use them.",

    killCacheSettingsButt : "Clear Pokemon asset cache",
    killCacheSettingsButtTitle : "Deletes all previously downloaded asset images",

    confModalTitleKillCache : "Clear asset cache?",
    confModalDescKillCache : `This will remove all previously downloaded Pokemon data.
        Doing this may fix any corrupt asset, and will make you download the most
        recent assets available next time you fetch them.`,
    confModalBtnKillCache: "Clear cache",

    killCacheNotif : "Pokemon asset cache has been cleared.",

    gitUpdateSettingsButt : "Update to latest git",
    gitUpdateSettingsButtTitle : "Updates the app to the latest developer version",

    updateModalTitle : "Update to latest git",
    updateModalDesc : "This will update the app to the latest developer version. The update will overwrite any modified app files, but it will not delete files you manually added, nor old unused files.",
    updateModalAccept : "Update!",

    updateModalTitleUpdating : "Updating app",
    updateModalDescUpdatingDown : "Downloading latest git version...",
    updateModalDescUpdating : "Replacing files with new update...",

    updateModalTitleDone : "Update succesful!",
    updateModalDescDone : "Update completed. You can now restart the app (press F5).",

    updateModalTitleError : "Update error",
    updateModalDescErrorDown : "Something went wrong while downloading the update. Open the console (F12) for more information.",
    updateModalDescErrorUpdating : "Something went wrong while updating the files. Open the console (F12) for more information.",

    /* OTHER STRINGS  */

    notifConnLost : "Connection error, please reconnect",
    notifRemoteUpdate : "GUI was remotely updated",
    notifRemoteAuto : "Auto-update was remotely toggled",
    notifCitraOk : "Connected to Citra successfully",
    notifCitraRip : "Couldn't connect to Citra. Auto has been disabled.",
    notifCitraRipLoop : "Couldn't connect to Citra, reconnecting...",

    typeBug : "Bug",
    typeDark : "Dark",
    typeDragon : "Dragon",
    typeElectric : "Electric",
    typeFairy : "Fairy",
    typeFighting : "Fighting",
    typeFire : "Fire",
    typeFlying : "Flying",
    typeGhost : "Ghost",
    typeGrass : "Grass",
    typeGround : "Ground",
    typeIce : "Ice",
    typeNormal : "Normal",
    typePoison : "Poison",
    typePsychic : "Psychic",
    typeRock : "Rock",
    typeSteel : "Steel",
    typeWater : "Water",

    unknonwAbility : "Unknown ability",
    unknownItem : "Unknown item",
    unknownMove : "Unknown move",

    loadingImgsMessage : "Loading {0} sprites...",

    confModalGoBack : "Go back",

    /* OVERLAYS */

    // appears before species name
    pokePronounF : "the",
    pokePronounM : "the",
    pokePronounNull : "the",

    // gen 7 forced wild fights will replace this as enemy trainer title
    pokeBattleIntroWild: "Wild Pokemon",

    connError : "Can't connect with GUI, attempting to reconnect every 5 seconds...",

    /* Starting Soon Overlay */

    // bottom text
    cdTextProgress : "Stream starts in {0}:{1}",
    cdTextFinished : "Stream will start soon!",

    // appears when user has 0 catches
    introNoCatches : "There are no catches to work with :("

}