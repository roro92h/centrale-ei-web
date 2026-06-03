import { useState } from 'react';

function addMovieForm() {

    const [addTitle, setAddTitle] = useState("");
    const [addRelease_date, setAddRelease_date] = useState("");
    const [addSynopsis, setAddSynopsis] = useState("");
    const [addLanguage, setAddLanguage] = useState("");
    const [addPoster_path, setAddPoster_path] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
    }

    const newMovie = {
        title: addTitle,
        release_date: addRelease_date,
        language: addLanguage,
        synopsis: addSynopsis,
        poster_path: addPoster_path,
    }
    fetch('http://localhost:8000/movies/new', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(newMovie),
    })

    then((res) => res.json())
        .then((data) => {
            console.log('Film ajouté avec succès !', data);
            // Optionnel : Vider le formulaire après l'envoi
            setAddTitle("");
            setAddRelease_date("");
            setAddSynopsis("");
            setAddLanguage("");
            setAddPoster_path("");
        })
        .catch((error) => {
            console.error("Erreur lors de l'ajout du film :", error);
        });

    return (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '400px' }}>
            <h2>Ajouter un film</h2>

            <label>Titre :</label>
            <input
                type="text"
                value={addTitle}
                onChange={(e) => setAddTitle(e.target.value)}
                required
            />

            <label>Date de sortie :</label>
            <input
                type="date"
                value={addRelease_date}
                onChange={(e) => setAddRelease_date(e.target.value)}
            />

            <label>Synopsis :</label>
            <textarea
                value={addSynopsis}
                onChange={(e) => setAddSynopsis(e.target.value)}
            />

            <label>Langue :</label>
            <input
                type="text"
                value={addLanguage}
                onChange={(e) => setAddLanguage(e.target.value)}
            />

            <label>Chemin de l'affiche (Poster) :</label>
            <input
                type="text"
                value={addPoster_path}
                onChange={(e) => setAddPoster_path(e.target.value)}
            />

            <button type="submit">Enregistrer le film</button>
        </form>
    );
}

export default addMovieForm;