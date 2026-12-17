import { GameCommon } from "common";
/**
 * @desc Ymir
 * @constructs Ymir
 * @memberOf module:Ymir
 * @extends Hyperion.Hyperion
 * @param {String} id
 */
export declare class Slot extends GameCommon {
    private count;
    private _currencyManager;
    private _audioController;
    /**
    * @desc This constructor call sets up the Ymir.
    * @param {string} id - ID name.
    */
    constructor(id: string);
    /**
    * @desc Sets up initial values to be used by this class.
    * @param {string} - ID name.
    */
    construct(): void;
    /**
    * @param {any} loadFunc
    * @param {Object} object
    * @param {any} loadSounds
    * @param {Function} onComplete
    */
    startup(loadFunc: any, object: object, loadSounds: any, onComplete: Function): void;
    /**
    * @param {any} loadAudio
    * @param {Object} object
    * @param {Function} onComplete
    */
    load(loadAudio: any, object: object, oncomplete: any): void;
    /**
    * @param {Object} object
    */
    loaded(object: object): void;
    /**
    * @returns {this._currencyManager}
    */
    get currencyManager(): this;
    set currencyManager(currencyManger: this);
    /**
    * @returns {this._audioController}
    */
    get audioController(): this;
    set audioController(audioController: this);
}
//# sourceMappingURL=Slot.d.ts.map