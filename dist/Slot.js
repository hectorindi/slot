/*
Copyright (C) 2024 S Gaming. - All Rights Reserved.
Unauthorized copying of this file, and/or onward distribution via any medium is strictly prohibited.
Proprietary and confidential
*/
import { GameCommon } from "common";
import { Engine } from "game-core";
/**
 * @module Ymir
 */
("use strict");
/**
 * @desc Ymir
 * @constructs Ymir
 * @memberOf module:Ymir
 * @extends Hyperion.Hyperion
 * @param {String} id
 */
export class Slot extends GameCommon {
    count;
    _currencyManager;
    _audioController;
    /**
    * @desc This constructor call sets up the Ymir.
    * @param {string} id - ID name.
    */
    constructor(id) {
        super(id);
    }
    /**
    * @desc Sets up initial values to be used by this class.
    * @param {string} - ID name.
    */
    construct() {
        let content = Engine.content, wsURL = null;
        this.count = 0;
        this.audioController = null;
        this.width = content.viewportWidth;
        this.height = content.viewportHeight;
        //this.currencyManager = new Hyperion.CurrencyManager();
    }
    /**
    * @param {any} loadFunc
    * @param {Object} object
    * @param {any} loadSounds
    * @param {Function} onComplete
    */
    startup(loadFunc, object, loadSounds, onComplete) {
        //super.startup(loadFunc, object, loadSounds, onComplete);
    }
    /**
    * @param {any} loadAudio
    * @param {Object} object
    * @param {Function} onComplete
    */
    load(loadAudio, object, oncomplete) {
        super.load(loadAudio, object, oncomplete);
    }
    /**
    * @param {Object} object
    */
    loaded(object) {
        //super.loadComplete(object);
    }
    /**
    * @returns {this._currencyManager}
    */
    get currencyManager() {
        return this._currencyManager;
    }
    set currencyManager(currencyManger) {
        this._currencyManager = currencyManger;
    }
    /**
    * @returns {this._audioController}
    */
    get audioController() {
        return this._audioController;
    }
    set audioController(audioController) {
        this._audioController = audioController;
    }
}
//# sourceMappingURL=Slot.js.map