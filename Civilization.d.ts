import { AttributeRegistry } from './AttributeRegistry';
import { CityNameRegistry } from './CityNameRegistry';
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
export declare class Civilization extends DataObject implements ICivilization {
  static readonly transient: string[];
  private _leader;
  private _cityNamesRegistry;
  private _attributes;
  constructor(
    attributeRegistry?: AttributeRegistry,
    cityNamesRegistry?: CityNameRegistry
  );
  attributes(): Attribute[];
  name(): string;
  leader(): Leader | null;
  setLeader(leader: Leader): void;
  /**
   * Sets the attribute called `name` for this civilization alone, in place of its class's, going last in
   *  `attributes()`: its colours in an away kit, say, when another player's look too like them. Not saved, as the
   *  attributes aren't: set it again on a load.
   */
  setAttribute(name: string, value: any): void;
  getCityName(capital?: boolean): string;
}
export default Civilization;
