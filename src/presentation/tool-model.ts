// The UUID generator's models together: making, reading, the explanations and the tabs over them, sharing one set of
// preferences — and what happened in any of them, for the page that counts it.

import type { Generating, Keeping } from "$domain";
import { Choices } from "./choices";
import type { UuidEvent } from "./events";
import { ExplainModel } from "./explain-model";
import { GeneratorModel } from "./generator-model";
import type { Address, Clipboard, Files, Timers } from "./ports";
import { ReaderModel } from "./reader-model";
import { TabsModel } from "./tabs-model";

/** What the models are made of — the composition root hands each in. */
export interface ToolPorts {
    readonly generating: Generating;
    readonly keeping: Keeping;
    readonly clipboard: Clipboard;
    readonly files: Files;
    readonly timers: Timers;
    readonly address: Address;
}

export class ToolModel {
    readonly generator: GeneratorModel;
    readonly reader: ReaderModel;
    readonly explain: ExplainModel;
    readonly tabs: TabsModel;

    constructor(ports: ToolPorts) {
        const choices = new Choices(ports.keeping);
        this.generator = new GeneratorModel(ports.generating, choices, ports.clipboard, ports.files, ports.timers);
        this.reader = new ReaderModel(ports.clipboard, ports.timers);
        this.explain = new ExplainModel(ports.generating);
        this.tabs = new TabsModel(this.generator, this.explain, choices, ports.address);
    }

    /** Hears what happens in any of the models, until the returned function is called. */
    onEvent(run: (event: UuidEvent) => void): () => void {
        const stops = [this.generator, this.reader, this.explain, this.tabs].map((model) => model.onEvent(run));
        return () => {
            for (const stop of stops) stop();
        };
    }

    dispose(): void {
        this.tabs.dispose();
        this.explain.dispose();
        this.reader.dispose();
        this.generator.dispose();
    }
}
