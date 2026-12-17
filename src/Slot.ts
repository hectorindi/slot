/*
Copyright (C) 2024 S Gaming. - All Rights Reserved.
Unauthorized copying of this file, and/or onward distribution via any medium is strictly prohibited.
Proprietary and confidential
*/
import {GameCommon} from "common";
import {Engine} from "game-core";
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

    private count;
    private _currencyManager;
    private _audioController;
    /**
    * @desc This constructor call sets up the Ymir. 
    * @param {string} id - ID name.
    */
    constructor(id: string) {
        super(id);
    }
    /**
    * @desc Sets up initial values to be used by this class.
    * @param {string} - ID name.
    */
    construct() {
        let content = (Engine as any).content,
            wsURL = null;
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
    startup(loadFunc: any, object: object, loadSounds: any, onComplete: Function) {
        //super.startup(loadFunc, object, loadSounds, onComplete);
    }
    /**
    * @param {any} loadAudio
    * @param {Object} object
    * @param {Function} onComplete
    */
    load(loadAudio: any, object: object, oncomplete) : void {
        super.load(loadAudio, object, oncomplete);
    }
    /**
    * @param {Object} object
    */
    loaded(object: object) {
        //super.loadComplete(object);
    }
    /**
    * @returns {this._currencyManager}
    */
    get currencyManager(): this {
        return this._currencyManager;
    }
    
    set currencyManager(currencyManger) {
        this._currencyManager = currencyManger;
    }
    /**
    * @returns {this._audioController}
    */
    get audioController(): this {
        return this._audioController;
    }
    
    set audioController(audioController) {
        this._audioController = audioController;
    }
}
