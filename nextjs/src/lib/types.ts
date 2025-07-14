type DiscriminableUnion<Base> = {
    [K in keyof Base]: {
        type: K
    } & Base[K]
}[keyof Base]

type Prettify<T> = {
    [K in keyof T]: T[K];
} & {};
