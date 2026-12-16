// MD5 (version 3) and SHA-1 (version 5) with hash-wasm, the domain's NameHashes port. The library compiles WebAssembly
// carried inside its module; a page whose Content-Security-Policy forbids that ('wasm-unsafe-eval') refuses, which is
// said here as the value "unavailable" — never a rejection.

import { createMD5, createSHA1, type IHasher } from "hash-wasm";
import { fail, ok, type HashAlgorithm, type HashFailure, type Result } from "$domain";

const CREATE: Readonly<Record<HashAlgorithm, () => Promise<IHasher>>> = { md5: createMD5, sha1: createSHA1 };

export class WasmHashes {
    /** Each algorithm's hasher, made when first asked for, then reset for each use. */
    readonly #hashers = new Map<HashAlgorithm, Promise<IHasher>>();

    async digest(algorithm: HashAlgorithm, data: Uint8Array): Promise<Result<Uint8Array, HashFailure>> {
        try {
            let hasher = this.#hashers.get(algorithm);
            if (!hasher) {
                hasher = CREATE[algorithm]();
                this.#hashers.set(algorithm, hasher);
            }
            const ready = await hasher;
            return ok(ready.init().update(data).digest("binary"));
        } catch {
            this.#hashers.delete(algorithm);
            return fail("unavailable");
        }
    }
}
