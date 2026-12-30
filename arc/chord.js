
import * as d3 from "https://cdn.jsdelivr.net/npm/d3@7/+esm"

export function create_chord_diagram(container, nodes, matrix) {
    const width = 900
    const height = 900
    const outerRadius = Math.min(width, height) * 0.45
    const innerRadius = outerRadius - 20

    const svg = d3.select(container)
        .append("svg")
        .attr("viewBox", [-width / 2, -height / 2, width, height])
        .attr("width", "100%")
        .style("max-width", `${width}px`)

    const chords = d3.chord()
        .padAngle(0.025)
        .sortSubgroups(d3.descending)(matrix)

    const ribbon = d3.ribbon()
        .radius(innerRadius)

    const ribbons = svg.append("g")
        .attr("fill-opacity", 0.8)
        .selectAll("path")
        .data(chords)
        .join("path")
        .attr("d", ribbon)
        .attr("fill", "#789")
        .attr("stroke", "#456")

    const arc = d3.arc()
        .innerRadius(innerRadius)
        .outerRadius(outerRadius);

    const groups = svg.append("g")
        .selectAll("g")
        .data(chords.groups)
        .join("g")

    groups.append("path")
        .attr("d", arc)
        .attr("fill", "#789")
        .attr("stroke", "#456")
    
    groups.append("text")
        .each(d => d.angle = (d.startAngle + d.endAngle) / 2 )
        .attr("dy", "0.35em")
        .attr("transform", d => `
            rotate(${d.angle * 180 / Math.PI - 90})
            translate(${outerRadius + 10})
            ${d.angle > Math.PI ? "rotate(180)" : ""}
        `)
        .attr("text-anchor", d => d.angle > Math.PI ? "end" : "start")
        .text(d => nodes[d.index].titel)

    return {svg, groups, ribbons }

}