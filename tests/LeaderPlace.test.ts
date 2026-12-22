import { AggressionScale, MilitarismScale } from '../LeaderScale';
import Leader from '../Leader';
import Trait from '../Trait';
import TraitPlace from '../TraitPlace';
import TraitPlaceRegistry from '../TraitPlaceRegistry';
import TraitRegistry from '../TraitRegistry';
import { expect } from 'chai';
import leaderPlace from '../leaderPlace';

class Fierce extends Trait {
  constructor(LeaderType: typeof Leader) {
    // Not its place: a trait's own number says something else.
    super(LeaderType, 0.25);
  }
}

class Fiercest extends Fierce {}

class Mild extends Trait {
  constructor(LeaderType: typeof Leader) {
    super(LeaderType, 0);
  }
}

class One extends Leader {}
class Other extends Leader {}

const setUp = (...places: TraitPlace[]) => {
  const traits = new TraitRegistry(),
    traitPlaces = new TraitPlaceRegistry();

  traitPlaces.register(...places);

  return {
    traits,
    place: (LeaderType: typeof Leader | null, ScaleType = AggressionScale) =>
      leaderPlace(LeaderType, ScaleType, traits, traitPlaces),
  };
};

describe('leaderPlace', (): void => {
  it("should be where the leader's trait stands on the scale asked about", (): void => {
    const { place, traits } = setUp(
      new TraitPlace(Fierce, AggressionScale, 1),
      new TraitPlace(Mild, AggressionScale, -1),
      new TraitPlace(Mild, MilitarismScale, 0.5)
    );

    traits.register(new Fierce(One), new Mild(Other));

    expect(place(One)).to.equal(1);
    expect(place(Other)).to.equal(-1);
    expect(place(One, MilitarismScale)).to.equal(0);
    expect(place(Other, MilitarismScale)).to.equal(0.5);
  });

  it('should be 0 for no leader, and for one with no trait on the scale', (): void => {
    const { place, traits } = setUp();

    traits.register(new Fierce(One));

    expect(place(null)).to.equal(0);
    expect(place(One)).to.equal(0);
    expect(place(Other)).to.equal(0);
  });

  it('should add the places of several traits, within -1 to 1', (): void => {
    const { place, traits } = setUp(
      new TraitPlace(Fierce, AggressionScale, 1),
      new TraitPlace(Mild, AggressionScale, -0.5)
    );

    traits.register(new Fierce(One), new Mild(One));
    traits.register(new Fierce(Other), new Fierce(Other));

    expect(place(One)).to.equal(0.5);
    expect(place(Other)).to.equal(1);
  });

  it('should read the traits registered when it is asked', (): void => {
    const { place, traits } = setUp(new TraitPlace(Fierce, AggressionScale, 1)),
      trait = new Fierce(One);

    expect(place(One)).to.equal(0);

    traits.register(trait);

    expect(place(One)).to.equal(1);

    traits.unregister(trait);

    expect(place(One)).to.equal(0);
  });
});

describe('TraitPlaceRegistry', (): void => {
  const fierce = new Fierce(One),
    fiercest = new Fiercest(One);

  it('should give a trait the place of the class it extends, unless it has its own, in either order', (): void => {
    const general = new TraitPlace(Fierce, AggressionScale, 0.5),
      own = new TraitPlace(Fiercest, AggressionScale, 1);

    [[general], [general, own], [own, general]].forEach((places) => {
      const registry = new TraitPlaceRegistry();

      registry.register(...places);

      expect(registry.placeOf(fierce, AggressionScale)).to.equal(0.5);
      expect(registry.placeOf(fiercest, AggressionScale)).to.equal(
        places.length === 1 ? 0.5 : 1
      );
    });
  });

  it('should count the last place registered for a class', (): void => {
    const registry = new TraitPlaceRegistry();

    registry.register(
      new TraitPlace(Fierce, AggressionScale, 1),
      new TraitPlace(Fierce, AggressionScale, -1)
    );

    expect(registry.placeOf(fierce, AggressionScale)).to.equal(-1);
  });

  it('should refuse a place off the scale', (): void => {
    [1.5, -2, NaN].forEach((value) =>
      expect(() => new TraitPlace(Fierce, AggressionScale, value)).to.throw(
        RangeError
      )
    );
  });
});
