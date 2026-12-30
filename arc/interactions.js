export function setup_interactions(groups, ribbons) {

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

    groups
        .on("pointerenter", (event, d) => highlightBook(d.index))
        .on("pointerleave", resetHighlight);
}