
import { create_chord_diagram  } from "./chord.js"
import { setup_interactions } from "./interactions.js";
import { update_book_info } from "./book-info.js";

async function initialise() {
    const data = await fetch("chord-data.json")
    const json = await data.json()
    const {nodes, links} = json
    const matrix = generate_matrix(links, nodes.length)
    return {matrix, nodes}

    /* TODO
    const connected = new Set(
        links.flatMap(item => [
            item.nr,
            item.recommendations
        ]))

    const books = nodes
        .filter(book => connected.has(book.nr))
        .toSorted((a, b) => a.nr - b.nr)
    */
}

function generate_matrix(links, size) {
    let rv = Array(size).fill().map( _ => Array(size).fill(0))

    for (const item of links) {
        // -1 want zero-based
        let source = item.source - 1
        let target = item.target - 1
        if (target === undefined || source === undefined) continue
        rv[source][target] = 1
        rv[target][source] = 1
    }
    return rv
}

const {matrix, nodes} = await initialise()
const { svg, groups, ribbons } =
    create_chord_diagram("#chord-diagram", nodes, matrix)
console.log(groups)

setup_interactions(svg, groups, ribbons, nodes, update_book_info)
