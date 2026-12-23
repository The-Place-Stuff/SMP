import { PackType } from "../scripts/pack.ts";
import { registerTemplate } from "../scripts/template.ts";

type PaintingSize = {
    width: number,
    height: number
}

const data: Record<string, PaintingSize> = {
    'destination': {
        width: 1,
        height: 2
    },
    'kawaii': {
        width: 1,
        height: 1
    },
    'nogg': {
        width: 4,
        height: 4
    },
    'population': {
        width: 1,
        height: 2
    },
    'reflection': {
        width: 2,
        height: 2
    },
    'sad': {
        width: 1,
        height: 1
    },
    'smug': {
        width: 1,
        height: 1
    },
    'the_ball': {
        width: 4,
        height: 4
    },
    'the_beginning': {
        width: 8,
        height: 4
    },
    'the_happy_man': {
        width: 2,
        height: 4
    },
    'the_void_man': {
        width: 2,
        height: 4
    }
}

function createPaintingVariantData(id: string, size: PaintingSize): object {
    return {
        title: {
            translate: `painting.the_place.${id}.title`
        },
        author: {
            translate: `painting.the_place.${id}.author`
        },
        asset_id: `the_place:${id}`,
        width: size.width,
        height: size.height
    }
}

function createPlaceableTag(): object {
    const values = Object.keys(data).map(entry => `the_place:${entry}`)

    return {
        replace: false,
        values
    }
}

for (const [id, size] of Object.entries(data)) {
    registerTemplate({
        content: createPaintingVariantData(id, size),
        path: `data/the_place/painting_variant/${id}.json`,
        type: PackType.DATA
    })
}

registerTemplate({
    content: createPlaceableTag(),
    path: 'data/minecraft/tags/painting_variant/placeable.json',
    type: PackType.DATA
})