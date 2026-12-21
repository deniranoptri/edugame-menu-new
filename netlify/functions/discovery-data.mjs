import { getStore } from '@netlify/blobs';
import { readFile } from 'node:fs/promises';

export default async function () {
    let data;

    try {
        data = await getStore('mandai-discovery')
            .get('latest-valid-v1', { type: 'json' });
    } catch {
        data = null;
    }

    if (
        !data ||
        !Array.isArray(data.popular) ||
        data.popular.length !== 49
    ) {
        data = JSON.parse(await readFile(
            new URL('../../public/data/discovery-seed.json', import.meta.url),
            'utf8'
        ));
    }

    return Response.json(data, {
        headers: {
            'Cache-Control': 'public, max-age=300'
        }
    });
}