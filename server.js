const express = require("express")
const cors = require("cors")

const app = express()

// EZ A LÉNYEG
app.use(cors())
app.use(express.json())

let lastData = {
  szoveg: "Név",
  szin: "#ff0000",
  meret: 80,
}

app.post("/display", (req, res) => {
  const { szoveg, szin, meret } = req.body

  lastData = { szoveg, szin, meret }

  console.log("Új adat:", lastData)
  res.json({ status: "ok" })
})

app.get("/", (req, res) => {
  res.send(`
    <html>
      <head>
        <meta charset="UTF-8">
        <meta http-equiv="refresh" content="1">
      </head>
      <body style="display:flex;justify-content:center;align-items:center;height:100vh;background:black;">
        <div style="
          color:${lastData.szin};
          font-size:${lastData.meret}px;
          font-weight:bold;
        ">
          ${lastData.szoveg}
        </div>
      </body>
    </html>
  `)
})

app.listen(3000, () => {
  console.log("Szerver fut: http://localhost:3000")
})
