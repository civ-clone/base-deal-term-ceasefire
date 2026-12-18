"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CeasefireTerm = void 0;
const Term_1 = require("@civ-clone/core-deal/Term");
/** A ceasefire between the two players. Each signs it, so a deal has one from each. */
class CeasefireTerm extends Term_1.default {
    isTreaty() {
        return true;
    }
}
exports.CeasefireTerm = CeasefireTerm;
exports.default = CeasefireTerm;
//# sourceMappingURL=CeasefireTerm.js.map