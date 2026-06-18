const fs = require('fs')


let nodes = []
let links = []
// fs.readFile('recommendations.json', (error,data) => console.log(JSON.parse(data)) )

const data = JSON.parse(fs.readFileSync('recommendations.json'))
const titels = JSON.parse(fs.readFileSync('boekendata.json'))
//console.log(data)

titels.forEach( titel => {

})

/*
data.forEach( el => {
    titel = titels.find( b => b.nr == el.nr).titel
    nodes.push({
        "nr":el.nr,
        "degree": el.recommendations.length,
        titel,
    })
    el.recommendations.forEach( r => {
        links.push({
            "source":el.nr,
            "target":r,
        })
    })
})
*/

fs.writeFileSync('network.json', JSON.stringify({
    "nodes": nodes, 
    "links": links
}))