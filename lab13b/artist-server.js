 const path = require('path');
const fs = require('fs');
const express = require('express');

// read the artist data from the provided json file
const jsonPath = path.join(__dirname, 'data', 'artists.json');
const artists = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));

// create an express app
const app = express();

// error messages need to be returned in JSON format
const jsonMessage = (msg) => {
   return { message: msg };
};

// return all the artists
app.get('/api/artists', (req, resp) => {
   resp.json(artists);
});

// return the artist with the supplied ArtistID
app.get('/api/artists/:id', (req, resp) => {
   const id = req.params.id;
   const matches = artists.filter(a => a.ArtistID == id);
   if (matches.length > 0) {
      resp.json(matches);
   } else {
      resp.json(jsonMessage(`No artist found with id ${id}`));
   }
});

// return all artists with the supplied nationality (case insensitive)
app.get('/api/artists/nationality/:value', (req, resp) => {
   const value = req.params.value.toLowerCase();
   const matches = artists.filter(a => a.Nationality.toLowerCase() === value);
   if (matches.length > 0) {
      resp.json(matches);
   } else {
      resp.json(jsonMessage(`No artists found with nationality ${req.params.value}`));
   }
});

// return all artists whose last name starts with the supplied value (case insensitive)
app.get('/api/artists/name/:value', (req, resp) => {
   const value = req.params.value.toLowerCase();
   const matches = artists.filter(a => a.LastName.toLowerCase().startsWith(value));
   if (matches.length > 0) {
      resp.json(matches);
   } else {
      resp.json(jsonMessage(`No artists found whose last name starts with ${req.params.value}`));
   }
});

// Use express to listen to port
const port = process.env.PORT || 8080;
app.listen(port, () => {
   console.log("Server running at port= " + port);
   console.log("API Test 1: http://localhost:" + port + "/api/artists");
   console.log("API Test 2: http://localhost:" + port + "/api/artists/129");
   console.log("API Test 3: http://localhost:" + port + "/api/artists/nationality/france");
   console.log("API Test 4: http://localhost:" + port + "/api/artists/name/al");
});
