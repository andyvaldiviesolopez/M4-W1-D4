const searchArtist = document.querySelector(`.input-search`)
const searchButton = document.getElementById("button-search")
const nameArtist = document.querySelector(".artist")
const songSection = document.getElementById("songSection")
const proxyUrl = "https://striveschool-api.herokuapp.com/api/deezer"

const getArtist = async (query) => {
    try {
        const response = await fetch(`https://striveschool-api.herokuapp.com/api/deezer/search?q=${query}`)
        if (!response.ok) {
            throw new Error("Errore durante la ricezione dati")
        }

        const data = await response.json()
        console.log(data)
        generateArtist(query)
        generateCard(data)
    } catch (error) {
        console.log(error)
    }
}


const generateArtist = (artist) => {
    const artistUpperCase = artist.toUpperCase()
    nameArtist.innerText = artistUpperCase
}

const generateCard = (songs) => {
    songSection.innerHTML = ""
    songs.data.forEach(song => {
        const songCard = document.createElement("div")

        const songImg = document.createElement("img")
        songImg.classList.add("card-img-top")
        songImg.src = song.album.cover_medium

        const songTitle = document.createElement("p")
        songTitle.innerText = `Titolo: ${song.title_short}`

        const songAlbum = document.createElement("p")
        songAlbum.innerText = `Album: ${song.album.title}`

        const buttonAlbum = document.createElement("button")
        buttonAlbum.classList.add("btn", "btn-primary", "mb-2")
        buttonAlbum.innerText = `Album tracks`

        buttonAlbum.addEventListener("click", async () => {
            try {
                const response = await fetch(`${proxyUrl}/album/${song.album.id}`)
                const data = await response.json()
                console.log(data)
                generateAlbumTracks(data, songCard)
            } catch (error) {
                console.log(error)
            }
        })

        songCard.append(songImg, songTitle, songAlbum, buttonAlbum)
        songSection.appendChild(songCard)
    })

}

const generateAlbumTracks = (album, card) => {
    const tracks = document.createElement("div")
    album.tracks.data.forEach((track,index) => {
        const updateNumber = index + 1
        const trackName = document.createElement("p")
        trackName.innerText = `${updateNumber}) ${track.title}`
        tracks.appendChild(trackName)
    })
    card.appendChild(tracks)
}

searchButton.addEventListener("click", () => {
    const search = searchArtist.value
    getArtist(search)
})