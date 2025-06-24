type DiscriminableUnion<Base> = {
    [K in keyof Base]: {
        type: K
    } & Base[K]
}[keyof Base]
