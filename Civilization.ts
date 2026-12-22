import {
  AttributeRegistry,
  instance as attributeRegistryInstance,
} from './AttributeRegistry';
import {
  CityNameRegistry,
  instance as cityNameRegistryInstance,
} from './CityNameRegistry';
import {
  DataObject,
  IDataObject,
} from '@civ-clone/core-data-object/DataObject';
import Attribute from './Attribute';
import Leader from './Leader';

export interface ICivilization extends IDataObject {
  attributes(): any[];
  name(): string;
  leader(): Leader | null;
  setLeader(leader: Leader): void;
  getCityName(capital: boolean): string;
  setAttribute(name: string, value: any): void;
}

export class Civilization extends DataObject implements ICivilization {
  static readonly transient = ['_cityNamesRegistry', '_attributes'];
  private _leader: Leader | null = null;
  private _cityNamesRegistry: CityNameRegistry;
  private _attributes = new AttributeRegistry();

  constructor(
    attributeRegistry: AttributeRegistry = attributeRegistryInstance,
    cityNamesRegistry: CityNameRegistry = cityNameRegistryInstance
  ) {
    super();

    this._cityNamesRegistry = cityNamesRegistry;

    this._attributes.register(
      ...attributeRegistry.getByCivilization(this.sourceClass())
    );

    this.addKey('name', 'leader', 'attributes');
  }

  attributes(): Attribute[] {
    return this._attributes.entries();
  }

  name(): string {
    return this.constructor.name;
  }

  leader(): Leader | null {
    return this._leader;
  }

  setLeader(leader: Leader): void {
    this._leader = leader;
  }

  /**
   * Sets the attribute called `name` for this civilization alone, in place of its class's, going last in
   *  `attributes()`: its colours in an away kit, say, when another player's look too like them. Not saved, as the
   *  attributes aren't: set it again on a load.
   */
  setAttribute(name: string, value: any): void {
    this._attributes.unregister(...this._attributes.getByName(name));
    this._attributes.register(
      new Attribute(this.sourceClass<typeof Civilization>(), name, value)
    );
  }

  getCityName(capital: boolean = false): string {
    const CivilizationType = this.sourceClass<typeof Civilization>();

    return capital
      ? this._cityNamesRegistry.takeCapitalByCivilization(CivilizationType)
      : this._cityNamesRegistry.takeByCivilization(CivilizationType);
  }
}

export default Civilization;
