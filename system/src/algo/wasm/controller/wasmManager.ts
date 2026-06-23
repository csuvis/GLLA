import { WASM_FUNCTION } from "../../../type/wasmType";
import createModule from "./forceWasm.mjs";

export default class WasmManager {
	private static _forceWasm: WASM_FUNCTION | null = null;
	private static _initPromise: Promise<void> | null = null;

	private static async init(): Promise<void> {
		if (!this._initPromise) {
			this._initPromise = createModule().then((wasm: WASM_FUNCTION) => {
				this._forceWasm = wasm;
			});
		}
		return this._initPromise || Promise.resolve();
	}

	public static async getForceWasm(): Promise<WASM_FUNCTION> {
		await this.init();
		if (!this._forceWasm) {
			throw new Error("forceWasm has not been initialized.");
		}
		return this._forceWasm;
	}
}
