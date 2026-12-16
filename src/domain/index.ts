// The domain — what the other layers may use of it.

export { fail, ok, type Result } from "./result";
export { bitsOf, bytesOf, MAX, NIL, uuidFromBytes, uuidOf, type Uuid } from "./uuid";
export { LAYOUTS, VERSIONS, type Field, type FieldName, type Version } from "./layouts";
export { GREGORIAN_TO_UNIX, MAX_GREGORIAN, MAX_UNIX_MS, unixOf } from "./time";
export { isRandomNode, makeNameBased, makeV8 } from "./making";
export {
    base64Of,
    decimalOf,
    findAll,
    format,
    hexOf,
    parse,
    PLAIN,
    utf8Of,
    type Case,
    type Form,
    type Found,
    type NotUuid,
    type Style,
    type Wrap,
} from "./text";
export {
    read,
    variantOf,
    type FieldValue,
    type Reading,
    type Special,
    type Variant,
    type WrittenTime,
} from "./reading";
export { LIST_SHAPES, listOf, type ListShape } from "./lists";
export type { Clock, HashAlgorithm, HashFailure, NameHashes, RandomBytes } from "./ports";
export {
    Generating,
    isMany,
    KINDS,
    MAX_COUNT,
    NAMESPACES,
    type CountOutOfRange,
    type Kind,
    type ManyKind,
    type NamespaceId,
} from "./generating";
export {
    countWithin,
    DEFAULT_PREFERENCES,
    FILE_TYPES,
    Keeping,
    NAMESPACE_CHOICES,
    settled,
    TABS,
    takesCount,
    type FileType,
    type NamespaceChoice,
    type Preferences,
    type PreferencesStore,
    type Tab,
} from "./preferences";
