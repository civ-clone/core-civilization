import Attribute from '../Attribute';
import AttributeRegistry from '../AttributeRegistry';
import Civilization from '../Civilization';
import { expect } from 'chai';

class Greek extends Civilization {}

const colours = (civilization: Civilization) =>
  civilization
    .attributes()
    .filter((attribute) => attribute.name() === 'colors')
    .map((attribute) => attribute.value());

describe('Civilization', (): void => {
  it("sets an attribute for one civilization alone, in place of its class's", (): void => {
    const attributes = new AttributeRegistry();

    attributes.register(
      new Attribute(Greek, 'colors', ['#0000FF', '#FFFFFF']),
      new Attribute(Greek, 'people', 'Greeks')
    );

    const playing = new Greek(attributes),
      other = new Greek(attributes);

    playing.setAttribute('colors', ['#FFFFFF', '#0000FF']);

    expect(colours(playing)).to.eql([['#FFFFFF', '#0000FF']]);
    expect(colours(other)).to.eql([['#0000FF', '#FFFFFF']]);
    expect(playing.attributes()).to.have.length(2);
    expect(
      attributes.getByName('colors').map((attribute) => attribute.value())
    ).to.eql([['#0000FF', '#FFFFFF']]);
    expect(playing.attributes()[1].civilization()).to.equal(Greek);
  });
});
