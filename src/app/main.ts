// The module a page loads: it defines <uuid-generator>, once — a page may load it twice.

import { defineUuidGenerator, UuidGeneratorElement } from "./element";

defineUuidGenerator();

export { UuidGeneratorElement };
