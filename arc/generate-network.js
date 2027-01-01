const fs = require('fs')

let nodes = []
let links = []
// fs.readFile('recommendations.json', (error,data) => console.log(JSON.parse(data)) )

const recommendations = JSON.parse(fs.readFileSync('../js/data/recommendations.json'))
const titels = JSON.parse(fs.readFileSync('../js/data/boekendata.json'))

// sorteren zodat de data idempotent wordt
const books = titels
    .toSorted( (a,b) => a.nr < b.nr)

const recs = recommendations
    .toSorted( (a,b) => a.nr < b.nr)


recs.forEach( el => {
    for (r of el.recommendations) {
        links.push({
            "source": el.nr,
            "target": r
        })
    }
})

fs.writeFileSync('chord-data.json', JSON.stringify({
    "nodes": titels, 
    "links": links
}))