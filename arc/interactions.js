export function setup_interactions(svg, groups, ribbons, nodes, onSelect) {
    console.log(onSelect)
    let current_book = null;

    function highlightBook(bookIndex) {
        ribbons
            .transition()
            .duration(250)
            .style("opacity", d =>
                d.source.index === bookIndex ||
                d.target.index === bookIndex
                    ? 0.9 : 0.08
            );
    }

    function resetHighlight() {
        ribbons
            .transition()
            .duration(250)
            .style("opacity", 0.8);
    }

    groups.select("path")
        .on("pointerenter", (event, d) => {
            if (current_book === null) highlightBook(d.index)
        })
        .on("pointerleave", () => {
            if (current_book === null) {
                resetHighlight()
            } else {
                highlightBook(current_book)
            }
        })

    groups.on("click", (event, d) => {
        event.stopPropagation()

        current_book = current_book === d.index ? null : d.index
        if (current_book === null) {
            resetHighlight()
        } else {
            highlightBook(current_book)
            onSelect(nodes[current_book])
        }
    })

    svg.on("click", () => {
        current_book = null
        resetHighlight()
        onSelect()
    })

    return {
        clearSelection: () => {
            current_book = null
            resetHighlight()
        },
        getSelectedBook: () => current_book
    }
}