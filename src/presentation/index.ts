// What the interface and the composition root use of the presentation: the models, the ports the data layer fills, the
// events, the languages — and the domain's types and values the interface names.

export { Choices } from "./choices";
export { textDirection, type TextDirection } from "./direction";
export type { FormId, OptionName, ReadKind, UuidEvent } from "./events";
export {
    ADVICE,
    EXPLAIN_GROUPS,
    EXPLAINED,
    ExplainModel,
    FIGURES,
    RELATED,
    SAMPLE_SIZE,
    type AdviceId,
    type ExplainGroup,
    type ExplainView,
    type FigureId,
    type SortSeries,
} from "./explain-model";
export {
    anatomy,
    appendedOf,
    COLLISION_CURVE,
    COLLISION_FROM,
    COLLISION_POINTS,
    COLLISION_TO,
    collisionChance,
    curvePointAt,
    customStamp,
    EXAMPLE_NAME,
    hashFlow,
    HALF_CHANCE_AT,
    LAST_YEAR,
    layoutOf,
    nearestDot,
    reorder,
    SORTED_EXAMPLES,
    V1_TURN_SECONDS,
    type CurvePoint,
    type DigitView,
    type FieldRow,
    type HashFlowView,
    type LayoutView,
    type Part,
    type Piece,
    type ReorderView,
    type Run,
    type SortDot,
    type StampView,
} from "./explain-figures";
export {
    GeneratorModel,
    NOTICE_FOR,
    SETTLE_FOR,
    type GeneratorView,
    type Prompt,
    type Waiting,
} from "./generator-model";
export {
    intlLocale,
    isRightToLeft,
    LANGUAGES,
    languageOf,
    pickLanguage,
    type Language,
    type PageReading,
} from "./language";
export type { Address, AddressPlace, Clipboard, Files, Timers } from "./ports";
export {
    READ_LIMIT,
    ReaderModel,
    type DetailView,
    type FormView,
    type FoundRow,
    type ReaderView,
    type TimeView,
} from "./reader-model";
export { TabsModel, type TabsView } from "./tabs-model";
export { ToolModel, type ToolPorts } from "./tool-model";
export { BOX_HOLDS_UP_TO, fitsTheBox } from "./text-box";
export {
    FILE_TYPES,
    KINDS,
    LIST_SHAPES,
    MAX_COUNT,
    NAMESPACE_CHOICES,
    TABS,
    type FileType,
    type Kind,
    type ListShape,
    type NamespaceChoice,
    type NotUuid,
    type Style,
    type Tab,
    type Variant,
    type Wrap,
    type FieldName,
    type HashAlgorithm,
} from "$domain";
