import Term from '@civ-clone/core-deal/Term';

/** A ceasefire between the two players. Each signs it, so a deal has one from each. */
export class CeasefireTerm extends Term {
  isTreaty(): boolean {
    return true;
  }
}

export default CeasefireTerm;
