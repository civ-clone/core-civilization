"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Civilization = void 0;
const AttributeRegistry_1 = require("./AttributeRegistry");
const CityNameRegistry_1 = require("./CityNameRegistry");
const DataObject_1 = require("@civ-clone/core-data-object/DataObject");
const Attribute_1 = require("./Attribute");
class Civilization extends DataObject_1.DataObject {
    constructor(attributeRegistry = AttributeRegistry_1.instance, cityNamesRegistry = CityNameRegistry_1.instance) {
        super();
        this._leader = null;
        this._attributes = new AttributeRegistry_1.AttributeRegistry();
        this._cityNamesRegistry = cityNamesRegistry;
        this._attributes.register(...attributeRegistry.getByCivilization(this.sourceClass()));
        this.addKey('name', 'leader', 'attributes');
    }
    attributes() {
        return this._attributes.entries();
    }
    name() {
        return this.constructor.name;
    }
    leader() {
        return this._leader;
    }
    setLeader(leader) {
        this._leader = leader;
    }
    /**
     * Sets the attribute called `name` for this civilization alone, in place of its class's, going last in
     *  `attributes()`: its colours in an away kit, say, when another player's look too like them. Not saved, as the
     *  attributes aren't: set it again on a load.
     */
    setAttribute(name, value) {
        this._attributes.unregister(...this._attributes.getByName(name));
        this._attributes.register(new Attribute_1.default(this.sourceClass(), name, value));
    }
    getCityName(capital = false) {
        const CivilizationType = this.sourceClass();
        return capital
            ? this._cityNamesRegistry.takeCapitalByCivilization(CivilizationType)
            : this._cityNamesRegistry.takeByCivilization(CivilizationType);
    }
}
exports.Civilization = Civilization;
Civilization.transient = ['_cityNamesRegistry', '_attributes'];
exports.default = Civilization;
//# sourceMappingURL=Civilization.js.map